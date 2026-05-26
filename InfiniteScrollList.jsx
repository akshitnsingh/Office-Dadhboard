import React, { useState, useEffect, useCallback } from 'react';
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  CircularProgress,
  Alert,
  Paper
} from '@mui/material';
import {
  Visibility,
  MoreHoriz,
  Person,
  CalendarToday,
} from '@mui/icons-material';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { sampleData } from '../data/sampleData';

const InfiniteScrollList = ({ 
  images: allImages = [],
  category = 'All', 
  searchQuery = '', 
  onImageClick, 
  onMenuClick 
}) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  // Load more function
  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Filter data based on category and search
      let filteredData = allImages.length > 0 ? allImages : sampleData;
      
      if (category !== 'All') {
        filteredData = filteredData.filter(item => item.category === category);
      }
      
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredData = filteredData.filter(item => 
          item.title.toLowerCase().includes(query) ||
          item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
        );
      }
      
      // Get items for current page
      const itemsPerPage = 5;
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const newItems = filteredData.slice(startIndex, endIndex);
      
      if (page === 1) {
        setImages(newItems);
      } else {
        setImages(prev => [...prev, ...newItems]);
      }
      
      // Check if there are more items
      const hasMoreItems = endIndex < filteredData.length;
      setHasMore(hasMoreItems);
      setPage(prev => prev + 1);
    } catch (err) {
      setError('Failed to load images. Please try again.');
      console.error('Error loading images:', err);
    } finally {
      setLoading(false);
    }
  }, [page, category, searchQuery, loading, hasMore]);

  // Reset when filters change or when images data changes
  useEffect(() => {
    setImages([]);
    setPage(1);
    setHasMore(true);
    setError(null);
    setLoading(false);
  }, [category, searchQuery, allImages]);

  // Initial load when component mounts or after reset
  useEffect(() => {
    if (images.length === 0 && !loading && hasMore) {
      loadMore();
    }
  }, [images.length, loading, hasMore, loadMore]);

  // Infinite scroll hook
  const { loadMoreRef } = useInfiniteScroll(loadMore, hasMore, 200, loading);

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Grid container spacing={{ xs: 2, md: 3 }} sx={{ p: 0 }}>
        {images.map((img, index) => (
          <Grid item xs={12} sm={8} md={6} key={img.id}>
            <Card
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                minWidth: { xs: "303px", sm: "567px", md: "780px", lg: "1215px", xl: "1300px" },
                width: "100%",
                position: "relative",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  transform: "translateY(-4px)",
                  "& .hover-icons": {
                    opacity: 1,
                    transform: "translateY(0)",
                  },
                  "& .hover-overlay": {
                    opacity: 1,
                    transform: "translateY(0)",
                  },
                  "& img": { transform: "scale(1.08)" },
                },
              }}
              onClick={() => onImageClick && onImageClick(index, img)}
            >
              <Box sx={{ position: "relative", overflow: "hidden" }}>
                <CardMedia
                  component="img"
                  image={img.src}
                  alt={img.title}
                  sx={{
                    height: { xs: 200, sm: 400, md: 500, lg: 900 },
                    width: "100%",
                    objectFit: "cover",
                    transition: "transform 0.4s ease-in-out",
                    display: "block",
                  }}
                />

                <Chip
                  label={img.category}
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    bgcolor: "white",
                    color: "black",
                    zIndex: 10,
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}
                />

                {/* Multiple images indicator */}
                {img.images && img.images.length > 1 && (
                  <Chip
                    label={`${img.images.length} images`}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 10,
                      left: img.category.length * 8 + 20, // Position next to category chip
                      bgcolor: "#1976d2",
                      color: "white",
                      zIndex: 10,
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                      fontSize: "0.7rem",
                    }}
                  />
                )}

                <Box
                  className="hover-icons"
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    display: "flex",
                    gap: 1,
                    opacity: 0,
                    transform: "translateY(-10px)",
                    transition: "all 0.3s ease",
                    zIndex: 20,
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      onImageClick && onImageClick(index, img);
                    }}
                    sx={{
                      color: "black",
                      bgcolor: "white",
                      borderRadius: 0,
                      "&:hover": { bgcolor: "#f3f4f6" },
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Visibility fontSize="small" />
                  </IconButton>

                  <IconButton
                    size="small"
                    onClick={(e) => onMenuClick && onMenuClick(e, index, img)}
                    sx={{
                      color: "black",
                      bgcolor: "white",
                      borderRadius: 0,
                      "&:hover": { bgcolor: "#f3f4f6" },
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                  >
                    <MoreHoriz fontSize="small" />
                  </IconButton>
                </Box>

                <Box
                  className="hover-overlay"
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    bgcolor: "transparent",
                    color: "white",
                    p: { xs: 1, md: 1.5 },
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: "all 0.3s ease",
                    zIndex: 15,
                  }}
                >
                  <Typography 
                    fontWeight="bold"
                    sx={{ 
                      fontSize: { xs: "0.75rem", md: "1rem" },
                      lineHeight: 1.2
                    }}
                  >
                    {img.title}
                  </Typography>

                  <Box 
                    display="flex" 
                    alignItems="center" 
                    gap={2}
                    sx={{ 
                      flexDirection: { xs: "column", sm: "row" },
                      alignItems: { xs: "flex-start", sm: "center" },
                      gap: { xs: 0.5, sm: 2 }
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <Person sx={{ fontSize: { xs: 14, md: 16 } }} />
                      <Typography 
                        variant="caption"
                        sx={{ fontSize: { xs: "0.65rem", md: "0.75rem" } }}
                      >
                        {img.name}
                      </Typography>
                    </Box>

                    <Box display="flex" alignItems="center" gap={0.5}>
                      <CalendarToday sx={{ fontSize: { xs: 14, md: 16 } }} />
                      <Typography 
                        variant="caption"
                        sx={{ fontSize: { xs: "0.65rem", md: "0.75rem" } }}
                      >
                        {img.date}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              <CardContent sx={{ p: { xs: 1.5, md: 1.5, lg: 2 } }}>
                <Typography 
                  fontWeight="bold" 
                  sx={{ 
                    fontSize: { xs: "0.875rem", md: "0.9rem", lg: "1rem" },
                    lineHeight: 1.2
                  }}
                >
                  {img.title}
                </Typography>
                <Box 
                  display="flex" 
                  justifyContent="space-between" 
                  mt={1}
                  sx={{ 
                    flexDirection: { xs: "column", sm: "row" },
                    gap: { xs: 0.5, sm: 0 }
                  }}
                >
                  <Typography 
                    variant="caption" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: "0.7rem", md: "0.7rem", lg: "0.75rem" } }}
                  >
                    {img.size}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: "0.7rem", md: "0.7rem", lg: "0.75rem" } }}
                  >
                    {img.date}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Loading indicator */}
      {loading && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 4,
          }}
        >
          <CircularProgress size={40} />
          <Typography variant="body2" sx={{ ml: 2 }}>
            Loading more images...
          </Typography>
        </Box>
      )}

      {/* End of results indicator */}
      {!hasMore && images.length > 0 && (
        <Paper
          sx={{
            p: 2,
            m: 2,
            textAlign: 'center',
            bgcolor: '#f5f5f5',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            You've reached the end of the gallery
          </Typography>
        </Paper>
      )}

      {/* Intersection observer target */}
      <div ref={loadMoreRef} style={{ height: '20px' }} />
    </Box>
  );
};

export default InfiniteScrollList;
