import { Icon } from '../Icon'

interface TagProps {
  children: string
  variant?: 'light' | 'dark'
  onRemove?: () => void
  onClick?: () => void
  className?: string
}

export function Tag({ children, variant = 'light', onRemove, onClick, className = '' }: TagProps) {
  const variants: Record<string, string> = {
    light: 'bg-cc-chip text-cc-panel',
    dark: 'bg-cc-panel text-cc-offwhite',
  }
  const base = `inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm whitespace-nowrap ${variants[variant]} ${className}`

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} cursor-pointer border-none`}>
        {children}
      </button>
    )
  }

  return (
    <span className={base}>
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remover ${children}`}
          className="inline-flex items-center leading-none cursor-pointer bg-transparent border-none p-0"
        >
          <Icon name="close" className="text-[15px]" />
        </button>
      )}
    </span>
  )
}

export default Tag
