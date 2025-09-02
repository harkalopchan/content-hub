'use client'

import { useState } from 'react'
import Image from 'next/image'

interface AuthorImageProps {
  src?: string
  alt: string
  size?: number
}

export function AuthorImage({ src, alt, size = 40 }: AuthorImageProps) {
  const [imageError, setImageError] = useState(false)

  // Fallback image (you can replace this with your own placeholder)
  const fallbackImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(alt)}&size=${size}&background=3b82f6&color=ffffff&bold=true`

  const imageSrc = imageError || !src ? fallbackImage : src

  return (
    <div className="relative">
      <Image
        src={imageSrc}
        alt={alt}
        width={size}
        height={size}
        className="rounded-full object-cover"
        onError={() => setImageError(true)}
        unoptimized={imageSrc.startsWith('https://ui-avatars.com')}
      />
    </div>
  )
}
