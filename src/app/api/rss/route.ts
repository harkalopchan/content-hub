import { NextResponse } from 'next/server'
import { getPostsFromCMS } from '@/lib/cms'
import { siteConfig } from '@/lib/config'

export async function GET() {
  try {
    const baseUrl = siteConfig.url
    
    // Get all posts from CMS
    const cmsPosts = await getPostsFromCMS()
    const allPosts = cmsPosts.slice(0, 20) // Latest 20 posts

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteConfig.title}</title>
    <description>${siteConfig.description}</description>
    <link>${baseUrl}</link>
    <atom:link href="${baseUrl}/api/rss" rel="self" type="application/rss+xml" />
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${allPosts.map(post => `
    <item>
      <title>${post.title}</title>
      <description><![CDATA[${post.excerpt}]]></description>
      <link>${baseUrl}/blog/${post.slug}</link>
      <guid>${baseUrl}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <author>${post.author.name}</author>
      <category>${post.category}</category>
    </item>`).join('')}
  </channel>
</rss>`

    return new NextResponse(rss, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('RSS generation error:', error)
    return NextResponse.json(
      { error: 'RSS generation failed' },
      { status: 500 }
    )
  }
}
