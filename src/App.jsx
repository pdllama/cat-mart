import './App.css';
import Router from './router';
import theme from './app/theme';
import { ThemeProvider } from '@mui/material';
import { CookiesProvider } from 'react-cookie';

function App() {
  return (
    <>
    <CookiesProvider>
    <ThemeProvider theme={theme}>
    <Router/>
    </ThemeProvider>
    </CookiesProvider>
    </>
  );
}

export default App;
