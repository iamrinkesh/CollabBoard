import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { AuthState, User } from "../../types/auth.types"

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("token"),
  loading: false
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) {
      state.user = action.payload.user
      state.token = action.payload.token
      localStorage.setItem("token", action.payload.token)
      localStorage.setItem("role", action.payload.user.role)
    },

    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem("token")
    }
  }
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
