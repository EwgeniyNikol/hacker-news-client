import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { Box, Typography, Button, CircularProgress, Paper } from '@mui/material';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import { formatDistanceToNow } from 'date-fns';
import { fetchComments } from '../store/slices/storySlice';
import { AppDispatch } from '../store';
import { Comment } from '../services/hackerNewsApi';

interface CommentItemProps {
  comment: Comment;
  level?: number;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, level = 0 }) => {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [childComments, setChildComments] = useState<Comment[]>([]);
  const dispatch = useDispatch<AppDispatch>();

  const hasChildren = comment.kids && comment.kids.length > 0;
  const timeAgo = formatDistanceToNow(new Date(comment.time * 1000), { addSuffix: true });

  const loadChildComments = useCallback(async () => {
    if (!comment.kids || comment.kids.length === 0) return;
    
    setLoading(true);
    try {
      const result = await dispatch(fetchComments(comment.kids)).unwrap();
      setChildComments(result.filter((c): c is Comment => c !== null).filter(c => c !== null));
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setLoading(false);
    }
  }, [comment.kids, dispatch]);

  useEffect(() => {
    if (expanded && hasChildren && childComments.length === 0) {
      loadChildComments();
    }
  }, [expanded, hasChildren, childComments.length, loadChildComments]);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <Paper 
      elevation={0}
      sx={{ 
        mb: 1, 
        ml: level * 3,
        borderLeft: level > 0 ? '2px solid #e0e0e0' : 'none',
        pl: level > 0 ? 2 : 0,
        backgroundColor: level % 2 === 0 ? 'background.paper' : 'grey.50'
      }}
    >
      <Box sx={{ p: 1.5 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          <strong>{comment.by}</strong> · {timeAgo}
        </Typography>
        <Typography 
          variant="body1" 
          component="div"
          dangerouslySetInnerHTML={{ __html: comment.text || '' }}
          sx={{ mb: 1 }}
        />
        
        {hasChildren && (
          <Button
            size="small"
            onClick={toggleExpand}
            startIcon={expanded ? <ExpandLess /> : <ExpandMore />}
            disabled={loading}
          >
            {expanded ? 'Hide' : `Show ${comment.kids?.length} replies`}
          </Button>
        )}
        
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 1 }}>
            <CircularProgress size={20} />
          </Box>
        )}
        
        {expanded && childComments.map(child => (
          <CommentItem key={child.id} comment={child} level={level + 1} />
        ))}
      </Box>
    </Paper>
  );
};

export default CommentItem;
