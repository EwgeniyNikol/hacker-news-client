import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import HomePage from './pages/HomePage';
import StoryPage from './pages/StoryPage';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppBar, Toolbar, Typography, Container, Box } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ff6600',
    },
    background: {
      default: '#f6f6ef',
    },
  },
});

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <AppBar position="static" color="primary">
            <Container maxWidth="lg">
              <Toolbar disableGutters sx={{ justifyContent: 'center' }}>
                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                  📰 Хакер Ньюс
                </Typography>
              </Toolbar>
            </Container>
          </AppBar>
          <Container maxWidth="lg" sx={{ py: 3 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/story/:id" element={<StoryPage />} />
            </Routes>
          </Container>
          <Box sx={{ py: 2, borderTop: '1px solid #eee', textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Клиент для Hacker News • React + TypeScript • 2024
            </Typography>
          </Box>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
