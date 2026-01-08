import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import Toastify from 'toastify-js';

const API_URL = 'http://localhost:3000';

export const fetchFavoritesFromServer = createAsyncThunk(
  'favorites/fetchFavorites',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/favorites`, {
        headers: { token: localStorage.getItem('token') }
      });
      return response.data;
    } catch (err) {
      if (err.response) {
        Toastify({
          text: err.response.data.err || 'Failed to fetch favorites',
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      }
      return rejectWithValue(err.response.data);
    }
  }
);

export const addFavoriteToServer = createAsyncThunk(
  'favorites/addFavorite',
  async (favoriteData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/favorites`, favoriteData, {
        headers: { token: localStorage.getItem('token') }
      });
      Toastify({
        text: "Added to favorites!",
        backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
      }).showToast();
      return response.data;
    } catch (err) {
      if (err.response) {
        Toastify({
          text: err.response.data.err || 'Failed to add favorite',
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      }
      return rejectWithValue(err.response.data);
    }
  }
);

export const removeFavoriteFromServer = createAsyncThunk(
  'favorites/removeFavorite',
  async (mal_id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/favorites`, {
        headers: { 
          token: localStorage.getItem('token'),
          mal_id: mal_id
        }
      });
      Toastify({
        text: "Removed from favorites",
        backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
      }).showToast();
      return mal_id;
    } catch (err) {
       if (err.response) {
        Toastify({
          text: err.response.data.err || 'Failed to remove favorite',
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      }
      return rejectWithValue(err.response.data);
    }
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavoritesFromServer.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFavoritesFromServer.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFavoritesFromServer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addFavoriteToServer.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(removeFavoriteFromServer.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.mal_id !== action.payload);
      });
  },
});

export default favoritesSlice.reducer;
