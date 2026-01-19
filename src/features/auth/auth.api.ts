import { api } from "../../lib/axios"

export const loginApi = (data: {
  email: string
  password: string
}) => {
  return api.post("/auth/login", data)
}

export const registerApi = (data: {
  name: string
  email: string
  password: string
}) => {
  return api.post("/auth/register", data)
}

export const getMeApi = () =>
  api.get("/auth/me")

