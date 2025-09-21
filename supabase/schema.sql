-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create articles table
CREATE TABLE articles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  featured_image TEXT,
  pdf_url TEXT,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create news table
CREATE TABLE news (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_published ON articles(published);
CREATE INDEX idx_articles_date ON articles(date DESC);
CREATE INDEX idx_news_published ON news(published);
CREATE INDEX idx_news_date ON news(date DESC);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_news_updated_at BEFORE UPDATE ON news
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO articles (slug, title, date, excerpt, content, featured_image, pdf_url, published) VALUES
('gestion-stress-parental', 'Gestion du Stress Parental', '2024-07-10', 'Explorer des stratégies pratiques pour naviguer le stress quotidien lié à la parentalité.', '## Introduction

Le rôle parental est exigeant et peut générer un stress considérable. Cette article explore des stratégies pratiques pour mieux gérer ce stress au quotidien.

## Comprendre le stress parental

Le stress parental peut provenir de diverses sources :
- Les responsabilités quotidiennes
- Les préoccupations concernant le développement de l''enfant
- L''équilibre travail-famille
- Les pressions sociales

## Stratégies de gestion

### 1. Prendre soin de soi
Il est essentiel de préserver son bien-être personnel pour être un parent efficace.

### 2. Établir des routines
Les routines apportent structure et prévisibilité, réduisant l''anxiété.

### 3. Chercher du soutien
N''hésitez pas à demander de l''aide à votre entourage ou à des professionnels.

## Conclusion

La gestion du stress parental est un processus continu qui nécessite patience et bienveillance envers soi-même.', '/images/articles/placeholder1.jpg', '/pdfs/gestion-stress-parental.pdf', true);

INSERT INTO news (title, description, date, published) VALUES
('Congés d''été', 'Le cabinet sera fermé pour congés du 1er au 20 Août. Reprise des consultations le 21 Août.', '2024-08-15', true),
('Nouvel Article Disponible', 'Un nouvel article sur la gestion du stress parental est disponible dans la section Articles.', '2024-07-10', true);

-- Row Level Security (RLS) policies
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published content
CREATE POLICY "Allow public read access to published articles" ON articles
  FOR SELECT USING (published = true);

CREATE POLICY "Allow public read access to published news" ON news
  FOR SELECT USING (published = true);

-- Admin policies for authenticated users
CREATE POLICY "Allow authenticated users full access to articles" ON articles
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users full access to news" ON news
  FOR ALL USING (auth.role() = 'authenticated');

-- Allow service role to bypass RLS for admin operations
CREATE POLICY "Allow service role full access to articles" ON articles
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Allow service role full access to news" ON news
  FOR ALL USING (auth.role() = 'service_role');

-- Storage policies for file uploads
-- Create storage buckets if they don't exist
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('images', 'images', true),
  ('pdfs', 'pdfs', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to storage files
CREATE POLICY "Allow public read access to images" ON storage.objects
  FOR SELECT USING (bucket_id = 'images');

CREATE POLICY "Allow public read access to pdfs" ON storage.objects
  FOR SELECT USING (bucket_id = 'pdfs');

-- Allow authenticated users to upload files
CREATE POLICY "Allow authenticated users to upload images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated users to upload pdfs" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'pdfs' AND 
    auth.role() = 'authenticated'
  );

-- Allow authenticated users to update/delete their own files
CREATE POLICY "Allow authenticated users to update images" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated users to update pdfs" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'pdfs' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated users to delete images" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated users to delete pdfs" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'pdfs' AND 
    auth.role() = 'authenticated'
  );

-- Allow service role full access to storage
CREATE POLICY "Allow service role full access to storage" ON storage.objects
  FOR ALL USING (auth.role() = 'service_role');
