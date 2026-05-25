import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ItemCard from '../components/ItemCard'
import { Search, PlusCircle, AlertCircle, CheckCircle, Database, ArrowRight } from 'lucide-react'

export default function Home() {
  const navigate = useNavigate()
  const items = useSelector((state) => state.items.items)
  const [searchQuery, setSearchQuery] = useState('')

  // Calculate statistics from current Redux state
  const lostCount = items.filter(i => i.type === 'lost' && i.status !== 'claimed').length
  const foundCount = items.filter(i => i.type === 'found' && i.status !== 'claimed').length
  const claimedCount = items.filter(i => i.status === 'claimed').length

  // Filter 3 recent unresolved items
  const recentItems = items
    .filter(item => item.status !== 'claimed')
    .slice(0, 3)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    navigate(`/lost?q=${encodeURIComponent(searchQuery)}`)
  }

  return (
    <div className="home-page-container">
      {/* Centered Hero Banner */}
      <section className="hero-section glass-panel">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-indicator"></span>
            <span>Active Community Network</span>
          </div>
          
          <h1 className="hero-title">
            Reconnecting You with <br />
            What <span className="gradient-text">Matters Most</span>
          </h1>
          
          <p className="hero-subtitle">
            ReFind is a modern, premium lost and found platform. Report misplaced items, list found valuables, and help reunite belongings with their owners.
          </p>

          {/* Quick Search Form */}
          <form onSubmit={handleSearchSubmit} className="hero-search-form">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="What did you lose? (e.g. wallet, car keys, tabby cat...)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn btn-primary search-submit-btn">Search</button>
          </form>

          {/* Hero CTAs */}
          <div className="hero-actions">
            <Link to="/post?type=lost" className="btn btn-primary btn-lg-hero">
              <AlertCircle size={18} />
              <span>I Lost Something</span>
            </Link>
            <Link to="/post?type=found" className="btn btn-secondary btn-lg-hero">
              <CheckCircle size={18} />
              <span>I Found Something</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Database Statistics Row */}
      <section className="stats-section">
        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper lost">
            <AlertCircle size={24} />
          </div>
          <div className="stat-info">
            <h3 className="stat-value">{lostCount}</h3>
            <p className="stat-label">Active Lost Reports</p>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper found">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <h3 className="stat-value">{foundCount}</h3>
            <p className="stat-label">Active Found Reports</p>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper claimed">
            <Database size={24} />
          </div>
          <div className="stat-info">
            <h3 className="stat-value">{claimedCount}</h3>
            <p className="stat-label">Reconnected Items</p>
          </div>
        </div>
      </section>

      {/* Recent Listings Section */}
      <section className="recent-section">
        <div className="recent-header">
          <div>
            <h2 className="section-title">Recent Reports</h2>
            <p className="section-subtitle">Browse the latest items uploaded to our network</p>
          </div>
          <div className="recent-view-all">
            <Link to="/lost" className="btn btn-secondary view-all-btn">
              <span>Browse All Lost</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/found" className="btn btn-secondary view-all-btn">
              <span>Browse All Found</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {recentItems.length > 0 ? (
          <div className="items-grid">
            {recentItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-state-panel glass-panel">
            <p>No active reports at the moment. You're in the clear!</p>
          </div>
        )}
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .home-page-container {
          display: flex;
          flex-direction: column;
          gap: 60px;
        }

        /* Hero styling - Centered Typography */
        .hero-section {
          padding: 80px 48px;
          border-radius: var(--radius-lg);
          background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.08), transparent 40%), var(--glass-bg);
          position: relative;
          text-align: center;
        }

        .hero-content {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          background: rgba(var(--color-primary-rgb), 0.1);
          border: 1px solid rgba(var(--color-primary-rgb), 0.2);
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--color-primary);
          width: fit-content;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--color-text-muted);
          line-height: 1.6;
          max-width: 600px;
        }

        .hero-search-form {
          display: flex;
          align-items: center;
          background: var(--color-bg-surface-elevated);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: 6px 6px 6px 18px;
          margin-top: 10px;
          gap: 12px;
          width: 100%;
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-fast);
        }

        .hero-search-form:focus-within {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 4px rgba(var(--color-primary-rgb), 0.15);
          background: var(--color-bg-surface);
        }

        .search-icon {
          color: var(--color-text-light);
        }

        .search-input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-size: 1rem;
          color: var(--color-text-main);
        }

        .search-submit-btn {
          padding: 10px 24px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          margin-top: 10px;
          justify-content: center;
          width: 100%;
        }

        .btn-lg-hero {
          padding: 12px 24px;
          font-size: 1rem;
        }

        /* Stats Row */
        .stats-section {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 24px;
          border-radius: var(--radius-md);
        }

        .stat-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
        }

        .stat-icon-wrapper.lost {
          background: rgba(239, 68, 68, 0.1);
          color: var(--color-danger);
        }

        .stat-icon-wrapper.found {
          background: rgba(34, 197, 94, 0.1);
          color: var(--color-success);
        }

        .stat-icon-wrapper.claimed {
          background: rgba(99, 102, 241, 0.1);
          color: var(--color-primary);
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--color-text-main);
        }

        .stat-label {
          font-size: 0.88rem;
          color: var(--color-text-muted);
          font-weight: 600;
        }

        /* Recent section header */
        .recent-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .recent-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px;
        }

        .section-title {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--color-text-main);
        }

        .section-subtitle {
          font-size: 0.95rem;
          color: var(--color-text-muted);
        }

        .recent-view-all {
          display: flex;
          gap: 12px;
        }

        .view-all-btn {
          font-size: 0.88rem;
          padding: 8px 16px;
        }

        .empty-state-panel {
          padding: 48px;
          text-align: center;
          color: var(--color-text-muted);
          font-size: 1rem;
        }

        @media (max-width: 992px) {
          .stats-section {
            grid-template-columns: 1fr;
          }
          
          .hero-title {
            font-size: 2.4rem;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 40px 24px;
          }
          
          .hero-search-form {
            flex-direction: column;
            padding: 8px;
            background: transparent;
            border: none;
            box-shadow: none;
            gap: 12px;
          }

          .hero-search-form:focus-within {
            box-shadow: none;
          }

          .search-input {
            width: 100%;
            background: var(--color-bg-surface-elevated);
            border: 1px solid var(--color-border);
            padding: 12px 16px;
            border-radius: var(--radius-sm);
          }

          .search-submit-btn {
            width: 100%;
          }

          .hero-actions {
            flex-direction: column;
            width: 100%;
          }

          .btn-lg-hero {
            width: 100%;
          }

          .recent-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .recent-view-all {
            width: 100%;
            flex-direction: column;
          }

          .view-all-btn {
            width: 100%;
          }
        }
      ` }} />
    </div>
  )
}
