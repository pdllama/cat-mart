import './App.css';
import Router from './router';
import theme from './app/theme';
import { ThemeProvider } from '@mui/material';

function App() {
  return (
    <>
    <ThemeProvider theme={theme}>
    <Router/>
    </ThemeProvider>
    </>
  );
}

export default App;
