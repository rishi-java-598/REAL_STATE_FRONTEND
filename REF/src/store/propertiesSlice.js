import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockAPI } from './mockAPI';

export const fetchProperties = createAsyncThunk('properties/fetchProperties', async () => {
  return await mockAPI.fetchProperties();
});

export const fetchPropertyById = createAsyncThunk('properties/fetchPropertyById', async (propertyId) => {
  return await mockAPI.fetchPropertyById(propertyId);
});

const propertiesSlice = createSlice({
  name: 'properties',
  initialState: {
    items: [],
    filteredItems: [],
    currentProperty: null,
    loading: false,
    error: null,
    filters: { minPrice: 100000, maxPrice: 10000000, type: '', city: '' }
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filteredItems = state.items.filter(property => {
        const priceMatch = property.price >= state.filters.minPrice && property.price <= state.filters.maxPrice;
        const typeMatch = !state.filters.type || property.type === state.filters.type;
        const cityMatch = !state.filters.city || property.city === state.filters.city;
        return priceMatch && typeMatch && cityMatch;
      });
    },
    clearFilters: (state) => {
      state.filters = { minPrice: 100000, maxPrice: 10000000, type: '', city: '' };
      state.filteredItems = state.items;
    },
    clearCurrentProperty: (state) => { state.currentProperty = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProperties.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProperties.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(fetchPropertyById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchPropertyById.fulfilled, (state, action) => { state.loading = false; state.currentProperty = action.payload; })
      .addCase(fetchPropertyById.rejected, (state, action) => { state.loading = false; state.error = action.error.message; });
  }
});

export const { setFilters, clearFilters, clearCurrentProperty } = propertiesSlice.actions;
export default propertiesSlice.reducer;
