import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cachedApi, Story, Comment } from '../../services/cachedApi';

interface StoryState {
  currentStory: Story | null;
  comments: Record<number, Comment>;
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
}

const initialState: StoryState = {
  currentStory: null,
  comments: {},
  loading: false,
  error: null,
  lastUpdated: null,
};

export const fetchStory = createAsyncThunk(
  'story/fetchStory',
  async (id: number, { rejectWithValue }) => {
    try {
      const story = await cachedApi.getStory(id);
      return story;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);
export const fetchComments = createAsyncThunk(
  'story/fetchComments',
  async (ids: number[], { rejectWithValue }) => {
    try {
      const comments = await cachedApi.getComments(ids);
      return comments;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const storySlice = createSlice({
  name: 'story',
  initialState,
  reducers: {
    clearStory: (state) => {
      state.currentStory = null;
      state.comments = {};
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStory.fulfilled, (state, action) => {
        state.loading = false;
        state.currentStory = action.payload;
      })
      .addCase(fetchStory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loading = false;
        action.payload
          .filter((comment): comment is Comment => comment !== null)
          .forEach(comment => {
            state.comments[comment.id] = comment;
          });
        state.lastUpdated = Date.now();
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearStory, clearError } = storySlice.actions;
export default storySlice.reducer;
