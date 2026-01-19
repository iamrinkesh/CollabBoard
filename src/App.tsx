import { useEffect } from "react"
import AppRouter from "./app/AppRouter"
import { loadUser } from "./features/auth/auth.slice"
import { useAppDispatch, useAppSelector } from "./store/hooks"

export default function App() {
  const dispatch = useAppDispatch()
  const token = useAppSelector(state => state.auth.token)
  
  useEffect(() => {
    if (token) {
      dispatch(loadUser())
    }
  }, [token])
  
  return <AppRouter />
}


