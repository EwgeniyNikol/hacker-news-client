import React, { useEffect, useCallback, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchStory, fetchComments, clearStory, clearError } from '../store/slices/storySlice';
import CommentItem from '../components/CommentItem';
import { Box, Typography, Button, Chip, CircularProgress, Alert, Paper } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RefreshIcon from '@mui/icons-material/Refresh';

const StoryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentStory, comments, loading, error } = useAppSelector((state) => state.story);
  const commentsArray = Object.values(comments);
  const [lastUpdateTime, setLastUpdateTime] = useState<string>('');

  const loadStory = useCallback(() => {
    if (id) {
      dispatch(clearError());
      dispatch(fetchStory(parseInt(id)));
      setLastUpdateTime(new Date().toLocaleTimeString());
    }
  }, [dispatch, id]);

  const loadComments = useCallback(() => {
    if (currentStory?.kids) {
      dispatch(fetchComments(currentStory.kids));
      setLastUpdateTime(new Date().toLocaleTimeString());
    }
  }, [dispatch, currentStory]);

  useEffect(() => {
    loadStory();
    return () => {
      dispatch(clearStory());
    };
  }, [loadStory, dispatch]);

  useEffect(() => {
    if (currentStory && !currentStory.kids) {
      loadComments();
    }
  }, [currentStory, loadComments]);

  useEffect(() => {
    if (!currentStory?.kids) return;
    const intervalId = setInterval(() => {
      loadComments();
    }, 60000);
    return () => clearInterval(intervalId);
  }, [currentStory?.kids, loadComments]);

  const rootComments = currentStory?.kids
    ? commentsArray.filter((comment) => currentStory.kids?.includes(comment.id))
    : [];

  if (loading && !currentStory) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
        <Typography variant="h6" ml={2}>Загружаем новость...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error" action={
          <Button color="inherit" size="small" onClick={loadStory}>
            Повторить
          </Button>
        }>
          {error}
        </Alert>
        <Box mt={2}>
          <Button component={Link} to="/" startIcon={<ArrowBackIcon />}>
            На главную
          </Button>
        </Box>
      </Box>
    );
  }

  if (!currentStory) {
    return (
      <Box p={3}>
        <Alert severity="info">Новость не найдена</Alert>
        <Box mt={2}>
          <Button component={Link} to="/" startIcon={<ArrowBackIcon />}>
            На главную
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Button component={Link} to="/" startIcon={<ArrowBackIcon />} sx={{ mb: 3 }}>
        На главную
      </Button>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          {currentStory.title}
        </Typography>
        
        <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={2}>
          <Typography variant="body2" color="text.secondary">
            от <strong>{currentStory.by}</strong>
          </Typography>
          <Typography variant="body2" color="text.secondary">
            • {new Date(currentStory.time * 1000).toLocaleDateString()}
          </Typography>
        </Box>

        <Box display="flex" gap={1} flexWrap="wrap" mb={3}>
          <Chip label={`${currentStory.score} очков`} size="small" />
          <Chip label={`${currentStory.descendants || 0} комментариев`} size="small" />
          <Button
            startIcon={<RefreshIcon />}
            size="small"
            onClick={() => {
              loadStory();
              loadComments();
            }}
          >
            Обновить всё
          </Button>
          <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
            Автообновление: 60 сек
          </Typography>
        </Box>

        {lastUpdateTime && (
          <Typography variant="caption" color="text.secondary">
            Обновлено: {lastUpdateTime}
          </Typography>
        )}
      </Paper>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" gutterBottom>
          Комментарии ({currentStory.descendants || 0})
        </Typography>
        <Button
          startIcon={<RefreshIcon />}
          size="small"
          onClick={loadComments}
          disabled={loading}
        >
          Обновить комментарии
        </Button>
      </Box>

      {loading && rootComments.length === 0 ? (
        <Box display="flex" justifyContent="center" p={3}>
          <CircularProgress />
          <Typography variant="body1" ml={2}>Загружаем комментарии...</Typography>
        </Box>
      ) : rootComments.length === 0 ? (
        <Typography color="text.secondary">Нет комментариев</Typography>
      ) : (
        <Box>
          {rootComments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default StoryPage;
