import { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout activePage={activePage} onPageChange={setActivePage}>
        <Dashboard />
      </Layout>
    </ThemeProvider>
  );
}

export default App;
