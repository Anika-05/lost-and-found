import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { loginUser, registerUser } from '../store/authSlice'
import { showToast } from '../store/uiSlice'
import { Mail, Lock, User, LogIn, UserPlus } from 'lucide-react'

export default function Auth() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const locationObj = useLocation()
  
  const user = useSelector((state) => state.auth.user)
  const loading = useSelector((state) => state.auth.loading)

  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Determine redirect url after successful login
  const getRedirectPath = () => {
    const params = new URLSearchParams(locationObj.search)
    return params.get('redirect') || '/'
  }

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      navigate(getRedirectPath())
    }
  }, [user, navigate, locationObj.search])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email.trim() || !password.trim()) {
      dispatch(showToast({ message: 'Email and password are required.', type: 'error' }))
      return
    }

    if (!isLogin && !name.trim()) {
      dispatch(showToast({ message: 'Name is required for registration.', type: 'error' }))
      return
    }

    if (password.length < 6) {
      dispatch(showToast({ message: 'Password must be at least 6 characters.', type: 'error' }))
      return
    }

    if (isLogin) {
      dispatch(loginUser({ email, password }))
    } else {
      dispatch(registerUser({ name, email, password }))
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className="auth-page-container">
      <div className="auth-card glass-panel">
        
        {/* Auth Toggle Header */}
        <div className="auth-header">
          <h1 className="auth-title">{isLogin ? 'Sign In' : 'Create Account'}</h1>
          <p className="auth-subtitle">
            {isLogin ? 'Welcome back to ReFind. Access your dashboard.' : 'Join ReFind to report items and connect with findings.'}
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          
          {/* Name Field (Register Mode Only) */}
          {!isLogin && (
            <div className="form-group">
              <label className="form-label" htmlFor="reg-name">Full Name</label>
              <div className="input-with-icon">
                <User className="field-icon" size={18} />
                <input 
                  id="reg-name"
                  type="text" 
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="auth-email">Email Address</label>
            <div className="input-with-icon">
              <Mail className="field-icon" size={18} />
              <input 
                id="auth-email"
                type="email" 
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="auth-pass">Password</label>
            <div className="input-with-icon">
              <Lock className="field-icon" size={18} />
              <input 
                id="auth-pass"
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          {/* Action Button */}
          <button 
            type="submit" 
            disabled={loading} 
            className={`btn btn-primary auth-submit-btn ${loading ? 'btn-disabled' : ''}`}
          >
            {loading ? (
              <div className="loading-spinner"></div>
            ) : isLogin ? (
              <>
                <LogIn size={18} />
                <span>Sign In</span>
              </>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        {/* Toggle link */}
        <div className="auth-toggle-link">
          {isLogin ? (
            <p>Don't have an account? <button onClick={toggleMode}>Register Here</button></p>
          ) : (
            <p>Already have an account? <button onClick={toggleMode}>Sign In Here</button></p>
          )}
        </div>

        {/* Demo user hint */}
        {isLogin && (
          <div className="demo-hint glass-card">
            <p className="demo-hint-title">💡 Quick Demo Login</p>
            <p className="demo-hint-text">Email: <code>john@example.com</code></p>
            <p className="demo-hint-text">Password: <code>password123</code></p>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .auth-page-container {
          max-width: 480px;
          margin: 40px auto;
        }

        .auth-card {
          padding: 40px;
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .auth-header {
          text-align: center;
        }

        .auth-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .auth-subtitle {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.5;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .field-icon {
          position: absolute;
          left: 14px;
          color: var(--color-text-light);
        }

        .input-with-icon .form-input {
          padding-left: 44px;
        }

        .auth-submit-btn {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
          margin-top: 10px;
          height: 52px;
        }

        .auth-toggle-link {
          text-align: center;
          font-size: 0.9rem;
          color: var(--color-text-muted);
        }

        .auth-toggle-link button {
          color: var(--color-primary);
          font-weight: 700;
          background: none;
          border: none;
          cursor: pointer;
        }

        .auth-toggle-link button:hover {
          text-decoration: underline;
        }

        /* Demo Hints */
        .demo-hint {
          padding: 16px;
          border-radius: var(--radius-md);
          background: var(--color-bg-base);
          border: 1px solid var(--color-border);
        }

        .demo-hint-title {
          font-weight: 700;
          font-size: 0.85rem;
          margin-bottom: 6px;
          color: var(--color-text-main);
        }

        .demo-hint-text {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 4px;
        }

        .demo-hint-text code {
          background: var(--color-bg-surface-elevated);
          padding: 2px 6px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          color: var(--color-primary);
        }

        /* Loading spinner */
        .loading-spinner {
          width: 24px;
          height: 24px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      ` }} />
    </div>
  )
}
