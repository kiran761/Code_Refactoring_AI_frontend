import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import theme from './theme/theme'; // Corrected import
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import HowToUsePage from './pages/HowToUsePage';
import ResultPage from './pages/ResultPage';

function App() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/react-toastify/9.1.3/ReactToastify.min.css';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-to-use" element={<HowToUsePage />} />
            <Route path="/result" element={<ResultPage />} />
          </Routes>
        </Layout>
      </Router>
      <ToastContainer position="bottom-right" autoClose={5000} hideProgressBar={false} />
    </ThemeProvider>
  );
}

export default App;