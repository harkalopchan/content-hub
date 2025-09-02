'use client'

import { useState, useEffect } from 'react'
import { Twitter, Facebook, Linkedin, Link as LinkIcon } from 'lucide-react'
import { BlogPost } from '@/types'

interface ShareButtonsProps {
  post: BlogPost
}

export function ShareButtons({ post }: ShareButtonsProps) {
  const [shareUrl, setShareUrl] = useState('')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    setShareUrl(window.location.href)
  }, [])

  const shareText = `${post.title} - ${post.excerpt}`

  const shareLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Linkedin',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
  ]

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  return (
    <div className="mt-8 pt-8 border-t border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this post</h3>
      {isClient ? (
        <div className="flex items-center space-x-4">
          {shareLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              title={`Share on ${link.name}`}
            >
              <link.icon className="w-5 h-5 text-gray-600" />
            </a>
          ))}
          <button
            onClick={copyToClipboard}
            className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            title="Copy link"
          >
            <LinkIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      ) : (
        <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full">
            <div className="w-5 h-5 bg-gray-300 rounded animate-pulse" />
          </div>
          <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full">
            <div className="w-5 h-5 bg-gray-300 rounded animate-pulse" />
          </div>
          <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full">
            <div className="w-5 h-5 bg-gray-300 rounded animate-pulse" />
          </div>
          <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full">
            <div className="w-5 h-5 bg-gray-300 rounded animate-pulse" />
          </div>
        </div>
      )}
    </div>
  )
}
