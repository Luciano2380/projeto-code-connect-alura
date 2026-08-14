import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
  children: ReactNode
  showArrow?: boolean
}

export function Button({
  variant = 'primary',
  children,
  showArrow = false,
  className = '',
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 w-full rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer'

  const variants: Record<string, string> = {
    primary:
      'bg-cc-accent text-cc-card py-3 px-6 hover:brightness-110 active:scale-[0.98] shadow-[0_0_20px_rgba(129,254,136,0.25)]',
    ghost:
      'bg-transparent text-cc-muted border border-cc-border py-2 px-4 hover:border-cc-accent hover:text-cc-accent',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
      {showArrow && (
        <img src="/arrow_forward.svg" alt="" aria-hidden="true" width={13} height={13} />
      )}
    </button>
  )
}

export default Button
