import React from 'react'
import { Link } from 'react-router-dom'
import { 
  MapPin, Calendar, ArrowRight, CheckCircle, Tag, 
  Laptop, Key, Dog, FileText, Shirt, Gem, Box 
} from 'lucide-react'

export default function ItemCard({ item }) {
  const { id, title, type, category, date, location, description, status, reward } = item

  // Format date for better presentation (e.g., "May 22, 2026")
  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' }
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
      case 'electronics': return <Laptop size={36} />
      case 'keys': return <Key size={36} />
      case 'pets': return <Dog size={36} />
      case 'documents': return <FileText size={36} />
      case 'clothing': return <Shirt size={36} />
      case 'jewelry': return <Gem size={36} />
      default: return <Box size={36} />
    }
  }

  return (
    <div className={`item-card glass-card ${status === 'claimed' ? 'item-claimed' : ''}`}>
      {/* Color Grid / Category Header Container (Replaces cover image) */}
      <div 
        className="card-media-wrapper" 
        style={{ 
          background: `linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.05), rgba(var(--color-primary-rgb), 0.12))` 
        }}
      >
        <div className="category-icon-display" style={{ color: getCategoryColor(category) }}>
          {getCategoryIcon(category)}
        </div>
        
        {/* Type Badge (Lost vs Found) */}
        <div className="badge-overlay">
          {status === 'claimed' ? (
            <span className="badge badge-resolved">
              <CheckCircle size={12} />
              <span>Resolved</span>
            </span>
          ) : type === 'lost' ? (
            <span className="badge badge-lost">Lost</span>
          ) : (
            <span className="badge badge-found">Found</span>
          )}
        </div>

        {/* Reward tag if lost & reward exists */}
        {type === 'lost' && reward && reward !== 'None' && status !== 'claimed' && (
          <div className="reward-tag-overlay">
            <span className="reward-pill">Reward: {reward}</span>
          </div>
        )}
      </div>

      {/* Card Details */}
      <div className="card-body">
        <div className="card-meta">
          <span className="card-category-tag" style={{ '--tag-color': getCategoryColor(category) }}>
            <Tag size={12} />
            {category}
          </span>
        </div>

        <h3 className="card-title" title={title}>{title}</h3>
        
        <p className="card-description">{description}</p>
        
        <div className="card-info-list">
          <div className="info-item">
            <MapPin size={14} className="info-icon" />
            <span className="info-text">{location}</span>
          </div>
          <div className="info-item">
            <Calendar size={14} className="info-icon" />
            <span className="info-text">{formatDate(date)}</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="card-footer">
          <Link to={`/items/${id}`} className="btn btn-outline card-action-btn">
            <span>View Details</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .item-card {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .card-media-wrapper {
          position: relative;
          height: 160px;
          width: 100%;
          overflow: hidden;
          background: var(--color-bg-base);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .category-icon-display {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: var(--color-bg-surface);
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .item-card:hover .category-icon-display {
          transform: scale(1.08);
          box-shadow: var(--shadow-md);
        }

        .badge-overlay {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
        }

        .reward-tag-overlay {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 2;
        }

        .reward-pill {
          background: linear-gradient(135deg, var(--color-warning), var(--color-secondary));
          color: white;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-size: 0.7rem;
          font-weight: 700;
          box-shadow: var(--shadow-sm);
        }

        .card-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .card-meta {
          margin-bottom: 10px;
        }

        .card-category-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--tag-color);
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 8px;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* Adjust tag styling for light mode */
        [data-theme='light'] .card-category-tag {
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .card-title {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: var(--color-text-main);
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-description {
          font-size: 0.88rem;
          color: var(--color-text-muted);
          margin-bottom: 16px;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex-grow: 1;
        }

        .card-info-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
          border-top: 1px solid var(--color-border);
          padding-top: 14px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--color-text-light);
        }

        .info-icon {
          flex-shrink: 0;
          color: var(--color-primary);
        }

        .info-text {
          font-size: 0.82rem;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .card-footer {
          margin-top: auto;
        }

        .card-action-btn {
          width: 100%;
          border-width: 1px;
          font-size: 0.88rem;
          padding: 8px;
        }

        /* Style for resolved claimed items */
        .item-claimed {
          opacity: 0.75;
          border-color: var(--color-border);
        }
        
        .item-claimed:hover {
          transform: none;
          box-shadow: var(--shadow-sm);
        }

        .item-claimed .category-icon-display {
          filter: grayscale(100%);
          opacity: 0.6;
        }
      ` }} />
    </div>
  )
}
