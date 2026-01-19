import { Navigate } from "react-router-dom"
import { useAppSelector } from "../store/hooks"
import type { JSX } from "react"

export default function ProtectedRoute({
  children
}: {
  children: JSX.Element
}) {
  const { user, token } = useAppSelector((state) => state.auth)

  if (!token) return <Navigate to="/login" replace />

  if (!user) return <div>Loading session...</div>

  return children
}