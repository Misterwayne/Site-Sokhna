import { createClient } from '@supabase/supabase-js'
import { logger } from './logger'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  logger.warn('Supabase environment variables not found. Please create .env.local with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)

// Create authenticated client for admin operations
export const createAuthenticatedClient = () => {
  return createClient(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder-key',
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  )
}

// Database types
export interface Article {
  id: string
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
  featured_image?: string
  pdf_url?: string
  published: boolean
  created_at: string
  updated_at: string
}

export interface News {
  id: string
  title: string
  description: string
  date: string
  published: boolean
  created_at: string
  updated_at: string
}

// Article functions
export async function getArticles(published = true): Promise<Article[]> {
  const query = supabase
    .from('articles')
    .select('*')
    .order('date', { ascending: false })
  
  if (published) {
    query.eq('published', true)
  }
  
  const { data, error } = await query
  if (error) {
    logger.error('Error fetching articles', error)
    return []
  }

  return data || []
}

export async function getArticleBySlug(slug: string) {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()
  
  if (error) {
    logger.error('Error fetching article', error)
    return null
  }
  
  return data
}

// News functions
export async function getNews(published = true): Promise<News[]> {
  const query = supabase
    .from('news')
    .select('*')
    .order('date', { ascending: false })
  
  if (published) {
    query.eq('published', true)
  }
  
  const { data, error } = await query
  
  if (error) {
    logger.error('Error fetching news', error)
    return []
  }
  
  return data || []
}

// Admin functions (require authentication)
export async function createArticle(article: Omit<Article, 'id' | 'created_at' | 'updated_at'>) {
  // Ensure user is authenticated
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    throw new Error('You must be authenticated to create articles')
  }

  const { data, error } = await supabase
    .from('articles')
    .insert([article])
    .select()
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function updateArticle(id: string, updates: Partial<Article>) {
  // Ensure user is authenticated
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    throw new Error('You must be authenticated to update articles')
  }

  const { data, error } = await supabase
    .from('articles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function deleteArticle(id: string) {
  // Ensure user is authenticated
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    throw new Error('You must be authenticated to delete articles')
  }

  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id)
  
  if (error) {
    throw error
  }
}

export async function createNews(news: Omit<News, 'id' | 'created_at' | 'updated_at'>) {
  // Ensure user is authenticated
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    throw new Error('You must be authenticated to create news')
  }

  const { data, error } = await supabase
    .from('news')
    .insert([news])
    .select()
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function updateNews(id: string, updates: Partial<News>) {
  // Ensure user is authenticated
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    throw new Error('You must be authenticated to update news')
  }

  const { data, error } = await supabase
    .from('news')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function deleteNews(id: string) {
  // Ensure user is authenticated
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    throw new Error('You must be authenticated to delete news')
  }

  const { error } = await supabase
    .from('news')
    .delete()
    .eq('id', id)
  
  if (error) {
    throw error
  }
}

// File upload function (uses authenticated client)
export async function uploadFile(file: File, bucket: string, path: string) {
  // Get the current session to ensure we're authenticated
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    throw new Error('You must be authenticated to upload files')
  }
  
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file)
  
  if (error) {
    throw error
  }
  
  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(path)
  
  return publicUrl
}
