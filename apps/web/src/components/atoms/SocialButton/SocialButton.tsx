import type { ButtonHTMLAttributes } from 'react'

interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  iconSrc: string
  iconAlt: string
  label: string
}

export function SocialButton({ iconSrc, iconAlt, label, className = '', ...rest }: SocialButtonProps) {
  return (
    <button
      type="button"
      className={`
        flex flex-col items-center gap-1.5 cursor-pointer
        group transition-transform duration-200 hover:scale-105
        bg-transparent border-none p-0
        ${className}
      `}
      aria-label={`Entrar com ${label}`}
      {...rest}
    >
      <span className="
        w-11 h-11 flex items-center justify-center
        rounded-full bg-cc-card border border-cc-border
        group-hover:border-cc-accent transition-colors duration-200
      ">
        <img src={iconSrc} alt={iconAlt} width={24} height={24} />
      </span>
      <span className="text-xs text-cc-muted group-hover:text-cc-text transition-colors duration-200">
        {label}
      </span>
    </button>
  )
}

export default SocialButton
