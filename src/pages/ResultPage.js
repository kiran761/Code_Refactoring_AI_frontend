import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Button, Paper, List, ListItem, ListItemIcon, ListItemText, Collapse, ListItemButton } from '@mui/material';
import { ExpandMore, ChevronRight, Folder, InsertDriveFile, Download } from '@mui/icons-material';
import { toast } from 'react-toastify';
import  apiService  from '../services/apiService';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000'

const ResultPage = () => {
  // ... (paste the entire ResultPage component code from the immersive here)
  const location = useLocation();
  const navigate = useNavigate();
  const [resultData] = useState(location.state);
  const [expandedFolders, setExpandedFolders] = useState(new Set());
  const [selectedFile, setSelectedFile] = useState({ path: '', content: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!resultData) {
      toast.error('No refactor data found. Redirecting to homepage.');
      navigate('/');
    }
  }, [resultData, navigate]);

  const toggleFolder = (folderPath) => {
    const newExpanded = new Set(expandedFolders);
    newExpanded.has(folderPath) ? newExpanded.delete(folderPath) : newExpanded.add(folderPath);
    setExpandedFolders(newExpanded);
  };

  const handleFileClick = async (filePath) => {
    setLoading(true);
    try {
      const data = await apiService.fetchFileContent(resultData.sessionId, filePath);
      setSelectedFile({ path: filePath, content: data.content });
    } catch (error) {
      toast.error('Error loading file content: ' + error.message);
      setSelectedFile({ path: '', content: '' });
    } finally {
      setLoading(false);
    }
  };
  
  const handleDownload = () => {
    const url = `${API_BASE_URL}/download/${resultData.zipName}`;
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'refactored_output.zip');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Download started!');
  };

  const renderFileTree = (nodes, currentPath = '') => {
    if (!nodes || typeof nodes !== 'object') return null;
    return Object.entries(nodes).map(([name, children]) => {
      const fullPath = currentPath ? `${currentPath}/${name}` : name;
      const isFile = children === null;
      const isExpanded = expandedFolders.has(fullPath);

      if (isFile) {
        return (
          <ListItem key={fullPath} disablePadding>
            <ListItemButton
              selected={selectedFile.path === fullPath}
              onClick={() => handleFileClick(fullPath)}
              sx={{ pl: 4, py: 0.2 }}
            >
              <ListItemIcon sx={{ minWidth: 30 }}><InsertDriveFile fontSize="small" /></ListItemIcon>
              <ListItemText primary={name} primaryTypographyProps={{ variant: 'body2' }} />
            </ListItemButton>
          </ListItem>
        );
      }

      return (
        <React.Fragment key={fullPath}>
          <ListItem disablePadding>
            <ListItemButton onClick={() => toggleFolder(fullPath)} sx={{ py: 0.2 }}>
              <ListItemIcon sx={{ minWidth: 30 }}>{isExpanded ? <ExpandMore /> : <ChevronRight />}</ListItemIcon>
              <ListItemIcon sx={{ minWidth: 30 }}><Folder fontSize="small" color="secondary" /></ListItemIcon>
              <ListItemText primary={name} primaryTypographyProps={{ fontWeight: 'medium' }} />
            </ListItemButton>
          </ListItem>
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 2 }}>
              {renderFileTree(children, fullPath)}
            </List>
          </Collapse>
        </React.Fragment>
      );
    });
  };

  if (!resultData) return null;

  return (
    <Container maxWidth="xl">
      <Paper elevation={4} sx={{ p: 4, mt: 4, borderRadius: 2 }}>
        <Typography variant="h4" color="primary.main" gutterBottom textAlign="center">
          Refactoring Complete
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 3, mt: 3 }}>
          <Box>
            <Typography variant="h6" gutterBottom>Project Structure</Typography>
            <Paper variant="outlined" sx={{ height: '60vh', overflow: 'auto' }}>
              <List dense>{renderFileTree(resultData.structure)}</List>
            </Paper>
          </Box>

          <Box>
            <Typography variant="h6" gutterBottom>File Content</Typography>
            <Paper variant="outlined" sx={{ height: '60vh', overflow: 'auto', p: 2, bgcolor: '#2d2d2d', color: '#f8f8f2' }}>
              {loading ? <Typography>Loading...</Typography> : selectedFile.content ? (
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: 14, margin: 0 }}>
                  <code>{selectedFile.content}</code>
                </pre>
              ) : (
                <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                  <Typography color="text.secondary">Select a file to view its content</Typography>
                </Box>
              )}
            </Paper>
          </Box>
        </Box>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="contained" size="large" startIcon={<Download />} onClick={handleDownload}
            disabled={!resultData.zipName}
            sx={{ px: 5, py: 1.5, borderRadius: '50px', textTransform: 'none', fontSize: '1rem' }}
          >
            Download Refactored Project (.zip)
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default ResultPage;