import React from 'react';
import { Box, Typography, Paper, Tabs, Tab } from '@mui/material';
import SimpleGalleryView from '../components/SimpleGalleryView';
import InfiniteScrollGrid from '../components/InfiniteScrollGrid';
import InfiniteScrollList from '../components/InfiniteScrollList';

const GalleryTest = () => {
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#f5f6fa', minHeight: '100vh' }}>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h3" gutterBottom>
          HR Gallery - Infinite Scroll Test
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Test different implementations of infinite scroll functionality
        </Typography>
      </Paper>

      <Paper elevation={1}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Simple Implementation" />
          <Tab label="Advanced Grid View" />
          <Tab label="Advanced List View" />
        </Tabs>

        <Box sx={{ p: 2 }}>
          {tabValue === 0 && (
            <Box>
              <Typography variant="h5" gutterBottom>
                Simple Implementation
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Clean, straightforward infinite scroll with IntersectionObserver
              </Typography>
              <SimpleGalleryView />
            </Box>
          )}

          {tabValue === 1 && (
            <Box>
              <Typography variant="h5" gutterBottom>
                Advanced Grid View
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Full-featured grid view with API simulation and error handling
              </Typography>
              <InfiniteScrollGrid
                category="All"
                searchQuery=""
                onImageClick={(index) => console.log('Grid image clicked:', index)}
                onMenuClick={(event, index) => console.log('Grid menu clicked:', index)}
              />
            </Box>
          )}

          {tabValue === 2 && (
            <Box>
              <Typography variant="h5" gutterBottom>
                Advanced List View
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Full-featured list view with API simulation and error handling
              </Typography>
              <InfiniteScrollList
                category="All"
                searchQuery=""
                onImageClick={(index) => console.log('List image clicked:', index)}
                onMenuClick={(event, index) => console.log('List menu clicked:', index)}
              />
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default GalleryTest;
