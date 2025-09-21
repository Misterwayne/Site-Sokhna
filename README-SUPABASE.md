# Supabase Setup Guide

## Development Mode (No Setup Required)

The application will run in development mode using local JSON files if Supabase is not configured. This allows you to test the website immediately without any setup.

## Production Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and anon key from the project settings

### 2. Environment Variables

Create a `.env.local` file in the root directory with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Note:** Without these environment variables, the app will automatically fall back to using local JSON files from the `data/` directory.

## 3. Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the SQL script from `supabase/schema.sql`

## 4. Storage Setup

1. Go to Storage in your Supabase dashboard
2. Create two buckets:
   - `images` (for article featured images)
   - `pdfs` (for article PDF documents)
3. Set both buckets to public access

## 5. Authentication (Optional)

For admin access, you can set up authentication:
1. Go to Authentication in Supabase dashboard
2. Configure your preferred auth method
3. Update RLS policies as needed

## 6. Install Dependencies

```bash
npm install @supabase/supabase-js
```

## Admin Interface

Access the admin interface at `/admin` to manage articles and news.

Features:
- Create, edit, delete articles
- Create, edit, delete news
- Upload images and PDFs
- Publish/unpublish content
- Markdown editor for articles

## File Structure

- `lib/supabase.ts` - Supabase client and database functions
- `app/admin/page.tsx` - Admin dashboard
- `app/_components/ArticleModal.tsx` - Article creation/editing
- `app/_components/NewsModal.tsx` - News creation/editing
- `supabase/schema.sql` - Database schema and sample data
