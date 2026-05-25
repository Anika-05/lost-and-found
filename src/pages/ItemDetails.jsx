import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { claimItem } from '../store/itemsSlice'
import { showToast } from '../store/uiSlice'
import { 
  ArrowLeft, MapPin, Calendar, Tag, DollarSign, Mail, 
  Send, User, CheckCircle2, ShieldAlert, Navigation,
  Laptop, Key, Dog, FileText, Shirt, Gem, Box
} from 'lucide-react'

export default function ItemDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const items = useSelector((state) => state.items.items)
  const user = useSelector((state) => state.auth.user)
  const loading = useSelector((state) => state.items.loading)

  const item = items.find((i) => i.id === id)

  // Message Form State for contact flow
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  if (!item) {
    return (
      <div className="details-not-found glass-panel">
        <ShieldAlert size={48} className="not-found-icon" />
        <h2>Listing Not Found</h2>
        <p>The item report you are looking for does not exist or has been removed.</p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} />
          <span>Return Home</span>
        </Link>
      </div>
    )
  }

  const { title, type, category, date, location, description, reporterName, contactEmail, reward, status } = item

  const formatDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateStr).toLocaleDateString('en-US', options)
  }

  // Get matching category colors
  const getCategoryColor = (cat) => {
    const colors = {
      electronics: 'hsl(210, 100%, 45%)',
      keys: 'hsl(35, 100%, 45%)',
      pets: 'hsl(140, 70%, 40%)',
      documents: 'hsl(280, 80%, 50%)',
      clothing: 'hsl(330, 80%, 50%)',
      jewelry: 'hsl(45, 100%, 40%)'
    }
    return colors[cat.toLowerCase()] || 'var(--color-primary)'
  }

  // Map category to Lucide icon for vectorless UI
  const getCategoryIcon = (cat) => {
    switch (cat.toLowerCase()) {
      case 'electronics': return <Laptop size={52} />
      case 'keys': return <Key size={52} />
      case 'pets': return <Dog size={52} />
      case 'documents': return <FileText size={52} />
      case 'clothing': return <Shirt size={52} />
      case 'jewelry': return <Gem size={52} />
      default: return <Box size={52} />
    }
  }

  // Handle Mark as Claimed/Resolved (for owners)
  const handleResolve = () => {
    if (window.confirm("Are you sure you want to mark this item as resolved/claimed?")) {
      dispatch(claimItem(id))
    }
  }

  // Handle Contact message submission
  const handleContactSubmit = (e) => {
    e.preventDefault()
    if (!message.trim()) return

    setSending(true)
    setTimeout(() => {
      setSending(false)
      setMessage('')
      dispatch(showToast({ 
        message: `Your message has been sent to ${reporterName}! They will contact you shortly via email.`, 
        type: 'success' 
      }))
    }, 1000)
  }

  // Check if current user is the one who posted the item
  const isReporter = user && user.email === contactEmail

  return (
    <div className="details-page-container">
      {/* Back button link */}
      <div className="details-back-bar">
        <Link to={type === 'lost' ? '/lost' : '/found'} className="btn btn-secondary back-link">
          <ArrowLeft size={16} />
          <span>Back to Directory</span>
        </Link>
      </div>

      {/* Main Details Panel Layout */}
      <div className="details-grid-wrapper">
        
        {/* Left Side: Category Icon Panel + Location Map */}
        <div className="details-col-media">
          <div 
            className="media-card glass-panel"
            style={{ 
              background: `linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.05), rgba(var(--color-primary-rgb), 0.12))`
            }}
          >
            <div className="category-details-icon" style={{ color: getCategoryColor(category) }}>
              {getCategoryIcon(category)}
            </div>
          </div>

          {/* Premium Location Map Visual */}
          <div className="map-card glass-panel">
            <div className="map-header">
              <Navigation size={16} className="map-header-icon" />
              <span>Location Context</span>
            </div>
            
            {/* Visual CSS-based Map Mockup */}
            <div className="map-visual-mockup">
              <div className="map-grid-lines"></div>
              <div className="map-pulse-wrapper" style={{ top: '45%', left: '55%' }}>
                <span className="map-pulse-ring"></span>
                <MapPin size={24} className="map-pin-marker" />
              </div>
              <div className="map-label-card">
                <p className="map-label-title">{location}</p>
                <p className="map-label-meta">Reported {type === 'lost' ? 'Lost' : 'Found'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Descriptions + CTAs */}
        <div className="details-col-content">
          <div className="info-card glass-panel">
            
            {/* Title / Badges */}
            <div className="info-header">
              <div className="info-badges">
                {status === 'claimed' ? (
                  <span className="badge badge-resolved">
                    <CheckCircle2 size={12} />
                    <span>Claimed / Resolved</span>
                  </span>
                ) : type === 'lost' ? (
                  <span className="badge badge-lost">Lost Report</span>
                ) : (
                  <span className="badge badge-found">Found Report</span>
                )}
                
                <span className="badge-category">
                  <Tag size={12} />
                  <span>{category}</span>
                </span>
              </div>
              
              <h1 className="info-title">{title}</h1>
              
              {type === 'lost' && reward && reward !== 'None' && status !== 'claimed' && (
                <div className="details-reward-banner">
                  <DollarSign size={18} />
                  <span>Offering Reward: <strong>{reward}</strong></span>
                </div>
              )}
            </div>

            {/* Event Meta Details */}
            <div className="info-meta-grid">
              <div className="meta-cell">
                <MapPin size={18} className="meta-icon" />
                <div>
                  <h4 className="meta-cell-title">Last Known Location</h4>
                  <p className="meta-cell-value">{location}</p>
                </div>
              </div>

              <div className="meta-cell">
                <Calendar size={18} className="meta-icon" />
                <div>
                  <h4 className="meta-cell-title">Date {type === 'lost' ? 'Lost' : 'Found'}</h4>
                  <p className="meta-cell-value">{formatDate(date)}</p>
                </div>
              </div>
            </div>

            {/* Description Text */}
            <div className="info-description-section">
              <h3 className="section-heading">Detailed Description</h3>
              <p className="description-text">{description}</p>
            </div>

            <div className="info-divider"></div>

            {/* Claim / Action Portal Section */}
            <div className="info-action-section">
              
              {/* Scenario 1: Item is resolved */}
              {status === 'claimed' ? (
                <div className="action-card success-card">
                  <CheckCircle2 size={24} className="card-icon" />
                  <div>
                    <h4 className="action-card-title">This listing is closed</h4>
                    <p className="action-card-desc">The item has been successfully recovered and reunited with its owner.</p>
                  </div>
                </div>
              ) : 
              
              /* Scenario 2: Current user posted this item */
              isReporter ? (
                <div className="action-card owner-card">
                  <div className="owner-card-content">
                    <h4 className="action-card-title">You reported this item</h4>
                    <p className="action-card-desc">If the item has been returned, mark this listing as claimed to close the report.</p>
                    <button 
                      onClick={handleResolve} 
                      disabled={loading} 
                      className="btn btn-primary btn-resolve"
                    >
                      Mark as Claimed / Resolved
                    </button>
                  </div>
                </div>
              ) : 
              
              /* Scenario 3: Visitor is NOT logged in */
              !user ? (
                <div className="action-card login-prompt-card">
                  <ShieldAlert size={24} className="card-icon" />
                  <div className="prompt-content">
                    <h4 className="action-card-title">Want to claim or contact?</h4>
                    <p className="action-card-desc">Please sign in to securely contact the reporter and arrange key verification.</p>
                    <Link to={`/auth?redirect=/items/${id}`} className="btn btn-primary btn-signin-details">
                      Sign In to Contact
                    </Link>
                  </div>
                </div>
              ) : 
              
              /* Scenario 4: Logged in visitor can send a message */
              (
                <div className="contact-form-wrapper">
                  <h3 className="section-heading">Contact Reporter</h3>
                  <p className="contact-desc">Send a secure message to <strong>{reporterName}</strong>. Your registered email address will be shared to facilitate verification.</p>
                  
                  <form onSubmit={handleContactSubmit} className="contact-form">
                    <div className="form-group">
                      <textarea
                        rows="3"
                        placeholder="Introduce yourself, describe the item's specifics, or ask a question to verify ownership..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="form-input"
                        required
                      />
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={sending} 
                      className={`btn btn-primary btn-send-message ${sending ? 'btn-disabled' : ''}`}
                    >
                      {sending ? (
                        <div className="spinner-small"></div>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .details-page-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .details-back-bar {
          display: flex;
        }

        .back-link {
          padding: 8px 16px;
          font-size: 0.88rem;
        }

        .details-grid-wrapper {
          display: grid;
          grid-template-columns: 1.2fr 1.8fr;
          gap: 32px;
          align-items: start;
        }

        .details-col-media {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .media-card {
          border-radius: var(--radius-md);
          height: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg-base);
          border: 1px solid var(--color-border);
        }

        .category-details-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: var(--color-bg-surface);
          box-shadow: var(--shadow-sm);
        }

        /* Map Mockup styling */
        .map-card {
          padding: 20px;
          border-radius: var(--radius-md);
        }

        .map-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          font-size: 0.95rem;
          margin-bottom: 12px;
          font-family: var(--font-heading);
        }

        .map-header-icon {
          color: var(--color-primary);
        }

        .map-visual-mockup {
          position: relative;
          height: 180px;
          border-radius: var(--radius-sm);
          background-color: var(--color-bg-base);
          overflow: hidden;
          border: 1px solid var(--color-border);
        }

        .map-grid-lines {
          position: absolute;
          inset: 0;
          opacity: 0.08;
          background-size: 20px 20px;
          background-image: 
            linear-gradient(to right, var(--color-text-main) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-text-main) 1px, transparent 1px);
        }

        /* Adjust lines opacity for light mode */
        [data-theme='light'] .map-grid-lines {
          opacity: 0.04;
        }

        .map-pulse-wrapper {
          position: absolute;
          transform: translate(-50%, -50%);
        }

        .map-pin-marker {
          color: var(--color-danger);
          position: relative;
          z-index: 2;
        }

        .map-pulse-ring {
          position: absolute;
          top: 6px;
          left: 6px;
          width: 12px;
          height: 12px;
          background-color: rgba(239, 68, 68, 0.4);
          border-radius: 50%;
          z-index: 1;
          animation: pulseMap 1.8s infinite ease-out;
        }

        @keyframes pulseMap {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(3.5); opacity: 0; }
        }

        .map-label-card {
          position: absolute;
          bottom: 12px;
          left: 12px;
          right: 12px;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-sm);
          padding: 8px 12px;
          box-shadow: var(--shadow-sm);
        }

        .map-label-title {
          font-weight: 700;
          font-size: 0.8rem;
          color: var(--color-text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .map-label-meta {
          font-size: 0.7rem;
          color: var(--color-text-light);
        }

        /* Info Card Right Side content */
        .info-card {
          padding: 32px;
          border-radius: var(--radius-md);
        }

        .info-header {
          margin-bottom: 24px;
        }

        .info-badges {
          display: flex;
          gap: 10px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }

        .badge-category {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--color-bg-base);
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--color-text-muted);
          border: 1px solid var(--color-border);
        }

        .info-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 12px;
        }

        .details-reward-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(99, 102, 241, 0.15));
          border: 1px solid rgba(245, 158, 11, 0.2);
          color: var(--color-text-main);
          padding: 10px 16px;
          border-radius: var(--radius-sm);
          font-size: 0.92rem;
        }

        .details-reward-banner strong {
          color: var(--color-warning);
          font-size: 1rem;
        }

        /* Meta Grid */
        .info-meta-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 28px;
          padding: 18px 0;
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }

        .meta-cell {
          display: flex;
          gap: 12px;
        }

        .meta-icon {
          color: var(--color-primary);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .meta-cell-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--color-text-light);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 4px;
        }

        .meta-cell-value {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--color-text-main);
          line-height: 1.4;
        }

        /* Description text */
        .info-description-section {
          margin-bottom: 28px;
        }

        .section-heading {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 12px;
          font-family: var(--font-heading);
        }

        .description-text {
          font-size: 0.95rem;
          color: var(--color-text-muted);
          line-height: 1.7;
          white-space: pre-line;
        }

        .info-divider {
          height: 1px;
          background: var(--color-border);
          margin-bottom: 28px;
        }

        /* Action/Claim cards */
        .action-card {
          display: flex;
          gap: 16px;
          padding: 20px;
          border-radius: var(--radius-md);
        }

        .action-card-title {
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 4px;
        }

        .action-card-desc {
          font-size: 0.88rem;
          color: var(--color-text-muted);
          line-height: 1.5;
        }

        .success-card {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: var(--color-success);
        }

        .success-card .card-icon {
          color: var(--color-success);
          flex-shrink: 0;
        }

        .success-card .action-card-desc {
          color: var(--color-text-muted);
        }

        .owner-card {
          background: var(--color-bg-surface-elevated);
          border: 1px solid var(--color-border);
          width: 100%;
        }

        .owner-card-content {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
        }

        .btn-resolve {
          align-self: flex-start;
          padding: 10px 18px;
          font-size: 0.9rem;
        }

        .login-prompt-card {
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.15);
        }

        .login-prompt-card .card-icon {
          color: var(--color-primary);
          flex-shrink: 0;
        }

        .prompt-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }

        .btn-signin-details {
          align-self: flex-start;
          padding: 8px 16px;
          font-size: 0.88rem;
        }

        /* Message form styles */
        .contact-form-wrapper {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .contact-desc {
          font-size: 0.88rem;
          color: var(--color-text-muted);
          margin-bottom: 12px;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .btn-send-message {
          align-self: flex-start;
          height: 42px;
          padding: 0 20px;
          font-size: 0.9rem;
        }

        .spinner-small {
          width: 18px;
          height: 18px;
          border: 2.5px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s ease-in-out infinite;
        }

        /* Not found panel styling */
        .details-not-found {
          padding: 60px 40px;
          text-align: center;
          max-width: 480px;
          margin: 40px auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          border-radius: var(--radius-lg);
        }

        .not-found-icon {
          color: var(--color-danger);
        }

        @media (max-width: 992px) {
          .details-grid-wrapper {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        @media (max-width: 600px) {
          .info-card {
            padding: 20px;
          }
          
          .info-meta-grid {
            grid-template-columns: 1fr;
          }

          .btn-resolve, .btn-signin-details, .btn-send-message {
            width: 100%;
          }
        }
      ` }} />
    </div>
  )
}
