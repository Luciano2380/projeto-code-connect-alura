import { http } from './http'
import type {
  AuthResponse,
  LoginPayload,
  SignupPayload,
  UserResponse,
} from './auth.types'

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await http.post<AuthResponse>('/auth/login', payload)
  return data
}

export async function signup(payload: SignupPayload): Promise<UserResponse> {
  const { data } = await http.post<UserResponse>('/users', payload)
  return data
}

export async function getCurrentUser(token: string): Promise<UserResponse> {
  const { data } = await http.get<UserResponse>('/users/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
  return data
}
