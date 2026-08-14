import { useState, type FormEvent } from 'react'
import { AuthLayout } from '../../templates/AuthLayout'
import { AuthBanner } from '../../organisms/AuthBanner'
import { AuthForm } from '../../organisms/AuthForm'
import type { AuthFieldConfig } from '../../organisms/AuthForm'

const LOGIN_FIELDS: AuthFieldConfig[] = [
  {
    id: 'email',
    label: 'Email ou usuário',
    inputProps: {
      type: 'text',
      placeholder: 'usuario123',
      autoComplete: 'username',
    },
  },
  {
    id: 'password',
    label: 'Senha',
    inputProps: {
      type: 'password',
      placeholder: '••••••',
      autoComplete: 'current-password',
    },
  },
]

export function LoginPage() {
  const [rememberMe, setRememberMe] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO: connect to API
  }

  return (
    <AuthLayout
      banner={
        <AuthBanner
          bannerSrc="/banner-login.png"
          bannerAlt="Desenvolvedora sorrindo em ambiente de alta tecnologia"
        />
      }
      form={
        <AuthForm
          title="Login"
          subtitle="Boas-vindas! Faça seu login."
          icon={
            <img
              src="/login.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="opacity-90"
            />
          }
          fields={LOGIN_FIELDS}
          submitLabel="Login"
          onSubmit={handleSubmit}
          showRememberMe
          rememberMe={rememberMe}
          onRememberMeChange={setRememberMe}
          forgotPasswordHref="#"
          footerProps={{
            message: 'Ainda não tem conta?',
            linkText: 'Crie seu cadastro!',
            linkHref: '/cadastro',
          }}
        />
      }
    />
  )
}

export default LoginPage
