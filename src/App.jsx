import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearToast } from './store/uiSlice'

// Component & Page imports
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import LostItems from './pages/LostItems'
import FoundItems from './pages/FoundItems'
import PostItem from './pages/PostItem'
import Auth from './pages/Auth'
import ItemDetails from './pages/ItemDetails'

// Lucide Icons for global use
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react'

export default function App() {
  const dispatch = useDispatch()
  const theme = useSelector((state) => state.ui.theme)
  const toast = useSelector((state) => state.ui.toast)

  // Centralized Theme synchronization on mount and state changes
  useEffect(() => {
    document.body.setAttribute('data-theme', theme)
  }, [theme])

  // Centralized Toast timer for auto dismissals
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        dispatch(clearToast())
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [toast, dispatch])

  const getToastIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={18} />
      case 'error':
        return <AlertTriangle size={18} />
      default:
        return <Info size={18} />
    }
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Navigation Bar */}
        <Navbar />

        {/* Page Router Wrap */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lost" element={<LostItems />} />
            <Route path="/found" element={<FoundItems />} />
            <Route path="/post" element={<PostItem />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/items/:id" element={<ItemDetails />} />
            {/* Fallback to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Toast Notification Wrapper */}
        {toast && (
          <div className="toast-container">
            <div className={`toast toast-${toast.type}`}>
              {getToastIcon(toast.type)}
              <span className="toast-message">{toast.message}</span>
              <button 
                onClick={() => dispatch(clearToast())} 
                className="toast-close-btn" 
                aria-label="Dismiss toast"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        /* Extra styles for App-level notifications and wrapper */
        .toast-message {
          flex: 1;
        }

        .toast-close-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          opacity: 0.8;
          transition: opacity var(--transition-fast);
          padding: 2px;
          border-radius: 50%;
        }

        .toast-close-btn:hover {
          opacity: 1;
          background: rgba(255, 255, 255, 0.15);
        }
      ` }} />
    </BrowserRouter>
  )
}
