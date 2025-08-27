import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Container, Typography, Box, TextField, Button, MenuItem, CircularProgress, Paper, Tabs, Tab,
  InputAdornment, IconButton, AppBar, Toolbar, CssBaseline, createTheme, ThemeProvider, List, ListItem,
  ListItemIcon, ListItemText, Collapse, ListItemButton
} from '@mui/material';
import { AttachFile, Link as LinkIcon, UploadFile, ExpandMore, ChevronRight, Folder, InsertDriveFile, Download, Code, HelpOutline, Home } from '@mui/icons-material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { ToastContainer, toast } from 'react-toastify';

// --- THEME AND STYLING ---
const theme = createTheme({
  palette: {
    primary: { main: '#00796B' },
    secondary: { main: '#FFC107' },
    background: { default: '#f4f6f8' },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h4: { fontWeight: 700 },
  },
});

export default theme;