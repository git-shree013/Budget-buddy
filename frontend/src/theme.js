import { createTheme } from '@mui/material/styles';

const getAppTheme = (mode = 'light') => createTheme({
  palette: {
    mode,
    primary: {
      main: '#4f46e5',
      light: '#818cf8',
      dark: '#312e81',
    },
    secondary: {
      main: '#14b8a6',
      light: '#5eead4',
      dark: '#115e59',
    },
    background: {
      default: mode === 'dark' ? '#020617' : '#f5f7ff',
      paper: mode === 'dark' ? '#0f172a' : '#ffffff',
    },
    text: {
      primary: mode === 'dark' ? '#f8fafc' : '#0f172a',
      secondary: mode === 'dark' ? '#cbd5e1' : '#475569',
    },
    success: {
      main: '#10b981',
    },
    error: {
      main: '#ef4444',
    },
  },
  typography: {
    fontFamily: 'Inter, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: mode === 'dark' ? '0 16px 40px rgba(2, 6, 23, 0.45)' : '0 16px 40px rgba(15, 23, 42, 0.08)',
          border: mode === 'dark' ? '1px solid rgba(148, 163, 184, 0.18)' : '1px solid rgba(148, 163, 184, 0.16)',
          backdropFilter: 'blur(8px)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 999,
          paddingTop: 10,
          paddingBottom: 10,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 18,
        },
      },
    },
  },
});

export default getAppTheme;
