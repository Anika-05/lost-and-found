import React, { useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { 
  selectFilteredItems,
  setSearchFilter,
  setCategoryFilter,
  setLocationFilter,
  setDateFilter,
  setStatusFilter,
  resetFilters
} from '../store/itemsSlice'
import ItemCard from '../components/ItemCard'
import { Search, Filter, X, Grid, SlidersHorizontal, MapPin, Tag, Calendar, HelpCircle } from 'lucide-react'

export default function FoundItems() {
  const dispatch = useDispatch()
  const locationObj = useLocation()
  
  // Extract filters and items from Redux state
  const filters = useSelector((state) => state.items.filters)
  const filteredItems = useSelector((state) => selectFilteredItems(state, 'found'))

  // Listen to URL search parameter '?q=xyz' for quick redirection searches
  useEffect(() => {
    const params = new URLSearchParams(locationObj.search)
    const query = params.get('q')
    if (query) {
      dispatch(setSearchFilter(query))
    }
  }, [locationObj.search, dispatch])

  // Cleanup filters on page unmount
  useEffect(() => {
    return () => {
      dispatch(resetFilters())
    }
  }, [dispatch])

  const handleReset = () => {
    dispatch(resetFilters())
  }

  const categories = ["Electronics", "Keys", "Pets", "Documents", "Clothing", "Jewelry", "Other"]

  return (
    <div className="directory-container">
      {/* Title Header */}
      <div className="directory-header">
        <div>
          <h1 className="directory-title">Found Items Directory</h1>
          <p className="directory-subtitle">Help reconnect recovered belongings with their original owners</p>
        </div>
        <div className="directory-count-badge">
          <span>{filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} matching</span>
        </div>
      </div>

      {/* Filter Controls Panel */}
      <section className="filter-panel glass-panel">
        <div className="filter-row main-filters">
          <div className="filter-input-group search-group">
            <Search className="input-icon" size={16} />
            <input 
              type="text" 
              placeholder="Search title, description..." 
              value={filters.search}
              onChange={(e) => dispatch(setSearchFilter(e.target.value))}
              className="form-input filter-search"
            />
          </div>

          <div className="filter-input-group select-group">
            <Tag className="input-icon" size={16} />
            <select
              value={filters.category}
              onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
              className="form-input form-select"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="filter-row secondary-filters">
          <div className="filter-input-group icon-input">
            <MapPin className="input-icon" size={16} />
            <input 
              type="text" 
              placeholder="Filter by location..." 
              value={filters.location}
              onChange={(e) => dispatch(setLocationFilter(e.target.value))}
              className="form-input"
            />
          </div>

          <div className="filter-input-group icon-input">
            <Calendar className="input-icon" size={16} />
            <input 
              type="date" 
              value={filters.date}
              onChange={(e) => dispatch(setDateFilter(e.target.value))}
              className="form-input"
            />
          </div>

          <div className="filter-input-group select-group">
            <SlidersHorizontal className="input-icon" size={16} />
            <select
              value={filters.status}
              onChange={(e) => dispatch(setStatusFilter(e.target.value))}
              className="form-input form-select"
            >
              <option value="all">All Statuses</option>
              <option value="open">Active / Open</option>
              <option value="claimed">Resolved / Claimed</option>
            </select>
          </div>

          <button onClick={handleReset} className="btn btn-secondary btn-reset-filters" title="Reset all filters">
            <X size={16} />
            <span>Reset</span>
          </button>
        </div>
      </section>

      {/* Grid List rendering */}
      {filteredItems.length > 0 ? (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state-panel glass-panel">
          <div className="empty-state-icon">🔍</div>
          <h2>No matching found items discovered</h2>
          <p>Try refining your search text or removing filters to expand your search results.</p>
          <div className="empty-state-actions">
            <button onClick={handleReset} className="btn btn-secondary">Clear Filters</button>
            <Link to="/post?type=found" className="btn btn-primary">Report a Found Item</Link>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .directory-container {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .directory-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
        }

        .directory-title {
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .directory-subtitle {
          font-size: 1rem;
          color: var(--color-text-muted);
        }

        .directory-count-badge {
          background: var(--color-bg-surface);
          border: 1px solid var(--color-border);
          padding: 8px 16px;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--color-primary);
        }

        /* Filter Panel Grid styling */
        .filter-panel {
          padding: 20px;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .filter-row {
          display: grid;
          gap: 16px;
          width: 100%;
        }

        .filter-row.main-filters {
          grid-template-columns: 2fr 1fr;
        }

        .filter-row.secondary-filters {
          grid-template-columns: 1fr 1fr 1fr auto;
        }

        .filter-input-group {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: var(--color-text-light);
          pointer-events: none;
        }

        .filter-input-group .form-input {
          padding-left: 40px;
        }

        .btn-reset-filters {
          padding: 10px 16px;
        }

        /* Empty state styling */
        .empty-state-panel {
          text-align: center;
          padding: 64px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          border-radius: var(--radius-lg);
        }

        .empty-state-icon {
          font-size: 3.5rem;
          line-height: 1;
        }

        .empty-state-panel h2 {
          font-size: 1.6rem;
          font-weight: 700;
        }

        .empty-state-panel p {
          color: var(--color-text-muted);
          max-width: 480px;
        }

        .empty-state-actions {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }

        @media (max-width: 992px) {
          .filter-row.secondary-filters {
            grid-template-columns: 1fr 1fr;
          }
          
          .btn-reset-filters {
            grid-column: span 2;
            width: 100%;
          }
        }

        @media (max-width: 768px) {
          .directory-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .directory-count-badge {
            width: 100%;
            text-align: center;
          }

          .filter-row.main-filters {
            grid-template-columns: 1fr;
          }

          .filter-row.secondary-filters {
            grid-template-columns: 1fr;
          }

          .btn-reset-filters {
            grid-column: auto;
          }
          
          .empty-state-actions {
            flex-direction: column;
            width: 100%;
          }
          
          .empty-state-actions .btn {
            width: 100%;
          }
        }
      ` }} />
    </div>
  )
}
