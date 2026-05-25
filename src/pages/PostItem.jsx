import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addNewItem } from '../store/itemsSlice'
import { showToast } from '../store/uiSlice'
import { AlertCircle, Tag, MapPin, Calendar, Mail, DollarSign, FileText, CheckCircle } from 'lucide-react'

export default function PostItem() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const locationObj = useLocation()
  
  const user = useSelector((state) => state.auth.user)
  const loading = useSelector((state) => state.items.loading)

  // Extract type from URL params (e.g. ?type=lost)
  const getInitialType = () => {
    const params = new URLSearchParams(locationObj.search)
    const type = params.get('type')
    return type === 'lost' || type === 'found' ? type : 'lost'
  }

  // Redirect to Auth if not logged in
  useEffect(() => {
    if (!user) {
      dispatch(showToast({ message: 'Please sign in to report a listing.', type: 'info' }))
      navigate(`/auth?redirect=/post${locationObj.search}`)
    }
  }, [user, navigate, dispatch, locationObj.search])

  // Form State
  const [type, setType] = useState(getInitialType())
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Electronics')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [reward, setReward] = useState('None')
  const [description, setDescription] = useState('')
  
  // Update type state if URL changes
  useEffect(() => {
    const params = new URLSearchParams(locationObj.search)
    const urlType = params.get('type')
    if (urlType === 'lost' || urlType === 'found') {
      setType(urlType)
    }
  }, [locationObj.search])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !location.trim() || !description.trim()) {
      dispatch(showToast({ message: 'Please fill in all required fields.', type: 'error' }))
      return
    }

    const payload = {
      title,
      type,
      category,
      date,
      location,
      description,
      reward: type === 'lost' ? reward : 'None',
      contactEmail: user.email,
      reporterName: user.name
    }

    const resultAction = await dispatch(addNewItem(payload))
    if (addNewItem.fulfilled.match(resultAction)) {
      navigate(type === 'lost' ? '/lost' : '/found')
    }
  }

  if (!user) return null // Handled by redirect in useEffect

  const categories = ["Electronics", "Keys", "Pets", "Documents", "Clothing", "Jewelry", "Other"]

  return (
    <div className="post-item-container">
      <div className="form-wrapper glass-panel">
        <h1 className="form-title">Report a Listing</h1>
        <p className="form-subtitle">Fill in the details below to publish your listing to the community</p>

        {/* Sliding Type Tabs */}
        <div className="type-toggle-container">
          <button 
            type="button"
            onClick={() => setType('lost')}
            className={`toggle-tab ${type === 'lost' ? 'active lost' : ''}`}
          >
            <AlertCircle size={16} />
            <span>Lost Item</span>
          </button>
          <button 
            type="button"
            onClick={() => setType('found')}
            className={`toggle-tab ${type === 'found' ? 'active found' : ''}`}
          >
            <CheckCircle size={16} />
            <span>Found Item</span>
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="post-form">
          
          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="item-title">Item Name/Title *</label>
            <div className="input-with-icon">
              <FileText className="field-icon" size={18} />
              <input 
                id="item-title"
                type="text" 
                placeholder="e.g. Gold Rimmed Glasses, Black Lab puppy..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-row">
            {/* Category */}
            <div className="form-group">
              <label className="form-label" htmlFor="item-category">Category *</label>
              <div className="input-with-icon">
                <Tag className="field-icon" size={18} />
                <select
                  id="item-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="form-input form-select"
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="item-date">Date {type === 'lost' ? 'Lost' : 'Found'} *</label>
              <div className="input-with-icon">
                <Calendar className="field-icon" size={18} />
                <input 
                  id="item-date"
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-row">
            {/* Location */}
            <div className="form-group">
              <label className="form-label" htmlFor="item-location">Location *</label>
              <div className="input-with-icon">
                <MapPin className="field-icon" size={18} />
                <input 
                  id="item-location"
                  type="text" 
                  placeholder="e.g. Broadway Cafeteria, Terminal 3 Gate 4..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            {/* Reward (Conditional for Lost Type) */}
            {type === 'lost' ? (
              <div className="form-group">
                <label className="form-label" htmlFor="item-reward">Reward</label>
                <div className="input-with-icon">
                  <DollarSign className="field-icon" size={18} />
                  <input 
                    id="item-reward"
                    type="text" 
                    placeholder="e.g. $50, None"
                    value={reward}
                    onChange={(e) => setReward(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>
            ) : (
              <div className="form-group">
                <label className="form-label" htmlFor="item-contact">Contact Email</label>
                <div className="input-with-icon">
                  <Mail className="field-icon" size={18} />
                  <input 
                    id="item-contact"
                    type="email" 
                    value={user.email}
                    className="form-input btn-disabled"
                    disabled
                  />
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="item-desc">Detailed Description *</label>
            <textarea 
              id="item-desc"
              rows="4"
              placeholder="Provide a detailed description including color, brand, unique marks, stickers, packaging etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input"
              style={{ resize: 'vertical' }}
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className={`btn btn-primary form-submit-btn ${loading ? 'btn-disabled' : ''}`}
          >
            {loading ? (
              <div className="loading-spinner"></div>
            ) : (
              <span>Submit Report</span>
            )}
          </button>
        </form>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .post-item-container {
          max-width: 720px;
          margin: 0 auto;
        }

        .form-wrapper {
          padding: 40px;
          border-radius: var(--radius-lg);
        }

        .form-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          text-align: center;
          margin-bottom: 8px;
        }

        .form-subtitle {
          font-size: 0.95rem;
          color: var(--color-text-muted);
          text-align: center;
          margin-bottom: 32px;
        }

        /* Type Toggler */
        .type-toggle-container {
          display: flex;
          background: var(--color-bg-surface-elevated);
          padding: 4px;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
          margin-bottom: 32px;
          gap: 4px;
        }

        .toggle-tab {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px;
          font-weight: 700;
          font-size: 0.95rem;
          font-family: var(--font-heading);
          border-radius: var(--radius-sm);
          color: var(--color-text-muted);
          transition: all var(--transition-fast);
        }

        .toggle-tab:hover {
          color: var(--color-text-main);
        }

        .toggle-tab.active.lost {
          background: var(--color-danger);
          color: white;
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
        }

        .toggle-tab.active.found {
          background: var(--color-success);
          color: white;
          box-shadow: 0 4px 12px rgba(34, 197, 94, 0.2);
        }

        /* Post Form layout */
        .post-form {
          display: flex;
          flex-direction: column;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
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

        .form-submit-btn {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
          margin-top: 10px;
          height: 52px;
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

        @media (max-width: 600px) {
          .form-wrapper {
            padding: 24px;
          }
          
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      ` }} />
    </div>
  )
}
