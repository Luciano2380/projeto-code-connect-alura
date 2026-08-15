import { describe, it, expect } from 'vitest'
import { AxiosError } from 'axios'
import { getLoginErrorMessage, getSignupErrorMessage } from './errorMessages'

function axiosErrorWithStatus(status: number): AxiosError {
  const error = new AxiosError('Request failed')
  error.response = { status } as AxiosError['response']
  return error
}

describe('getLoginErrorMessage', () => {
  it('returns a connection message when there is no response', () => {
    const error = new AxiosError('Network Error')
    expect(getLoginErrorMessage(error)).toBe(
      'Não foi possível conectar ao servidor. Verifique sua conexão.',
    )
  })

  it('returns "Credenciais inválidas" for 401', () => {
    expect(getLoginErrorMessage(axiosErrorWithStatus(401))).toBe('Credenciais inválidas')
  })

  it('returns a validation message for 400', () => {
    expect(getLoginErrorMessage(axiosErrorWithStatus(400))).toBe(
      'Verifique os dados informados e tente novamente.',
    )
  })

  it('returns a generic message for anything else', () => {
    expect(getLoginErrorMessage(new Error('boom'))).toBe(
      'Ocorreu um erro inesperado. Tente novamente.',
    )
  })
})

describe('getSignupErrorMessage', () => {
  it('returns "E-mail já cadastrado" for 409', () => {
    expect(getSignupErrorMessage(axiosErrorWithStatus(409))).toBe('E-mail já cadastrado')
  })

  it('returns a validation message for 400', () => {
    expect(getSignupErrorMessage(axiosErrorWithStatus(400))).toBe(
      'Verifique os dados informados e tente novamente.',
    )
  })

  it('returns a generic message for anything else', () => {
    expect(getSignupErrorMessage(new Error('boom'))).toBe(
      'Ocorreu um erro inesperado. Tente novamente.',
    )
  })
})
