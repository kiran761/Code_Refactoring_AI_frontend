import React from 'react';
import { Container, Typography, Box, Paper, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const HowToUsePage = () => (
  // ... (paste the entire HowToUsePage component code from the immersive here)
  
  <Container maxWidth="md">
    <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
      <Typography variant="h4" gutterBottom color="primary.main" textAlign="center">
        How to Use the AI Code Modernizer
      </Typography>
      <Typography variant="body1" sx={{ mt: 2, mb: 3 }} textAlign="center">
        Modernize your legacy Java and Node.js projects in three simple steps.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, alignItems: 'center' }}>
        <Box sx={{ flex: 1 }}>
          <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" alt="Coding" style={{ width: '100%', borderRadius: '8px' }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <List>
            <ListItem>
              <ListItemIcon><CheckCircleIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Step 1: Select Language" secondary="Choose either Java or Node.js from the dropdown menu. This tells our AI which modernization standards to apply." />
            </ListItem>
            <ListItem>
              <ListItemIcon><CheckCircleIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Step 2: Provide Your Code" secondary="You have two options: paste a public GitHub repository URL or upload your project as a .zip file." />
            </ListItem>
            <ListItem>
              <ListItemIcon><CheckCircleIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Step 3: Refactor and Download" secondary="Click the 'Refactor Code' button. After processing, you can browse the modernized file structure and download the complete project as a new .zip file." />
            </ListItem>
          </List>
        </Box>
      </Box>
    </Paper>
  </Container>
);

export default HowToUsePage;