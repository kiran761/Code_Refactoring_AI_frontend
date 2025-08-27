import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Code, HelpOutline, Home } from '@mui/icons-material';

const Header = () => (
  <AppBar position="static" sx={{ bgcolor: 'white', color: 'primary.main', boxShadow: 1 }}>
    <Toolbar>
      <Code sx={{ mr: 2, fontSize: '2rem' }} />
      <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
        AI Code Modernizer
      </Typography>
      <Button component={RouterLink} to="/" color="primary" startIcon={<Home />}>Home</Button>
      <Button component={RouterLink} to="/how-to-use" color="primary" startIcon={<HelpOutline />}>How to Use</Button>
    </Toolbar>
  </AppBar>
);

export default Header;