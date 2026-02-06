import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Story } from '../services/hackerNewsApi';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Link,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import CommentIcon from '@mui/icons-material/Comment';

interface NewsItemProps {
  story: Story;
  index: number;
}

const NewsItem: React.FC<NewsItemProps> = ({ story, index }) => {
  const timeAgo = () => {
    const seconds = Math.floor((Date.now() / 1000) - story.time);
    if (seconds < 60) return 'только что';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} мин. назад`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} ч. назад`;
    return `${Math.floor(seconds / 86400)} дн. назад`;
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" alignItems="flex-start" gap={2}>
          <Box minWidth={40} textAlign="center">
            <Typography variant="h6" color="primary">
              {index + 1}
            </Typography>
          </Box>
          <Box flex={1}>
            <Typography variant="h6" gutterBottom>
              <Link
                component={RouterLink}
                to={`/story/${story.id}`}
                color="inherit"
                underline="hover"
              >
                {story.title}
              </Link>
            </Typography>
            <Box display="flex" alignItems="center" gap={2} mt={1}>
              <Typography variant="body2" color="text.secondary">
                {story.by}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {timeAgo()}
              </Typography>
              <Chip label={`${story.score} очков`} size="small" />
              <Chip label={`${story.descendants || 0} коммент.`} size="small" />
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NewsItem;
