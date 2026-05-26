import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  TextField,
  Button,
  Menu,
  MenuItem,
  Chip,
} from '@mui/material';
import {
  ViewModule,
  ViewList,
  FilterList,
  KeyboardArrowDown,
} from '@mui/icons-material';
import InfiniteScrollGrid from './InfiniteScrollGrid';
import InfiniteScrollList from './InfiniteScrollList';

const InfiniteScrollDemo = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);

  const categories = ['All', 'Marketing', 'Events', 'Profiles', 'Training', 'Workplace', 'Company', 'Team Building', 'Office'];

  const handleViewChange = (event, newView) => {
    if (newView !== null) setViewMode(newView);
  };

  const openFilterMenu = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const closeFilterMenu = () => {
    setFilterAnchorEl(null);
  };

  const handleFilterSelect = (filter) => {
    setSelectedFilter(filter);
    closeFilterMenu();
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleImageClick = (index) => {
    console.log('Image clicked:', index);
  };

  const handleMenuClick = (event, index) => {
    console.log('Menu clicked:', index);
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#f5f6fa', minHeight: '100vh' }}>
      <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom>
          HR Gallery - Infinite Scroll Demo
        </Typography>
        
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          This demo shows infinite scroll functionality with lazy loading:
          <br />
          • Grid view: Loads 12 images initially, then 12 more on scroll
          <br />
          • List view: Loads 5 images initially, then 5 more on scroll
        </Typography>

        {/* Controls */}
        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Search */}
          <TextField
            size="small"
            placeholder="Search images..."
            variant="outlined"
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{ minWidth: 200 }}
          />

          {/* Filter */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<FilterList />}
            endIcon={<KeyboardArrowDown />}
            onClick={openFilterMenu}
            sx={{ textTransform: 'none' }}
          >
            {selectedFilter}
          </Button>

          {/* View Toggle */}
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={handleViewChange}
            size="small"
          >
            <ToggleButton value="list">
              <ViewList />
            </ToggleButton>
            <ToggleButton value="grid">
              <ViewModule />
            </ToggleButton>
          </ToggleButtonGroup>

          {/* Status Chips */}
          <Box sx={{ display: 'flex', gap: 1, ml: 'auto' }}>
            <Chip 
              label={`View: ${viewMode}`} 
              size="small" 
              color="primary" 
              variant="outlined" 
            />
            <Chip 
              label={`Filter: ${selectedFilter}`} 
              size="small" 
              color="secondary" 
              variant="outlined" 
            />
            {searchQuery && (
              <Chip 
                label={`Search: "${searchQuery}"`} 
                size="small" 
                color="info" 
                variant="outlined" 
              />
            )}
          </Box>
        </Box>

        {/* Filter Menu */}
        <Menu
          anchorEl={filterAnchorEl}
          open={Boolean(filterAnchorEl)}
          onClose={closeFilterMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          transformOrigin={{ vertical: "top", horizontal: "left" }}
        >
          {categories.map((category) => (
            <MenuItem
              key={category}
              onClick={() => handleFilterSelect(category)}
              sx={{
                ...(selectedFilter === category && {
                  backgroundColor: '#eff6ff',
                  color: '#2563eb',
                  fontWeight: 500
                })
              }}
            >
              {category}
            </MenuItem>
          ))}
        </Menu>
      </Paper>

      {/* Infinite Scroll Content */}
      {viewMode === 'list' ? (
        <InfiniteScrollList
          category={selectedFilter}
          searchQuery={searchQuery}
          onImageClick={handleImageClick}
          onMenuClick={handleMenuClick}
        />
      ) : (
        <InfiniteScrollGrid
          category={selectedFilter}
          searchQuery={searchQuery}
          onImageClick={handleImageClick}
          onMenuClick={handleMenuClick}
        />
      )}
    </Box>
  );
};

export default InfiniteScrollDemo;
