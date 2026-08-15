export interface AuthFooterLinkIcon {
  src: string
  alt?: string
  width?: number
  height?: number
}

interface AuthFooterProps {
  message?: string
  linkText?: string
  linkHref?: string
  linkIcon?: AuthFooterLinkIcon
}

const DEFAULT_LINK_ICON: AuthFooterLinkIcon = {
  src: '/assignment.svg',
  width: 18,
  height: 21,
}

export function AuthFooter({
  message = 'Ainda não tem conta?',
  linkText = 'Crie seu cadastro!',
  linkHref = '/cadastro',
  linkIcon = DEFAULT_LINK_ICON,
}: AuthFooterProps) {
  return (
    <div className="flex items-center justify-center gap-1.5 text-sm">
      <span className="text-cc-muted">{message}</span>
      <a
        href={linkHref}
        className="inline-flex items-center gap-1.5 text-cc-accent font-semibold hover:brightness-125 transition-all duration-200"
      >
        {linkText}
        <img
          src={linkIcon.src}
          alt={linkIcon.alt ?? ''}
          aria-hidden="true"
          width={linkIcon.width}
          height={linkIcon.height}
        />
      </a>
    </div>
  )
}

export default AuthFooter
