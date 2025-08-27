import React from 'react';
import { Box } from '@mui/material';
import Header from './Headers';
import Footer from './Footer';

const Layout = ({ children }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Header />
    <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
      {children}
    </Box>
    <Footer />
  </Box>
);

export default Layout;