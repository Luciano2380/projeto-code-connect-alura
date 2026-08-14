import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
}

export function Input({ id, className = '', ...rest }: InputProps) {
  return (
    <input
      id={id}
      className={`
        w-full rounded-lg px-4 py-3 text-sm
        bg-cc-input text-cc-text placeholder-cc-muted
        border border-cc-border
        outline-none
        focus:border-cc-accent focus:ring-1 focus:ring-cc-accent
        transition-colors duration-200
        ${className}
      `}
      {...rest}
    />
  )
}

export default Input
