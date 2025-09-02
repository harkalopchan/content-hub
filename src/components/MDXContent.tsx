'use client'

import { useEffect, useState } from 'react'
import { marked } from 'marked'

interface MDXContentProps {
  content: string
  slug: string
}

export function MDXContent({ content, slug }: MDXContentProps) {
  const [htmlContent, setHtmlContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const processContent = async () => {
      try {
        // Remove frontmatter
        const contentWithoutFrontmatter = content.replace(/^---[\s\S]*?---\n/, '')
        
        // Configure marked options
        marked.setOptions({
          gfm: true, // GitHub Flavored Markdown
          breaks: true,
        })

        // Convert markdown to HTML
        const html = await marked(contentWithoutFrontmatter)
        setHtmlContent(html)
      } catch (error) {
        console.error('Error processing content:', error)
      } finally {
        setLoading(false)
      }
    }

    processContent()
  }, [content])

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded mb-4"></div>
        <div className="h-6 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
      </div>
    )
  }

  return (
    <div 
      className="prose prose-lg max-w-none"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  )
}
