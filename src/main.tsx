import { createRoot } from 'react-dom/client';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import App from './App.tsx';
import './index.css';

const theme = createTheme({
  typography: {
    fontFamily: `'Outfit', sans-serif`, // Set your custom font here
  },
});

// Get the container where you want to mount the app (usually the div with id 'root')
const container = document.getElementById('root');

// Check if container exists and create the root
if (container) {
  const root = createRoot(container); // createRoot(container!) if you're using TypeScript
  root.render(
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  );
}
