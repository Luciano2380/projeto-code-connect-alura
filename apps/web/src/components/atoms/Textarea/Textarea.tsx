import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string
}

export function Textarea({ id, className = '', ...rest }: TextareaProps) {
  return (
    <textarea
      id={id}
      className={`
        w-full rounded-lg px-4 py-3 text-sm resize-y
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

export default Textarea
