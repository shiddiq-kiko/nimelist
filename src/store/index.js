import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../features/favorites/favoritesSlice';
import authReducer from '../features/auth/authSlice';

const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    auth: authReducer,
  },
});

export default store;
