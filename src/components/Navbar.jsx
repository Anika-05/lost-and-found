import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { toggleTheme } from '../store/uiSlice'
import { logoutUser } from '../store/authSlice'
import { Sun, Moon, Menu, X, Search, PlusCircle, LogOut, User, MapPin } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dispatch = useDispatch()
  const location = useLocation()
  
  const theme = useSelector((state) => state.ui.theme)
  const user = useSelector((state) => state.auth.user)

  // Track page scroll to apply compact header styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Sync index.css dark mode state on mount
  useEffect(() => {
    document.body.setAttribute('data-theme', theme)
  }, [theme])

  const toggleMobileMenu = () => setIsOpen(!isOpen)
  const closeMobileMenu = () => setIsOpen(false)

  const handleLogout = () => {
    dispatch(logoutUser())
    closeMobileMenu()
  }

  const isActive = (path) => location.pathname === path

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <span className="logo-icon">🔍</span>
          <span className="logo-text">Re<span className="gradient-text">Find</span></span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/lost" className={`nav-link ${isActive('/lost') ? 'active' : ''}`}>Lost Items</Link>
          <Link to="/found" className={`nav-link ${isActive('/found') ? 'active' : ''}`}>Found Items</Link>
          <Link to="/post" className="btn btn-primary btn-post-header">
            <PlusCircle size={16} />
            <span>Report Item</span>
          </Link>
        </nav>

        {/* Toolbar & Auth Controls */}
        <div className="navbar-actions">
          {/* Theme Toggler */}
          <button 
            onClick={() => dispatch(toggleTheme())} 
            className="action-btn theme-toggle" 
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* User Session Interface */}
          {user ? (
            <div className="user-profile-menu">
              <div className="user-info-badge">
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="user-name-text">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="action-btn logout-btn" title="Sign Out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="btn btn-secondary auth-link-btn">
              <User size={16} />
              <span>Sign In</span>
            </Link>
          )}

          {/* Mobile Menu Toggler */}
          <button onClick={toggleMobileMenu} className="mobile-menu-toggle" aria-label="Toggle Menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="mobile-nav-drawer glass-panel">
          <nav className="mobile-nav-links">
            <Link to="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={closeMobileMenu}>Home</Link>
            <Link to="/lost" className={`mobile-nav-link ${isActive('/lost') ? 'active' : ''}`} onClick={closeMobileMenu}>Lost Items</Link>
            <Link to="/found" className={`mobile-nav-link ${isActive('/found') ? 'active' : ''}`} onClick={closeMobileMenu}>Found Items</Link>
            <Link to="/post" className="btn btn-primary" onClick={closeMobileMenu}>
              <PlusCircle size={16} />
              Report Item
            </Link>
            
            <div className="mobile-drawer-divider"></div>
            
            {user ? (
              <div className="mobile-user-section">
                <div className="mobile-user-info">
                  <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                  <span>{user.name}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-secondary mobile-logout-btn">
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link to="/auth" className="btn btn-secondary mobile-auth-btn" onClick={closeMobileMenu}>
                <User size={16} />
                <span>Sign In</span>
              </Link>
            )}
          </nav>
        </div>
      )}

      {/* Styling specific to the Navbar component */}
      <style dangerouslySetInnerHTML={{ __html: `
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(0px);
          -webkit-backdrop-filter: blur(0px);
          border-bottom: 1px solid transparent;
          transition: all var(--transition-normal);
          padding: 20px 0;
        }

        .navbar-header.scrolled {
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--color-border);
          box-shadow: var(--shadow-sm);
          padding: 12px 0;
        }

        .navbar-container {
          max-width: var(--max-width-content);
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.5rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--color-text-main);
        }

        .logo-icon {
          font-size: 1.8rem;
          line-height: 1;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 32px;
          margin-left: auto;
          margin-right: 32px;
        }

        .nav-link {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--color-text-muted);
          position: relative;
          padding: 4px 0;
        }

        .nav-link:hover {
          color: var(--color-text-main);
        }

        .nav-link.active {
          color: var(--color-primary);
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 2px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
        }

        .btn-post-header {
          padding: 8px 16px;
          font-size: 0.85rem;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: var(--color-bg-surface-elevated);
          border: 1px solid var(--color-border);
          color: var(--color-text-muted);
          transition: all var(--transition-fast);
        }

        .action-btn:hover {
          color: var(--color-text-main);
          border-color: var(--color-border-hover);
          background: var(--color-border);
          transform: translateY(-1px);
        }

        .user-profile-menu {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-info-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 12px 4px 4px;
          background: var(--color-bg-surface-elevated);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-full);
        }

        .user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          color: white;
          font-weight: 700;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
        }

        .user-name-text {
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--color-text-main);
          max-width: 100px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .logout-btn {
          color: var(--color-danger);
        }

        .logout-btn:hover {
          color: white;
          background: var(--color-danger);
          border-color: var(--color-danger);
        }

        .mobile-menu-toggle {
          display: none;
          color: var(--color-text-main);
        }

        /* Mobile Navigation Drawer */
        .mobile-nav-drawer {
          position: fixed;
          top: 80px;
          left: 16px;
          right: 16px;
          padding: 24px;
          z-index: 99;
          animation: slideInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-nav-link {
          font-size: 1.1rem;
          font-weight: 600;
          padding: 8px 0;
          color: var(--color-text-muted);
          border-bottom: 1px solid var(--color-border);
        }

        .mobile-nav-link.active {
          color: var(--color-primary);
          border-bottom-color: var(--color-primary);
        }

        .mobile-drawer-divider {
          height: 1px;
          background: var(--color-border);
          margin: 8px 0;
        }

        .mobile-user-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-user-info {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .navbar-header {
            padding: 16px 0;
            background: var(--glass-bg);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border-bottom: 1px solid var(--color-border);
          }
          
          .desktop-nav, .auth-link-btn, .user-profile-menu {
            display: none;
          }
          
          .mobile-menu-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border-radius: var(--radius-md);
            background: var(--color-bg-surface-elevated);
            border: 1px solid var(--color-border);
          }
        }
      ` }} />
    </header>
  )
}
