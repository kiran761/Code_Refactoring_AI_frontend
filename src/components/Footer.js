import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => (
  <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: '#333', color: 'white', textAlign: 'center' }}>
    <Typography variant="body2">© 2024 AI Code Modernizer. All Rights Reserved.</Typography>
  </Box>
);

export default Footer;