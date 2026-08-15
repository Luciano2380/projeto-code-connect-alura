import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '../../templates/AuthLayout'
import { AuthBanner } from '../../organisms/AuthBanner'
import { AuthForm } from '../../organisms/AuthForm'
import type { AuthFieldConfig } from '../../organisms/AuthForm'
import { login, signup } from '../../../services/authService'
import { getSignupErrorMessage } from '../../../services/errorMessages'
import { setToken } from '../../../services/tokenStorage'

export function SignupPage() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | undefined>()

  const fields: AuthFieldConfig[] = [
    {
      id: 'name',
      label: 'Nome',
      inputProps: {
        type: 'text',
        placeholder: 'Nome completo',
        autoComplete: 'name',
        value: name,
        onChange: (e) => setName(e.target.value),
      },
    },
    {
      id: 'email',
      label: 'Email',
      inputProps: {
        type: 'email',
        placeholder: 'Digite seu email',
        autoComplete: 'email',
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
        autoComplete: 'new-password',
        value: password,
        onChange: (e) => setPassword(e.target.value),
      },
    },
  ]

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMessage(undefined)
    setIsSubmitting(true)

    let signupSucceeded = false
    try {
      await signup({ name, email, password })
      signupSucceeded = true

      const { access_token } = await login({ email, password })
      setToken(access_token)
      navigate('/home', { replace: true })
    } catch (error) {
      if (signupSucceeded) {
        navigate('/login', {
          replace: true,
          state: { infoMessage: 'Cadastro realizado! Faça login para continuar.' },
        })
        return
      }
      setErrorMessage(getSignupErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      banner={
        <AuthBanner
          bannerSrc="/banner-cadastro.png"
          bannerAlt="Desenvolvedora analisando dados em ambiente de alta tecnologia"
        />
      }
      form={
        <AuthForm
          title="Cadastro"
          subtitle="Olá! Preencha seus dados."
          fields={fields}
          submitLabel="Cadastrar"
          onSubmit={handleSubmit}
          showRememberMe
          rememberMe={rememberMe}
          onRememberMeChange={setRememberMe}
          showForgotPassword={false}
          errorMessage={errorMessage}
          isSubmitting={isSubmitting}
          footerProps={{
            message: 'Já tem conta?',
            linkText: 'Faça seu login!',
            linkHref: '/login',
            linkIcon: { src: '/login.png', width: 20, height: 18 },
          }}
        />
      }
    />
  )
}

export default SignupPage
