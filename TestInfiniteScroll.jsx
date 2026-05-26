import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Typography,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  TextField,
  Chip,
  Grid,
  Card,
  CardMedia,
  CardContent,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
} from '@mui/material';
import {
  ViewModule,
  ViewList,
  MoreHoriz,
  Person,
  CalendarToday,
} from '@mui/icons-material';
import { sampleData, sampleCategories } from '../data/sampleData';

const TestInfiniteScroll = () => {
  const [view, setView] = useState("grid");
  const [visibleCount, setVisibleCount] = useState(12);
  const [items, setItems] = useState(sampleData.slice(0, 12));
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const loaderRef = useRef(null);

  // Filter data based on search and category
  const filteredData = sampleData.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleViewChange = (event, newView) => {
    if (!newView) return;
    setView(newView);
    const initialCount = newView === "grid" ? 12 : 5;
    setVisibleCount(initialCount);
    setItems(filteredData.slice(0, initialCount));
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setVisibleCount(view === "grid" ? 12 : 5);
    setItems(filteredData.slice(0, view === "grid" ? 12 : 5));
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleCount(view === "grid" ? 12 : 5);
    setItems(filteredData.slice(0, view === "grid" ? 12 : 5));
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          loadMore();
        }
      },
      { threshold: 1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [items, view, loading, filteredData]);

  const loadMore = () => {
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const increment = view === "grid" ? 12 : 5;
      const newCount = visibleCount + increment;
      const moreItems = filteredData.slice(0, newCount);
      
      if (moreItems.length > items.length) {
        setItems(moreItems);
        setVisibleCount(newCount);
      }
      setLoading(false);
    }, 800);
  };

  const handleImageClick = (index) => {
    console.log('Image clicked:', index, items[index]);
  };

  const handleMenuClick = (event, index) => {
    event.stopPropagation();
    console.log('Menu clicked:', index, items[index]);
  };

  return (
    <Box sx={{ bgcolor: '#f5f6fa', p: 2 }}>
      {/* Header */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          HR Gallery - Infinite Scroll Test
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Testing infinite scroll with {sampleData.length} sample items across {sampleCategories.length} categories
        </Typography>
        
        {/* Controls */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2, flexWrap: 'wrap' }}>
          {/* Search */}
          <TextField
            size="small"
            placeholder="Search items..."
            variant="outlined"
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{ minWidth: 200 }}
          />

          {/* Category Filter */}
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {['All', ...sampleCategories].map((category) => (
              <Chip
                key={category}
                label={category}
                size="small"
                clickable
                color={selectedCategory === category ? 'primary' : 'default'}
                onClick={() => handleCategoryChange(category)}
              />
            ))}
          </Box>

          {/* View Toggle */}
          <ToggleButtonGroup
            value={view}
            exclusive
            onChange={handleViewChange}
            size="small"
            sx={{ ml: 'auto' }}
          >
            <ToggleButton value="grid">
              <ViewModule sx={{ mr: 1 }} />
              Grid
            </ToggleButton>
            <ToggleButton value="list">
              <ViewList sx={{ mr: 1 }} />
              List
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* Stats */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Chip 
            label={`Showing ${items.length} of ${filteredData.length} items`} 
            color="primary" 
            variant="outlined" 
          />
          <Chip 
            label={`View: ${view}`} 
            color="secondary" 
            variant="outlined" 
          />
          {searchQuery && (
            <Chip 
              label={`Search: "${searchQuery}"`} 
              color="info" 
              variant="outlined" 
            />
          )}
          {selectedCategory !== 'All' && (
            <Chip 
              label={`Category: ${selectedCategory}`} 
              color="warning" 
              variant="outlined" 
            />
          )}
        </Box>
      </Paper>

      {/* Content */}
      {view === "grid" ? (
        <Grid container spacing={3} sx={{ pl: 0, pr: 2, py: 2 }}>
          {items.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                    transform: "translateY(-4px)",
                  },
                }}
                onClick={() => handleImageClick(index)}
              >
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.src}
                    alt={item.title}
                  />
                  <Chip
                    label={item.category}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      bgcolor: "white",
                      color: "black",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                    }}
                  >
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, index)}
                      sx={{
                        color: "black",
                        bgcolor: "white",
                        "&:hover": { bgcolor: "#f3f4f6" },
                      }}
                    >
                      <MoreHoriz fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {item.title}
                  </Typography>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary">
                      {item.size}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.date}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <List sx={{ bgcolor: 'white', borderRadius: 2, boxShadow: 1 }}>
          {items.map((item, index) => (
            <ListItem 
              key={item.id} 
              divider={index < items.length - 1}
              sx={{ 
                cursor: 'pointer',
                '&:hover': { bgcolor: '#f5f5f5' }
              }}
              onClick={() => handleImageClick(index)}
            >
              <ListItemAvatar>
                <Avatar
                  src={item.src}
                  variant="rounded"
                  sx={{ width: 80, height: 60 }}
                />
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Typography variant="h6">{item.title}</Typography>
                    <Chip label={item.category} size="small" />
                  </Box>
                }
                secondary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Person sx={{ fontSize: 16 }} />
                      <Typography variant="caption">{item.name}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <CalendarToday sx={{ fontSize: 16 }} />
                      <Typography variant="caption">{item.date}</Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {item.size}
                    </Typography>
                  </Box>
                }
              />
              <IconButton
                onClick={(e) => handleMenuClick(e, index)}
                sx={{ ml: 1 }}
              >
                <MoreHoriz />
              </IconButton>
            </ListItem>
          ))}
        </List>
      )}

      {/* Loading indicator */}
      {loading && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body2" color="text.secondary">
            Loading more items...
          </Typography>
        </Box>
      )}

      {/* End indicator */}
      {items.length >= filteredData.length && filteredData.length > 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body2" color="text.secondary">
            You've reached the end of the results
          </Typography>
        </Box>
      )}

      {/* No results */}
      {filteredData.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No items found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search or filter criteria
          </Typography>
        </Box>
      )}

      {/* Intersection observer target */}
      <div ref={loaderRef} style={{ height: "50px" }} />
    </Box>
  );
};

export default TestInfiniteScroll;
