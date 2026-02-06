import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cachedApi } from '../../services/cachedApi';
import type { Story } from '../../services/types';

interface NewsState {
  stories: Story[];
  loading: boolean;
  error: string | null;
}

const initialState: NewsState = {
  stories: [],
  loading: false,
  error: null,
};

export const fetchTopStories = createAsyncThunk(
  'news/fetchTopStories',
  async (_, { rejectWithValue }) => {
    try {
      console.log('=== НАЧАЛО ЗАГРУЗКИ ===');
      const storyIds = await cachedApi.getNewStoryIds();
      console.log('1. Получено ID:', storyIds.length);
      
      if (storyIds.length === 0) {
        throw new Error('Не удалось загрузить ID новостей');
      }

      const idsToLoad = storyIds.slice(0, 200);
      console.log('2. Загружаю', idsToLoad.length, 'историй');
      
      const stories = await cachedApi.getStories(idsToLoad);
      console.log('3. Загружено:', stories.length, 'объектов');
      console.log('4. Null:', stories.filter(s => s === null).length);
      
      const validStories = stories.filter((story): story is Story =>
        story !== null && story.type === 'story'
      );
      
      console.log('5. Валидных (story type):', validStories.length);
      
      const result = validStories.slice(0, 100);
      console.log('6. Финально (первые 100):', result.length);
      console.log('=== КОНЕЦ ЗАГРУЗКИ ===');
      
      return result;
    } catch (error: any) {
      console.error('fetchTopStories error:', error);
      return rejectWithValue(error.message || 'Ошибка загрузки новостей');
    }
  }
);

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    clearStories: (state) => {
      state.stories = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTopStories.fulfilled, (state, action) => {
        state.loading = false;
        state.stories = action.payload;
      })
      .addCase(fetchTopStories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearStories } = newsSlice.actions;
export default newsSlice.reducer;
