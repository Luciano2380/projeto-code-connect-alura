import { useState } from 'react'
import { Icon } from '../../atoms/Icon'

interface PostThumbnailProps {
  thumbnailUrl: string | null
  alt: string
  className?: string
}

export function PostThumbnail({ thumbnailUrl, alt, className = '' }: PostThumbnailProps) {
  const [hasError, setHasError] = useState(false)

  if (!thumbnailUrl || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-cc-gray rounded-lg ${className}`}
      >
        <Icon name="code_blocks" className="text-[48px] text-cc-panel" />
      </div>
    )
  }

  return (
    <img
      src={thumbnailUrl}
      alt={alt}
      className={`object-cover rounded-lg shadow-[0px_16px_24px_0px_rgba(0,0,0,0.24)] ${className}`}
      onError={() => setHasError(true)}
    />
  )
}

export default PostThumbnail
