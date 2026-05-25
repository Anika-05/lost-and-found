import { createSlice } from '@reduxjs/toolkit'

const getInitialTheme = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const storedPrefs = window.localStorage.getItem('theme-mode')
    if (typeof storedPrefs === 'string') {
      return storedPrefs
    }
    const userMedia = window.matchMedia('(prefers-color-scheme: dark)')
    if (userMedia.matches) {
      return 'dark'
    }
  }
  return 'light' // default
}

const initialState = {
  theme: getInitialTheme(),
  toast: null, // { message: string, type: 'success' | 'error' | 'info' }
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme-mode', state.theme)
      document.body.setAttribute('data-theme', state.theme)
    },
    setTheme(state, action) {
      state.theme = action.payload
      localStorage.setItem('theme-mode', state.theme)
      document.body.setAttribute('data-theme', state.theme)
    },
    showToast(state, action) {
      state.toast = {
        message: action.payload.message,
        type: action.payload.type || 'info',
        id: Date.now()
      }
    },
    clearToast(state) {
      state.toast = null
    }
  }
})

export const { toggleTheme, setTheme, showToast, clearToast } = uiSlice.actions
export default uiSlice.reducer
