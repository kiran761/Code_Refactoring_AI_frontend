import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Box, TextField, Button, MenuItem, CircularProgress, Paper, Tabs, Tab } from '@mui/material';
import { AttachFile, Link as LinkIcon, UploadFile } from '@mui/icons-material';
import { toast } from 'react-toastify';
import apiService from '../services/apiService'; // Corrected import

const HomePage = () => {
  const [language, setLanguage] = useState('');
  const [tab, setTab] = useState(0);
  const [githubLink, setGithubLink] = useState('');
  const [zipFile, setZipFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!language) newErrors.language = 'Please select a language.';
    if (tab === 0 && !githubLink) newErrors.github = 'Please provide a valid GitHub URL.';
    if (tab === 1 && !zipFile) newErrors.zip = 'Please upload a .zip file.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRefactor = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('language', language);
      if (tab === 0) {
        formData.append('github_url', githubLink);
      } else {
        formData.append('zip_file', zipFile);
      }

      const data = await apiService.refactorRepo(formData);
      
      navigate('/result', {
        state: {
          structure: data.structure,
          sessionId: data.session_id,
          zipName: data.zip_name,
        }
      });

    } catch (error) {
      toast.error('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: 'calc(100vh - 128px)' }}>
      <Box
        flex={1}
        sx={{
          display: { xs: 'none', md: 'block' },
          backgroundImage: 'url("https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <Box flex={1} display="flex" alignItems="center" justifyContent="center" p={2}>
        <Container maxWidth="sm">
          <Paper elevation={4} sx={{ p: 4, borderRadius: 2 }}>
            <Typography variant="h4" gutterBottom color="primary.main" textAlign="center">
              AI Code Modernizer
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center" mb={3}>
              Automatically upgrade your legacy Java & Node.js projects.
            </Typography>

            <TextField
              required select fullWidth label="Select Language" value={language}
              onChange={(e) => setLanguage(e.target.value)} margin="normal"
              error={!!errors.language} helperText={errors.language || ''}
            >
              <MenuItem value="java">Java (Spring Boot)</MenuItem>
              <MenuItem value="nodejs">Node.js (Express)</MenuItem>
            </TextField>

            <Tabs value={tab} onChange={(e, v) => setTab(v)} centered sx={{ mt: 2, mb: 3 }}>
              <Tab icon={<LinkIcon />} iconPosition="start" label="GitHub URL" />
              <Tab icon={<UploadFile />} iconPosition="start" label="Upload ZIP" />
            </Tabs>

            {tab === 0 && (
              <TextField
                required fullWidth label="GitHub Repository URL" value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
                placeholder="https://github.com/user/repo"
                error={!!errors.github} helperText={errors.github || ''}
              />
            )}

            {tab === 1 && (
              <Button variant="outlined" component="label" fullWidth startIcon={<AttachFile />} sx={{ p: 2 }}>
                {zipFile ? zipFile.name : 'Choose ZIP File'}
                <input type="file" accept=".zip" hidden onChange={(e) => setZipFile(e.target.files[0])} />
              </Button>
            )}
            {errors.zip && <Typography color="error" variant="caption" sx={{ mt: 1, display: 'block' }}>{errors.zip}</Typography>}

            <Box sx={{ mt: 4, textAlign: 'center' }}>
              <Button
                variant="contained" size="large" onClick={handleRefactor} disabled={loading}
                sx={{ px: 5, py: 1.5, borderRadius: '50px', textTransform: 'none', fontSize: '1rem' }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Modernize My Code'}
              </Button>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;