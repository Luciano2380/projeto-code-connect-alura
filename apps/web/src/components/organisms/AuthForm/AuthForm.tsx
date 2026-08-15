import type { FormEvent, InputHTMLAttributes, ReactNode } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Divider } from '../../atoms/Divider'
import { FormField } from '../../molecules/FormField'
import { SocialLoginGroup } from '../../molecules/SocialLoginGroup'
import { AuthFooter } from '../../molecules/AuthFooter'
import type { AuthFooterLinkIcon } from '../../molecules/AuthFooter'

export interface AuthFieldConfig {
  id: string
  label: string
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>
}

export interface AuthFooterConfig {
  message?: string
  linkText?: string
  linkHref?: string
  linkIcon?: AuthFooterLinkIcon
}

interface AuthFormProps {
  title: string
  subtitle: string
  icon?: ReactNode
  fields: AuthFieldConfig[]
  submitLabel?: string
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  showRememberMe?: boolean
  rememberMe?: boolean
  onRememberMeChange?: (checked: boolean) => void
  showForgotPassword?: boolean
  forgotPasswordHref?: string
  footerProps?: AuthFooterConfig
  onGithubClick?: () => void
  onGoogleClick?: () => void
  errorMessage?: string
  infoMessage?: string
  isSubmitting?: boolean
}

export function AuthForm({
  title,
  subtitle,
  icon,
  fields,
  submitLabel = 'Login',
  onSubmit,
  showRememberMe = true,
  rememberMe = false,
  onRememberMeChange,
  showForgotPassword = true,
  forgotPasswordHref = '#',
  footerProps,
  onGithubClick,
  onGoogleClick,
  errorMessage,
  infoMessage,
  isSubmitting = false,
}: AuthFormProps) {
  return (
    <div className="flex flex-col justify-center h-full px-10 py-10 gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          {icon && <span className="flex-shrink-0">{icon}</span>}
          <h1 className="text-3xl font-bold text-cc-text m-0">{title}</h1>
        </div>
        <p className="text-cc-muted text-sm">{subtitle}</p>
      </div>

      {/* Form */}
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        {fields.map((field) => (
          <FormField
            key={field.id}
            id={field.id}
            label={field.label}
            inputProps={field.inputProps}
          />
        ))}

        {/* Remember me + Forgot password */}
        {showRememberMe && (
          <div className={showForgotPassword ? 'flex items-center justify-between' : 'flex items-center'}>
            <Checkbox
              id="remember-me"
              label="Lembrar-me"
              checked={rememberMe}
              onChange={onRememberMeChange ?? (() => {})}
            />
            {showForgotPassword && (
              <a
                href={forgotPasswordHref}
                className="text-xs text-cc-muted hover:text-cc-accent transition-colors duration-200"
              >
                Esqueci a senha
              </a>
            )}
          </div>
        )}

        {errorMessage && (
          <p className="text-sm text-cc-error" role="alert">
            {errorMessage}
          </p>
        )}
        {!errorMessage && infoMessage && (
          <p className="text-sm text-cc-accent" role="status">
            {infoMessage}
          </p>
        )}

        <Button type="submit" variant="primary" showArrow className="mt-1" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : submitLabel}
        </Button>
      </form>

      {/* Social login */}
      <div className="flex flex-col gap-4">
        <Divider />
        <SocialLoginGroup onGithubClick={onGithubClick} onGoogleClick={onGoogleClick} />
      </div>

      {/* Footer */}
      {footerProps !== undefined && <AuthFooter {...footerProps} />}
    </div>
  )
}

export default AuthForm
