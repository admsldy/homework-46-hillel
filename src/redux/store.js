import { configureStore } from '@reduxjs/toolkit';
import settingsReducer from './slices/exampleSlice';
import dataReducer from './slices/dataSlice';

const store = configureStore({
  reducer: {
    settings: settingsReducer,
    data: dataReducer,
  },
});

export default store;
