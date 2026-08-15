import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../../templates/AuthLayout'
import { AuthBanner } from '../../organisms/AuthBanner'
import { AuthForm } from '../../organisms/AuthForm'
import type { AuthFieldConfig } from '../../organisms/AuthForm'
import { login } from '../../../services/authService'
import { getLoginErrorMessage } from '../../../services/errorMessages'
import { setToken } from '../../../services/tokenStorage'

interface LocationState {
  infoMessage?: string
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const infoMessage = (location.state as LocationState | null)?.infoMessage

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | undefined>()

  const fields: AuthFieldConfig[] = [
    {
      id: 'email',
      label: 'Email ou usuário',
      inputProps: {
        type: 'text',
        placeholder: 'usuario123',
        autoComplete: 'username',
        value: email,
        onChange: (e) => setEmail(e.target.value),
      },
    },
    {
      id: 'password',
      label: 'Senha',
      inputProps: {
        type: 'password',
        placeholder: '••••••',
        autoComplete: 'current-password',
        value: password,
        onChange: (e) => setPassword(e.target.value),
      },
    },
  ]

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMessage(undefined)
    setIsSubmitting(true)

    try {
      const { access_token } = await login({ email, password })
      setToken(access_token)
      navigate('/home', { replace: true })
    } catch (error) {
      setErrorMessage(getLoginErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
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
          fields={fields}
          submitLabel="Login"
          onSubmit={handleSubmit}
          showRememberMe
          rememberMe={rememberMe}
          onRememberMeChange={setRememberMe}
          forgotPasswordHref="#"
          errorMessage={errorMessage}
          infoMessage={infoMessage}
          isSubmitting={isSubmitting}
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
