import { useAppDispatch } from "../store/hooks"
import { logout } from "../features/auth/auth.slice"

export default function Dashboard() {
  const dispatch = useAppDispatch()

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  )
}
