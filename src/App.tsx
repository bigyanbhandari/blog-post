import { CssBaseline, ThemeProvider } from '@mui/material';
import { darkTheme, lightTheme } from './shared/theme/theme';
import { useState } from 'react';
import { MaterialUISwitch } from './shared/components/Button/MaterialUISwitch';
import { AppRoutes } from './shared/routes/app-routes';
import { BrowserRouter } from 'react-router-dom';
import 'react-quill-new/dist/quill.snow.css';

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  const handleThemeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMode(event.target.checked ? 'dark' : 'light');
  };

  return (
    <>
      <MaterialUISwitch onChange={handleThemeChange} />

      <BrowserRouter>
        <ThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
          <CssBaseline />
          <AppRoutes />
        </ThemeProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
