import axios from 'axios';
import type { Story, Comment } from './types';

export type { Story, Comment };

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

export const hackerNewsApi = {
  getNewStoryIds: async (): Promise<number[]> => {
    try {
      console.log('API: Запрашиваю /newstories.json');
      const response = await api.get('/newstories.json');
      const ids = response.data;
      console.log('API: Получено ID:', ids?.length || 0, 'Первые 3:', Array.isArray(ids) ? ids.slice(0, 3) : []);
      return Array.isArray(ids) ? ids.slice(0, 200) : [];
    } catch (error) {
      console.error('API: Ошибка загрузки ID:', error);
      return [];
    }
  },

  getStory: async (id: number): Promise<Story | null> => {
    try {
      const response = await api.get(`/item/${id}.json`);
      return response.data;
    } catch (error) {
      console.error(`API: Ошибка истории ${id}:`, error);
      return null;
    }
  },

  getComment: async (id: number): Promise<Comment | null> => {
    try {
      const response = await api.get(`/item/${id}.json`);
      return response.data;
    } catch (error) {
      console.error(`API: Ошибка комментария ${id}:`, error);
      return null;
    }
  },
};
