import React from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import AppRouter from './routes/AppRouter';

// Create Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: 'rgb(77, 46, 131)',
    },
    secondary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppRouter />
    </ThemeProvider>
  );
}

export default App;
