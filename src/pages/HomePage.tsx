import React, { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchTopStories, clearStories } from '../store/slices/newsSlice';
import NewsItem from '../components/NewsItem';
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Skeleton,
  Paper
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import NewReleasesIcon from '@mui/icons-material/NewReleases';

const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { stories, loading, error } = useAppSelector((state) => state.news);

  const loadStories = useCallback(() => {
    console.log('Автообновление: загружаем новости');
    dispatch(fetchTopStories());
  }, [dispatch]);

  // Загрузка при монтировании
  useEffect(() => {
    loadStories();
    return () => {
      dispatch(clearStories());
    };
  }, [loadStories, dispatch]);

  // Автообновление раз в минуту
  useEffect(() => {
    const intervalId = setInterval(() => {
      loadStories();
    }, 60000); // 60 секунд = 1 минута

    // Очистка интервала при размонтировании
    return () => clearInterval(intervalId);
  }, [loadStories]);

  const Skeletons = () => (
    <Box>
      {[...Array(10)].map((_, index) => (
        <Paper key={index} sx={{ mb: 2, p: 2, borderRadius: 2 }} elevation={1}>
          <Skeleton variant="text" width="85%" height={28} />
          <Box sx={{ display: 'flex', gap: 2, mt: 1.5 }}>
            <Skeleton variant="circular" width={24} height={24} />
            <Skeleton variant="text" width={120} />
            <Skeleton variant="text" width={90} />
            <Skeleton variant="text" width={80} />
          </Box>
        </Paper>
      ))}
    </Box>
  );

  return (
    <Box>
      <Paper 
        elevation={0} 
        sx={{ 
          p: 3, 
          mb: 3, 
          background: 'linear-gradient(135deg, #ff6600 0%, #ff8533 100%)',
          color: 'white',
          borderRadius: 2
        }}
      >
        <Box display="flex" alignItems="center" gap={2} mb={1}>
          <NewReleasesIcon fontSize="large" />
          <Typography variant="h4" component="h1">
            Свежие новости
          </Typography>
        </Box>
        <Typography variant="body1">
          Самые популярные и интересные истории из мира технологий, программирования и стартапов
        </Typography>
        <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.8 }}>
          Автообновление каждые 60 секунд
        </Typography>
      </Paper>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h6" color="text.secondary">
            {stories.length > 0 ? `Показано новостей: ${stories.length}` : 'Загрузка новостей...'}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Последнее обновление: {new Date().toLocaleTimeString()}
          </Typography>
        </Box>
        <Button
          startIcon={<RefreshIcon />}
          onClick={loadStories}
          disabled={loading}
          variant="contained"
          color="primary"
          size="medium"
        >
          {loading ? 'Обновляем...' : 'Обновить сейчас'}
        </Button>
      </Box>

      {error && (
        <Alert 
          severity="error" 
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={loadStories}>
              Повторить
            </Button>
          }
        >
          <Typography fontWeight="bold">Ошибка загрузки</Typography>
          {error}
        </Alert>
      )}

      {loading && stories.length === 0 ? (
        <Skeletons />
      ) : stories.length === 0 && !error ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Новостей пока нет
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Попробуйте обновить страницу или проверьте подключение к интернету
          </Typography>
        </Paper>
      ) : (
        <Box>
          {stories.map((story, index) => (
            <NewsItem key={story.id} story={story} index={index} />
          ))}
        </Box>
      )}

      {loading && stories.length > 0 && (
        <Box display="flex" justifyContent="center" alignItems="center" p={3}>
          <CircularProgress size={24} />
          <Typography variant="body2" sx={{ ml: 2 }}>
            Загружаем дополнительные новости...
          </Typography>
        </Box>
      )}

      {stories.length > 0 && !loading && (
        <Paper sx={{ p: 2, mt: 3, textAlign: 'center' }} elevation={0}>
          <Typography variant="body2" color="text.secondary">
            Следующее автообновление через 60 секунд
          </Typography>
          <Button 
            onClick={loadStories} 
            sx={{ mt: 1 }}
            startIcon={<RefreshIcon />}
          >
            Обновить сейчас
          </Button>
        </Paper>
      )}
    </Box>
  );
};

export default HomePage;
