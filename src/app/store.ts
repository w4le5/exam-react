import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist';
import { storage } from './storage';
import { api } from '../api/api';
import favorites from '../features/favorites/favoritesSlice';
import auth from '../features/auth/authSlice';
import created from '../features/created/createdSlice';

const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  favorites,
  auth,
  created,
});

const persistedReducer = persistReducer(
  {
    key: 'root',
    storage,
    // кэш RTK Query не сохраняем
    whitelist: ['favorites', 'auth', 'created'],
  },
  rootReducer,
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefault) =>
    getDefault({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
