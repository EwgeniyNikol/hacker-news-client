import { configureStore } from '@reduxjs/toolkit';
import newsReducer from './slices/newsSlice';
import storyReducer from './slices/storySlice';

export const store = configureStore({
  reducer: {
    news: newsReducer,
    story: storyReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
