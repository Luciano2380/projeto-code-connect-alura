import { useState } from 'react'

interface AvatarProps {
  name: string
  src?: string | null
  size?: number
  className?: string
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export function Avatar({ name, src, size = 32, className = '' }: AvatarProps) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <span
        role="img"
        aria-label={`Avatar de ${name}`}
        className={`inline-flex items-center justify-center rounded-full bg-cc-gray text-cc-panel font-semibold shrink-0 ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.4 }}
      >
        {getInitials(name)}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt={`Avatar de ${name}`}
      width={size}
      height={size}
      className={`rounded-full object-cover shrink-0 ${className}`}
      style={{ width: size, height: size }}
      onError={() => setHasError(true)}
    />
  )
}

export default Avatar
