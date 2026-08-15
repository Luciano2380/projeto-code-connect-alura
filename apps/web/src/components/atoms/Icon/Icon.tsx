import type { HTMLAttributes } from 'react'

interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  name: string
}

export function Icon({ name, className = '', ...rest }: IconProps) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true" {...rest}>
      {name}
    </span>
  )
}

export default Icon
