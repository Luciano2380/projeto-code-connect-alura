interface AuthFooterProps {
  message?: string
  linkText?: string
  linkHref?: string
}

export function AuthFooter({
  message = 'Ainda não tem conta?',
  linkText = 'Crie seu cadastro!',
  linkHref = '/cadastro',
}: AuthFooterProps) {
  return (
    <div className="flex items-center justify-center gap-1.5 text-sm">
      <span className="text-cc-muted">{message}</span>
      <a
        href={linkHref}
        className="inline-flex items-center gap-1.5 text-cc-accent font-semibold hover:brightness-125 transition-all duration-200"
      >
        {linkText}
        <img src="/assignment.svg" alt="" aria-hidden="true" width={18} height={21} />
      </a>
    </div>
  )
}

export default AuthFooter
