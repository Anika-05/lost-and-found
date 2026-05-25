import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { showToast } from './uiSlice'

// Get initial user from local storage
const getInitialUser = () => {
  const user = localStorage.getItem('refind-user')
  return user ? JSON.parse(user) : null
}

// Get mock database of registered users or initialize with default
const getMockUsers = () => {
  const users = localStorage.getItem('refind-mock-db')
  if (!users) {
    const defaultUsers = [{ name: 'John Doe', email: 'john@example.com', password: 'password123' }]
    localStorage.setItem('refind-mock-db', JSON.stringify(defaultUsers))
    return defaultUsers
  }
  return JSON.parse(users)
}

// Simulated network delay helper
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Async Thunk for Logging In
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { dispatch, rejectWithValue }) => {
    try {
      await delay(800) // Mock API latency
      const users = getMockUsers()
      const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
      
      if (!user) {
        dispatch(showToast({ message: 'Invalid email or password.', type: 'error' }))
        return rejectWithValue('Invalid credentials')
      }
      
      // Save session
      const sessionUser = { name: user.name, email: user.email }
      localStorage.setItem('refind-user', JSON.stringify(sessionUser))
      dispatch(showToast({ message: `Welcome back, ${user.name}!`, type: 'success' }))
      return sessionUser
    } catch (error) {
      dispatch(showToast({ message: 'Login failed. Please try again.', type: 'error' }))
      return rejectWithValue(error.message)
    }
  }
)

// Async Thunk for Registering
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async ({ name, email, password }, { dispatch, rejectWithValue }) => {
    try {
      await delay(800) // Mock API latency
      const users = getMockUsers()
      const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
      
      if (exists) {
        dispatch(showToast({ message: 'Email already registered.', type: 'error' }))
        return rejectWithValue('User already exists')
      }
      
      const newUser = { name, email, password }
      users.push(newUser)
      localStorage.setItem('refind-mock-db', JSON.stringify(users))
      
      // Auto login after register
      const sessionUser = { name, email }
      localStorage.setItem('refind-user', JSON.stringify(sessionUser))
      dispatch(showToast({ message: 'Registration successful! Logged in.', type: 'success' }))
      return sessionUser
    } catch (error) {
      dispatch(showToast({ message: 'Registration failed.', type: 'error' }))
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  user: getInitialUser(),
  loading: false,
  error: null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logoutUser(state, { payload }) {
      state.user = null
      state.error = null
      localStorage.removeItem('refind-user')
    }
  },
  extraReducers: (builder) => {
    builder
      // Login flow
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Register flow
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

export const { logoutUser } = authSlice.actions
export default authSlice.reducer
