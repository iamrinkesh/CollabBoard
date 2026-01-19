export interface User {
  _id: string
  name: string
  email: string
  role: "admin" | "member"
}

export interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
}
