export interface LoginPayload {
  email: string
  password: string
}

export interface SignupPayload {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  access_token: string
}

export interface UserResponse {
  id: string
  name: string
  email: string
  createdAt: string
}
