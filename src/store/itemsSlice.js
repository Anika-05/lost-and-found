import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { initialItems } from '../mockData'
import { showToast } from './uiSlice'

// Load items from localStorage or initialize with mock data
const getInitialItems = () => {
  const stored = localStorage.getItem('refind-items')
  if (stored) {
    return JSON.parse(stored)
  }
  localStorage.setItem('refind-items', JSON.stringify(initialItems))
  return initialItems
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Thunk to add a new item
export const addNewItem = createAsyncThunk(
  'items/addNewItem',
  async (newItemData, { dispatch, rejectWithValue, getState }) => {
    try {
      await delay(1000) // Simulate network delay
      const newItem = {
        id: `item-${Date.now()}`,
        status: 'open',
        ...newItemData
      }
      
      const currentItems = getState().items.items
      const updatedItems = [newItem, ...currentItems]
      localStorage.setItem('refind-items', JSON.stringify(updatedItems))
      
      dispatch(showToast({ 
        message: `Successfully reported ${newItem.type === 'lost' ? 'lost' : 'found'} item!`, 
        type: 'success' 
      }))
      
      return newItem
    } catch (err) {
      dispatch(showToast({ message: 'Failed to submit report.', type: 'error' }))
      return rejectWithValue(err.message)
    }
  }
)

// Thunk to claim/resolve an item
export const claimItem = createAsyncThunk(
  'items/claimItem',
  async (itemId, { dispatch, rejectWithValue, getState }) => {
    try {
      await delay(800) // Simulate network delay
      const currentItems = getState().items.items
      const updatedItems = currentItems.map(item => 
        item.id === itemId ? { ...item, status: 'claimed' } : item
      )
      localStorage.setItem('refind-items', JSON.stringify(updatedItems))
      
      dispatch(showToast({ 
        message: 'Item has been successfully resolved/claimed!', 
        type: 'success' 
      }))
      
      return itemId
    } catch (err) {
      dispatch(showToast({ message: 'Failed to update item status.', type: 'error' }))
      return rejectWithValue(err.message)
    }
  }
)

const initialState = {
  items: getInitialItems(),
  filters: {
    search: '',
    category: '',
    location: '',
    date: '',
    status: 'all', // 'all', 'open', 'claimed'
  },
  loading: false,
  error: null
}

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    setSearchFilter(state, action) {
      state.filters.search = action.payload
    },
    setCategoryFilter(state, action) {
      state.filters.category = action.payload
    },
    setLocationFilter(state, action) {
      state.filters.location = action.payload
    },
    setDateFilter(state, action) {
      state.filters.date = action.payload
    },
    setStatusFilter(state, action) {
      state.filters.status = action.payload
    },
    resetFilters(state) {
      state.filters = {
        search: '',
        category: '',
        location: '',
        date: '',
        status: 'all'
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Add Item
      .addCase(addNewItem.pending, (state) => {
        state.loading = true
      })
      .addCase(addNewItem.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(addNewItem.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Claim Item
      .addCase(claimItem.pending, (state) => {
        state.loading = true
      })
      .addCase(claimItem.fulfilled, (state, action) => {
        state.loading = false
        const index = state.items.findIndex(item => item.id === action.payload)
        if (index !== -1) {
          state.items[index].status = 'claimed'
        }
      })
      .addCase(claimItem.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

export const {
  setSearchFilter,
  setCategoryFilter,
  setLocationFilter,
  setDateFilter,
  setStatusFilter,
  resetFilters
} = itemsSlice.actions

// Selector to get filtered items
export const selectFilteredItems = (state, type) => {
  const { items, filters } = state.items
  return items.filter((item) => {
    // Filter by type (lost / found)
    if (type && item.type !== type) return false

    // Filter by Search Query (title or description)
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      const matchesTitle = item.title.toLowerCase().includes(searchLower)
      const matchesDesc = item.description.toLowerCase().includes(searchLower)
      if (!matchesTitle && !matchesDesc) return false
    }

    // Filter by Category
    if (filters.category && item.category !== filters.category) return false

    // Filter by Location
    if (filters.location && !item.location.toLowerCase().includes(filters.location.toLowerCase())) return false

    // Filter by Date
    if (filters.date && item.date !== filters.date) return false

    // Filter by Status
    if (filters.status !== 'all' && item.status !== filters.status) return false

    return true
  })
}

export default itemsSlice.reducer
