import { hackerNewsApi } from './hackerNewsApi';
import type { Story, Comment } from './types';

const cache = new Map();
const CACHE_TIME = 5 * 60 * 1000;

export const cachedApi = {
  getNewStoryIds: hackerNewsApi.getNewStoryIds,

  getStory: async (id: number): Promise<Story | null> => {
    const key = `story-${id}`;
    const cached = cache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_TIME) {
      return cached.data;
    }
    const data = await hackerNewsApi.getStory(id);
    cache.set(key, { data, timestamp: Date.now() });
    return data;
  },

  getComment: async (id: number): Promise<Comment | null> => {
    const key = `comment-${id}`;
    const cached = cache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_TIME) {
      return cached.data;
    }
    const data = await hackerNewsApi.getComment(id);
    cache.set(key, { data, timestamp: Date.now() });
    return data;
  },

  getStories: async (ids: number[]): Promise<(Story | null)[]> => {
    const promises = ids.map(id => cachedApi.getStory(id));
    return Promise.all(promises);
  },

  getComments: async (ids: number[]): Promise<(Comment | null)[]> => {
    const promises = ids.map(id => cachedApi.getComment(id));
    return Promise.all(promises);
  },

  clearCache: () => cache.clear()
};

export { type Story, type Comment };
