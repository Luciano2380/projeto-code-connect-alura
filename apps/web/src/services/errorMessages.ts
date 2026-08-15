import axios from 'axios'

const CONNECTION_ERROR = 'Não foi possível conectar ao servidor. Verifique sua conexão.'
const VALIDATION_ERROR = 'Verifique os dados informados e tente novamente.'
const UNEXPECTED_ERROR = 'Ocorreu um erro inesperado. Tente novamente.'

export function getLoginErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return CONNECTION_ERROR
    if (error.response.status === 401) return 'Credenciais inválidas'
    if (error.response.status === 400) return VALIDATION_ERROR
  }
  return UNEXPECTED_ERROR
}

export function getSignupErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return CONNECTION_ERROR
    if (error.response.status === 409) return 'E-mail já cadastrado'
    if (error.response.status === 400) return VALIDATION_ERROR
  }
  return UNEXPECTED_ERROR
}
