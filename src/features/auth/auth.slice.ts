import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { getMeApi, loginApi, registerApi } from "./auth.api"

export interface User {
  _id: string
  name: string
  email: string
}

interface AuthState {
  user: User | null
  token: string | null
  role: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
}

const token = localStorage.getItem("token")

const initialState: AuthState = {
  user: null,
  token,
  role: localStorage.getItem("role"),
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null
}

/* ---------- THUNKS ---------- */

export const login = createAsyncThunk(
  "auth/login",
  async (
    data: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await loginApi(data)
      return res.data
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Login failed"
      )
    }
  }
)

export const register = createAsyncThunk(
  "auth/register",
  async (
    data: { name: string; email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await registerApi(data)
      return res.data
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Register failed"
      )
    }
  }
)

export const loadUser = createAsyncThunk(
  "auth/loadUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getMeApi()
      return res.data
    } catch {
      return rejectWithValue("Session expired")
    }
  }
)


/* ---------- SLICE ---------- */

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem("token")
    }
  },
  extraReducers: (builder) => {
    builder
      /* LOGIN */
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem("token", action.payload.token)
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      /* REGISTER */
      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(loadUser.fulfilled, (state, action) => {
        state.user = action.payload.user
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer
