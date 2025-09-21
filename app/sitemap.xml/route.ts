import { NextResponse } from 'next/server';
import { getArticles, getNews } from '@/lib/supabase';

export async function GET() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sokhnafall.com';
    
    // Get dynamic content
    const articles = await getArticles(true); // Only published articles
    const news = await getNews(true); // Only published news
    
    // Static pages
    const staticPages = [
      {
        url: '',
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly',
        priority: '1.0',
      },
      {
        url: '/articles',
        lastModified: new Date().toISOString(),
        changeFrequency: 'daily',
        priority: '0.8',
      },
    ];

    // Article pages
    const articlePages = articles.map((article) => ({
      url: `/articles/${article.slug}`,
      lastModified: new Date(article.updated_at).toISOString(),
      changeFrequency: 'monthly',
      priority: '0.7',
    }));

    // Combine all pages
    const allPages = [...staticPages, ...articlePages];

    // Generate XML sitemap
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    return new NextResponse(sitemap, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new NextResponse('Error generating sitemap', { status: 500 });
  }
}
