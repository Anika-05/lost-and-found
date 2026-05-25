import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { MapPin, Shield, HelpCircle, Heart } from 'lucide-react'

export default function Footer() {
  const items = useSelector(state => state.items.items)
  const resolvedCount = items.filter(i => i.status === 'claimed').length
  const activeCount = items.filter(i => i.status === 'open').length

  return (
    <footer className="app-footer">
      <div className="footer-container">
        {/* About column */}
        <div className="footer-col footer-about">
          <Link to="/" className="footer-logo">
            <span className="logo-icon">🔍</span>
            <span className="logo-text">Re<span className="gradient-text">Find</span></span>
          </Link>
          <p className="footer-desc">
            A premium lost and found network connecting missing belongings with their rightful owners. Fast, reliable, and secure.
          </p>
          <div className="footer-stats">
            <div className="stat-pill">
              <span className="stat-indicator active"></span>
              <span>{activeCount} Active Reports</span>
            </div>
            <div className="stat-pill">
              <span className="stat-indicator resolved"></span>
              <span>{resolvedCount} Recoveries</span>
            </div>
          </div>
        </div>

        {/* Directory Links column */}
        <div className="footer-col">
          <h4 className="footer-title">Explore</h4>
          <ul className="footer-links">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/lost">Lost Items</Link></li>
            <li><Link to="/found">Found Items</Link></li>
            <li><Link to="/post">Report Listing</Link></li>
          </ul>
        </div>

        {/* Support column */}
        <div className="footer-col">
          <h4 className="footer-title">Support & Trust</h4>
          <ul className="footer-links">
            <li><a href="#faqs" onClick={e => e.preventDefault()}><HelpCircle size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} /> FAQs & Help</a></li>
            <li><a href="#safety" onClick={e => e.preventDefault()}><Shield size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} /> Safety Guidelines</a></li>
            <li><a href="#terms" onClick={e => e.preventDefault()}>Terms of Service</a></li>
            <li><a href="#privacy" onClick={e => e.preventDefault()}>Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright-text">&copy; {new Date().getFullYear()} ReFind Network. All rights reserved.</p>
          <p className="made-with-love">
            Made with <Heart size={12} fill="var(--color-danger)" color="var(--color-danger)" /> to reconnect communities
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .app-footer {
          background: var(--color-bg-surface);
          border-top: 1px solid var(--color-border);
          padding: 60px 0 30px;
          margin-top: auto;
          transition: background-color var(--transition-normal), border-color var(--transition-normal);
        }

        .footer-container {
          max-width: var(--max-width-content);
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 48px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 1.4rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--color-text-main);
        }

        .footer-desc {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.6;
          max-width: 380px;
        }

        .footer-stats {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .stat-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          background: var(--color-bg-base);
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--color-text-muted);
          border: 1px solid var(--color-border);
        }

        .stat-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .stat-indicator.active {
          background-color: var(--color-warning);
          box-shadow: 0 0 8px var(--color-warning);
        }

        .stat-indicator.resolved {
          background-color: var(--color-success);
          box-shadow: 0 0 8px var(--color-success);
        }

        .footer-title {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--color-text-main);
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          font-weight: 500;
        }

        .footer-links a:hover {
          color: var(--color-primary);
          padding-left: 4px;
        }

        .footer-bottom {
          margin-top: 48px;
          border-top: 1px solid var(--color-border);
          padding-top: 24px;
        }

        .footer-bottom-content {
          max-width: var(--max-width-content);
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--color-text-light);
          font-weight: 500;
        }

        .made-with-love {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          
          .footer-bottom-content {
            flex-direction: column;
            gap: 12px;
            text-align: center;
          }
        }
      ` }} />
    </footer>
  )
}
