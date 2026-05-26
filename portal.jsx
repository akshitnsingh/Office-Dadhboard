import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  TextField,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  CloudUpload,
  FilterList,
  ViewModule,
  ViewList,
  Visibility,
  MoreVert,
  Person,
  CalendarToday,
  MoreHoriz,
  KeyboardArrowDown,
} from "@mui/icons-material";

import ListPortal from "./listportal.jsx";
import UploadDialog from "./uploadDialog.jsx";
import ImageDetailsDialog from "./ImageDetailsDialog.jsx";
import InfiniteScrollGrid from "../../components/InfiniteScrollGrid.jsx";
import InfiniteScrollList from "../../components/InfiniteScrollList.jsx";
import { sampleData, sampleCategories } from "../../data/sampleData.js";

const initialImages = [
  {
    id: 1,
    title: "Corporate Hero Banner",
    name: "Sarah Chen",
    category: "Marketing",
    size: "2.4 MB",
    date: "2024-01-15",
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    id: 2,
    title: "Employee Portrait",
    name: "Mike Johnson",
    category: "Profiles",
    size: "850 KB",
    date: "2024-01-14",
    src: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
  },
  {
    id: 3,
    title: "Team Meeting",
    name: "Lisa Wang",
    category: "Events",
    size: "1.8 MB",
    date: "2024-01-12",
    src: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
  },
  {
    id: 4,
    title: "Office Workspace",
    name: "Davide Brown",
    category: "Workplace",
    size: "1.5 MB",
    date: "2024-01-10",
    src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
  },
  {
    id: 5,
    title: "Company Event",
    name: "Emma Davis",
    category: "Events",
    size: "2.1 MB",
    date: "2024-01-08",
    src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70",
  },
  {
    id: 6,
    title: "Training Session",
    name: "Alex Thompson",
    category: "Training",
    size: "1.9 MB",
    date: "2024-01-05",
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644",
  },
];

export default function Portal() {
  const [viewMode, setViewMode] = useState("grid");
  const [images, setImages] = useState(sampleData);

  // Upload dialog state
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  // Image details dialog state
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [selectedImageData, setSelectedImageData] = useState(null);

  // More menu state
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [menuImageIndex, setMenuImageIndex] = useState(null);
  const [menuImageData, setMenuImageData] = useState(null);

  // Filter state
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("All");

  // Search state
  const [searchQuery, setSearchQuery] = useState("");

  const handleViewChange = (event, newView) => {
    if (newView !== null) setViewMode(newView);
  };

  // Upload dialog handlers
  const openUploadDialog = () => setUploadDialogOpen(true);
  const closeUploadDialog = () => setUploadDialogOpen(false);

  // Handle image upload
  const handleImageUpload = (uploadedFiles) => {
    const newImages = uploadedFiles.map((file, index) => {
      // Generate a unique ID (using timestamp + index for uniqueness)
      const newId = Date.now() + index;
      
      // Get current date
      const currentDate = new Date().toISOString().split('T')[0];
      
      // Generate file size (mock for now, in real app you'd get actual size)
      const fileSize = `${(Math.random() * 2 + 0.5).toFixed(1)} MB`;
      
      // Generate uploader name (mock for now, in real app you'd get from user context)
      const uploaderName = "Current User";
      
      // Create a new blob URL for the main portal to avoid URL revocation issues
      const newBlobUrl = URL.createObjectURL(file.file);
      
      return {
        id: newId,
        title: file.title,
        name: uploaderName,
        category: file.category,
        size: fileSize,
        date: currentDate,
        src: newBlobUrl, // Use a new blob URL created from the file
      };
    });

    // Add new images to the existing images array
    setImages(prevImages => [...newImages, ...prevImages]);
  };

  // Image details handlers
  const openImageDialog = (index, imageData) => {
    setSelectedImageIndex(index);
    setSelectedImageData(imageData);
    setImageDialogOpen(true);
  };
  const closeImageDialog = () => {
    setImageDialogOpen(false);
    setSelectedImageIndex(null);
    setSelectedImageData(null);
  };

  // Menu handlers
  const openMenu = (event, index, imageData) => {
    event.stopPropagation();
    setMenuAnchorEl(event.currentTarget);
    setMenuImageIndex(index);
    setMenuImageData(imageData);
  };
  const closeMenu = () => {
    setMenuAnchorEl(null);
    setMenuImageIndex(null);
    setMenuImageData(null);
  };

  // Filter handlers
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

  // Search handlers
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  // Get unique categories for filter - use sample categories
  const categories = ["All", ...sampleCategories];

  // For infinite scroll, we'll show dynamic counts
  // The actual filtering is now handled by the infinite scroll components
  const filteredImages = images.filter(img => {
    const matchesCategory = selectedFilter === "All" || img.category === selectedFilter;
    const matchesSearch = searchQuery === "" || 
      img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  // Get the most recent upload date
  const getLastUpdated = () => {
    if (images.length === 0) return "No images";
    
    const dates = images.map(img => new Date(img.date));
    const mostRecent = new Date(Math.max(...dates));
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (mostRecent.toDateString() === today.toDateString()) {
      return "Today";
    } else if (mostRecent.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return mostRecent.toLocaleDateString();
    }
  };

  // Map images for dialog - always use filtered images for navigation
  const dialogImages = filteredImages.map((img) => ({
    id: img.id,
    url: img.src,
    title: img.title,
    category: img.category,
    description: img.description || img.title || "",
    uploader: img.name || "",
    uploadDate: img.date || "",
    fileSize: img.size || "",
  }));

  // Get card images for the selected image (if it has multiple images)
  const getCardImages = (index) => {
    const selectedImg = filteredImages[index];
    
    if (selectedImg && selectedImg.images && selectedImg.images.length > 1) {
      const cardImages = selectedImg.images.map((cardImg) => ({
        id: cardImg.id,
        url: cardImg.src,
        title: cardImg.title,
        category: selectedImg.category,
        description: cardImg.description || cardImg.title || "",
        uploader: selectedImg.name || "",
        uploadDate: selectedImg.date || "",
        fileSize: selectedImg.size || "",
      }));
      return cardImages;
    }
    return null;
  };

  // Find the correct index for the selected image in the filtered images
  const getDialogStartIndex = () => {
    if (selectedImageData) {
      // Find the index of the selected image in the filtered images
      const index = filteredImages.findIndex(img => img.id === selectedImageData.id);
      return index >= 0 ? index : 0;
    }
    return selectedImageIndex ?? 0;
  };

  return (
    <Box sx={{ p: 2, bgcolor: "#f5f6fa", ml:{xs:0,sm:-1,md:0}}}>
      {/* Header Section in Paper */}
      <Paper 
        elevation={3}
        sx={{ 
          p: 2, 
          mb: 3, 
          borderRadius: 2,
          backgroundColor: "white",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          minWidth: { xs: "300px", sm: "250px", md: "500px" },
          maxWidth: { xs: "95vw", sm: "75vw", md: "1319px" },
          width: { xs: "95vw", sm: "75vw", md: "78vw", lg: "86vw", xl: "100vw" },
          marginLeft: { xs: "auto", md: "-16px" },
          marginRight: { xs: "auto", md: "-16px" },
          marginTop: { xs: "-8px", md: "-16px" }
        }}
      >
        {/* Header */}
        <Box 
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            gap: { xs: 2, md: -1, lg: 0, xl: 2 },
            mb: 3
          }}
        >
          {/* Logo and Title Section */}
          <Box 
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              width: { xs: "100%", md: "auto" }
            }}
          >
            <Box
              sx={{
                width: { xs: 32, md: 40 },
                height: { xs: 32, md: 40 },
                bgcolor: "#2563eb",
                borderRadius: 2,
                flexShrink: 0
              }}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography 
                variant="h6" 
                fontWeight="bold" 
                sx={{ 
                  fontSize: { xs: 18, sm: 22, md: 20,lg:27},
                  lineHeight: 1.2
                }}
              >
                HR Portal Gallery
              </Typography>
              <Typography 
                variant="body2" 
                color="text.secondary"
                sx={{ 
                  fontSize: { xs: "0.75rem", md: "0.875rem" }
                }}
              >
                Manage and preview your HR resources
              </Typography>
            </Box>
          </Box>

          {/* Controls Section */}
          <Box 
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "column", lg: "row" },
              alignItems: { xs: "stretch", md: "flex-start", lg: "center" },
              gap: { xs: 2, md: 1.5, lg: 2 },
              width: { xs: "100%", md: "auto", lg: "auto" },
              marginLeft: { xs: 0, md: 0, lg:39, xl:47}
            }}
          >
            {/* Search Bar - First position for all screens */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row", lg: "column" },
                alignItems: { xs: "stretch", md: "center", lg: "stretch" },
                gap: { xs: 2, md: 1.5, lg: 2 },
                width: { xs: "100%", md: "auto", lg: "100%" }
              }}
            >
              {/* Search Bar */}
              <Box
                sx={{
                  position: "relative",
                  width: { xs: "100%", sm: "100%", md: "auto", lg: "100%" },
                  minWidth: { xs: 200, md: 200, lg: 200 },
                  maxWidth: { xs: 250, md: "none", lg: 250 }
                }}
              >
              <TextField 
                size="small" 
                placeholder="Search images..." 
                variant="outlined"
                value={searchQuery}
                onChange={handleSearchChange}
                sx={{
                  width: "100%",
                  '& .MuiOutlinedInput-root': {
                    height: { xs: 32, sm: 36, md: 40 },
                    fontSize: { xs: "0.75rem", md: "0.875rem" },
                    paddingRight: { xs: 0, sm: "140px", md: 0 },
                    '&:hover fieldset': {
                      borderColor: '#9ca3af',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#2563eb',
                    },
                  },
                  '& .MuiInputBase-input': {
                    padding: { xs: "6px 8px", sm: "6px 8px", md: "8.5px 14px" }
                  }
                }}
              />
              
              {/* Buttons inside search bar for sm view only - positioned to the right */}
              <Box
                sx={{
                  position: "absolute",
                  right: -300,
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: { xs: "none", sm: "flex", md: "none" },
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 1.5,
                  zIndex: 1
                }}
              >
                <Button 
                  variant="outlined" 
                  size="small" 
                  startIcon={<FilterList />}
                  endIcon={<KeyboardArrowDown />}
                  onClick={openFilterMenu}
                  sx={{
                    textTransform: 'none',
                    borderColor: '#d1d5db',
                    color: '#374151',
                    fontSize: "0.875rem",
                    px: 1.25,
                    py: 0.75,
                    minWidth: "auto",
                    height: 34,
                    '&:hover': {
                      borderColor: '#9ca3af',
                      backgroundColor: '#f9fafb'
                    },
                    '& .MuiButton-startIcon': {
                      marginRight: 0.75,
                      '& > *:nth-of-type(1)': {
                        fontSize: "1rem"
                      }
                    },
                    '& .MuiButton-endIcon': {
                      marginLeft: 0.75,
                      '& > *:nth-of-type(1)': {
                        fontSize: "1rem"
                      }
                    }
                  }}
                >
                  {selectedFilter}
                </Button>
                
                <Paper
                  elevation={1}
                  sx={{
                    backgroundColor: "white",
                    borderRadius: 1,
                    p: 0.1,
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <ToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={handleViewChange}
                    size="small"
                    sx={{
                      backgroundColor: "#f3f4f6",
                      borderRadius: 1,
                      padding: "2px",
                      "& .MuiToggleButton-root": {
                        border: "none",
                        borderRadius: 0.5,
                        px: 1,
                        py: 0.75,
                        minWidth: 44,
                        height: 34,
                        fontSize: "0.875rem",
                        "&.Mui-selected": { backgroundColor: "#3b82f6", color: "#fff" },
                        "& .MuiSvgIcon-root": {
                          fontSize: "1rem"
                        }
                      },
                    }}
                  >
                    <ToggleButton value="list">
                      <ViewList />
                    </ToggleButton>
                    <ToggleButton value="grid">
                      <ViewModule />
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Paper>

                <Button 
                  variant="contained" 
                  startIcon={<CloudUpload />} 
                  onClick={openUploadDialog}
                  sx={{
                    backgroundColor: "#1976d2",
                    fontSize: "0.875rem",
                    px: 1.25,
                    py: 0.75,
                    minWidth: "auto",
                    height: 34,
                    "&:hover": {
                      backgroundColor: "#1565c0",
                    },
                    '& .MuiButton-startIcon': {
                      marginRight: 0.75,
                      '& > *:nth-of-type(1)': {
                        fontSize: "1rem"
                      }
                    }
                  }}
                >
                  Upload
                </Button>
              </Box>
              </Box>

              {/* Filter Button for md only - in same row as search */}
              <Button 
                variant="outlined" 
                size="small" 
                startIcon={<FilterList />}
                endIcon={<KeyboardArrowDown />}
                onClick={openFilterMenu}
                sx={{
                  textTransform: 'none',
                  borderColor: '#d1d5db',
                  color: '#374151',
                  fontSize: { xs: "0.7rem", md: "0.75rem", lg: "0.875rem" },
                  px: { xs: 0.5, md: 1.5, lg: 2 },
                  py: { xs: 0.5, md: 0.4, lg: 0.5 },
                  minWidth: { xs: 80, md: "auto", lg: "auto" },
                  maxWidth: { xs: 100, md: "none", lg: "none" },
                  height: { xs: 28, md: 28, lg: 32 },
                  flex: { xs: "none", md: "none", lg: "none" },
                  display: { xs: "none", sm: "none", md: "flex", lg: "none" },
                  '&:hover': {
                    borderColor: '#9ca3af',
                    backgroundColor: '#f9fafb'
                  },
                  '& .MuiButton-startIcon': {
                    marginRight: { xs: 0.25, md: 0.4, lg: 0.5 },
                    '& > *:nth-of-type(1)': {
                      fontSize: { xs: "0.875rem", md: "0.9rem", lg: "1rem" }
                    }
                  },
                  '& .MuiButton-endIcon': {
                    marginLeft: { xs: 0.25, md: 0.4, lg: 0.5 },
                    '& > *:nth-of-type(1)': {
                      fontSize: { xs: "0.875rem", md: "0.9rem", lg: "1rem" }
                    }
                  }
                }}
              >
                {selectedFilter}
              </Button>

              {/* Toggle and Upload buttons for md view only - in same row as search */}
              <Box
                sx={{
                  display: { xs: "none", sm: "none", md: "flex", lg: "none" },
                  alignItems: "center",
                  gap: 1.5,
                  marginLeft: 1.5
                }}
              >
                {/* Toggle View Button for md only */}
                <Paper
                  elevation={1}
                  sx={{
                    backgroundColor: "white",
                    borderRadius: 2,
                    p: 0.1,
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <ToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={handleViewChange}
                    size="small"
                    sx={{
                      backgroundColor: "#f3f4f6",
                      borderRadius: 2,
                      padding: "1px",
                      "& .MuiToggleButton-root": {
                        border: "none",
                        borderRadius: 1.5,
                        px: 0.75,
                        py: 0.5,
                        minWidth: 40,
                        maxWidth: 50,
                        height: 28,
                        fontSize: "0.7rem",
                        "&.Mui-selected": { backgroundColor: "#3b82f6", color: "#fff" },
                        "& .MuiSvgIcon-root": {
                          fontSize: "0.875rem"
                        }
                      },
                    }}
                  >
                    <ToggleButton value="list">
                      <ViewList />
                    </ToggleButton>
                    <ToggleButton value="grid">
                      <ViewModule />
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Paper>

                {/* Upload Button for md only */}
                <Button 
                  variant="contained" 
                  startIcon={<CloudUpload />} 
                  onClick={openUploadDialog}
                  sx={{
                    backgroundColor: "#1976d2",
                    fontSize: "0.75rem",
                    px: 1.5,
                    py: 0.4,
                    minWidth: "auto",
                    maxWidth: "none",
                    height: 28,
                    "&:hover": {
                      backgroundColor: "#1565c0",
                    },
                    '& .MuiButton-startIcon': {
                      marginRight: 0.4,
                      '& > *:nth-of-type(1)': {
                        fontSize: "0.9rem"
                      }
                    }
                  }}
                >
                  Upload
                </Button>
              </Box>
            </Box>

            {/* Filter Button for lg screens - between search and toggle */}
            <Button 
              variant="outlined" 
              size="small" 
              startIcon={<FilterList />}
              endIcon={<KeyboardArrowDown />}
              onClick={openFilterMenu}
              sx={{
                textTransform: 'none',
                borderColor: '#d1d5db',
                color: '#374151',
                fontSize: { xs: "0.7rem", md: "0.875rem", lg: "0.875rem" },
                px: { xs: 0.5, md: 2, lg: 2 },
                py: { xs: 0.5, md: 0.5, lg: 0.5 },
                minWidth: { xs: 80, md: "auto", lg: "auto" },
                maxWidth: { xs: 100, md: "none", lg: "none" },
                height: { xs: 28, md: 32, lg: 32 },
                flex: { xs: "none", md: "none", lg: "none" },
                display: { xs: "none", sm: "none", md: "none", lg: "flex" },
                '&:hover': {
                  borderColor: '#9ca3af',
                  backgroundColor: '#f9fafb'
                },
                '& .MuiButton-startIcon': {
                  marginRight: { xs: 0.25, md: 0.5, lg: 0.5 },
                  '& > *:nth-of-type(1)': {
                    fontSize: { xs: "0.875rem", md: "1rem", lg: "1rem" }
                  }
                },
                '& .MuiButton-endIcon': {
                  marginLeft: { xs: 0.25, md: 0.5, lg: 0.5 },
                  '& > *:nth-of-type(1)': {
                    fontSize: { xs: "0.875rem", md: "1rem", lg: "1rem" }
                  }
                }
              }}
            >
              {selectedFilter}
            </Button>

            {/* Controls Row for xs view only - Filter, Toggle, and Upload in same row */}
            <Box
              sx={{
                display: { xs: "flex", sm: "none", md: "none", lg: "none" },
                alignItems: "center",
                gap: 1,
                justifyContent: "flex-start",
                flexWrap: "nowrap",
                width: "100%"
              }}
            >
              {/* Filter Button for xs only */}
              <Button 
                variant="outlined" 
                size="small" 
                startIcon={<FilterList />}
                endIcon={<KeyboardArrowDown />}
                onClick={openFilterMenu}
                sx={{
                  textTransform: 'none',
                  borderColor: '#d1d5db',
                  color: '#374151',
                  fontSize: "0.7rem",
                  px: 0.5,
                  py: 0.5,
                  minWidth: 80,
                  maxWidth: 100,
                  height: 28,
                  flex: "none",
                  '&:hover': {
                    borderColor: '#9ca3af',
                    backgroundColor: '#f9fafb'
                  },
                  '& .MuiButton-startIcon': {
                    marginRight: 0.25,
                    '& > *:nth-of-type(1)': {
                      fontSize: "0.875rem"
                    }
                  },
                  '& .MuiButton-endIcon': {
                    marginLeft: 0.25,
                    '& > *:nth-of-type(1)': {
                      fontSize: "0.875rem"
                    }
                  }
                }}
              >
                {selectedFilter}
              </Button>

              {/* Toggle View Button for xs only */}
              <Paper
                elevation={1}
                sx={{
                  backgroundColor: "white",
                  borderRadius: 2,
                  p: 0.1,
                  border: "1px solid #e5e7eb",
                }}
              >
                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={handleViewChange}
                  size="small"
                  sx={{
                    backgroundColor: "#f3f4f6",
                    borderRadius: 2,
                    padding: "1px",
                    "& .MuiToggleButton-root": {
                      border: "none",
                      borderRadius: 1.5,
                      px: 0.75,
                      py: 0.5,
                      minWidth: 40,
                      maxWidth: 50,
                      height: 28,
                      fontSize: "0.7rem",
                      "&.Mui-selected": { backgroundColor: "#3b82f6", color: "#fff" },
                      "& .MuiSvgIcon-root": {
                        fontSize: "0.875rem"
                      }
                    },
                  }}
                >
                  <ToggleButton value="list">
                    <ViewList />
                  </ToggleButton>
                  <ToggleButton value="grid">
                    <ViewModule />
                  </ToggleButton>
                </ToggleButtonGroup>
              </Paper>

              {/* Upload Button for xs only */}
              <Button 
                variant="contained" 
                startIcon={<CloudUpload />} 
                onClick={openUploadDialog}
                sx={{
                  backgroundColor: "#1976d2",
                  fontSize: "0.7rem",
                  px: 0.5,
                  py: 0.5,
                  minWidth: 80,
                  maxWidth: 100,
                  height: 28,
                  flex: "none",
                  "&:hover": {
                    backgroundColor: "#1565c0",
                  },
                  '& .MuiButton-startIcon': {
                    marginRight: 0.25,
                    '& > *:nth-of-type(1)': {
                      fontSize: "0.875rem"
                    }
                  }
                }}
              >
                Upload
              </Button>
            </Box>

            {/* Second Row - Toggle and Upload buttons for lg only */}
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "none", lg: "flex" },
                alignItems: "center",
                gap: { lg: 2 },
                justifyContent: { lg: "flex-start" },
                flexWrap: { lg: "nowrap" }
              }}
            >
              
              {/* Toggle View Button - Hidden on md, shown on lg */}
              <Paper
                elevation={1}
                sx={{
                  backgroundColor: "white",
                  borderRadius: 2,
                  p: 0.1,
                  border: "1px solid #e5e7eb",
                  display: { md: "none", lg: "none"}
                }}
              >
                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={handleViewChange}
                  size="small"
                  sx={{
                    backgroundColor: "#f3f4f6",
                    borderRadius: 2,
                    padding: "1px",
                    "& .MuiToggleButton-root": {
                      border: "none",
                      borderRadius: 1.5,
                      px: 0.75,
                      py: 0.5,
                      minWidth: 40,
                      maxWidth: 50,
                      height: 28,
                      fontSize: "0.7rem",
                      "&.Mui-selected": { backgroundColor: "#3b82f6", color: "#fff" },
                      "& .MuiSvgIcon-root": {
                        fontSize: "0.875rem"
                      }
                    },
                  }}
                >
                  <ToggleButton value="list">
                    <ViewList />
                  </ToggleButton>
                  <ToggleButton value="grid">
                    <ViewModule />
                  </ToggleButton>
                </ToggleButtonGroup>
              </Paper>

              {/* Desktop Toggle View Button - Hidden on mobile and md, shown on lg */}
              <Paper
                elevation={1}
                sx={{
                  backgroundColor: "white",
                  borderRadius: 2,
                  p: 0.1,
                  border: "1px solid #e5e7eb",
                  display: { md: "none", lg: "block" }
                }}
              >
                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={handleViewChange}
                  size="small"
                  sx={{
                    backgroundColor: "#f3f4f6",
                    borderRadius: 2,
                    padding: "2px",
                    "& .MuiToggleButton-root": {
                      border: "none",
                      borderRadius: 1.5,
                      px: { xs: 1, sm: 1.25, md: 1.5 },
                      py: { xs: 0.45, sm: 0.55, md: 0.65 },
                      minWidth: { xs: 50, sm: 58, md: 68 },
                      fontSize: { xs: "0.7rem", sm: "0.75rem", md: "0.8rem" },
                      "&.Mui-selected": { backgroundColor: "#3b82f6", color: "#fff" },
                    },
                  }}
                >
                  <ToggleButton value="list">
                    <ViewList />
                  </ToggleButton>
                  <ToggleButton value="grid">
                    <ViewModule />
                  </ToggleButton>
                </ToggleButtonGroup>
              </Paper>

              {/* Upload Button - Right position on mobile */}
              <Button 
                variant="contained" 
                startIcon={<CloudUpload />} 
                onClick={openUploadDialog}
                sx={{
                  backgroundColor: "#1976d2",
                  fontSize: { md: "0.75rem", lg: "0.875rem" },
                  px: { md: 1.5, lg: 2 },
                  py: { md: 0.4, lg: 0.5 },
                  minWidth: { md: "auto", lg: "auto" },
                  maxWidth: { md: "none", lg: "none" },
                  height: { md: 28, lg: 32 },
                  flex: { md: "none", lg: "none" },
                  "&:hover": {
                    backgroundColor: "#1565c0",
                  },
                  '& .MuiButton-startIcon': {
                    marginRight: { md: 0.4, lg: 0.5 },
                    '& > *:nth-of-type(1)': {
                      fontSize: { md: "0.9rem", lg: "1rem" }
                    }
                  }
                }}
              >
                Upload
              </Button>
            </Box>

          </Box>
        </Box>


        {/* Horizontal Divider - Hidden on mobile */}
        <Box
          sx={{
            width: "100%",
            height: "1px",
            backgroundColor: "#e5e7eb",
            my: 2,
            display: { xs: "none", md: "block" }
          }}
        />

        {/* Info row */}
        <Box 
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: { xs: 1, md: 0 }
          }}
        >
          {/* Left side - Image count and Last updated */}
          <Box 
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              gap: { xs: 0.25, sm: 2 },
              width: { xs: "100%", md: "auto" }
            }}
          >
            {/* Mobile: Row with Image count and Viewing categories side by side */}
            <Box
              sx={{
                display: { xs: "flex", md: "inline-flex" },
                alignItems: "center",
                justifyContent: { xs: "flex-start", md: "flex-start" },
                gap: { xs: 1, md: 0 },
                width: { xs: "100%", md: "auto" }
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#e3f2fd",
                  border: "1px solid #1976d2",
                  borderRadius: 3.5,
                  px: 1,
                  py: 0.5,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: "80px"
                }}
              >
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "#1976d2",
                    fontWeight: 500,
                    fontSize: { xs: "0.65rem", md: "0.7rem", lg: "0.875rem" }
                  }}
                >
                  HR Gallery
                </Typography>
              </Box>

              {/* Last updated text just to the right of Image count for sm view only */}
              <Typography 
                variant="body2" 
                color="text.secondary"
                sx={{ 
                  display: { xs: "none", sm: "block", md: "none" },
                  fontSize: "0.65rem",
                  textAlign: "left",
                  marginLeft: 1,
                  marginRight: 0
                }}
              >
                Last updated: {getLastUpdated()}
              </Typography>

              {/* Mobile: Viewing categories text positioned to the right but moved a little left */}
              <Typography 
                variant="body2" 
                color="text.secondary" 
                sx={{ 
                  display: { xs: "block", md: "none" },
                  fontSize: "0.65rem",
                  textAlign: "right",
                  marginLeft: { xs: "auto", md: 0 },
                  marginRight: { xs: 0, sm: 1, md: 0 }
                }}
              >
                {selectedFilter === "All" && searchQuery === "" 
                  ? "Viewing all categories" 
                  : selectedFilter !== "All" && searchQuery === ""
                  ? `Viewing ${selectedFilter} category`
                  : searchQuery !== "" && selectedFilter === "All"
                  ? `Search results for "${searchQuery}"`
                  : `Search results for "${searchQuery}" in ${selectedFilter}`
                }
              </Typography>
            </Box>

            {/* Last updated text for mobile and desktop */}
            <Typography 
              variant="body2" 
              color="text.secondary"
              sx={{ 
                display: { xs: "block", sm: "none", md: "block" },
                fontSize: { xs: "0.65rem", md: "0.7rem", lg: "0.875rem" }
              }}
            >
              Last updated: {getLastUpdated()}
            </Typography>
          </Box>

          {/* Desktop - Viewing categories text (desktop only) */}
          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              display: { xs: "none", md: "block" },
              marginLeft: { xs: 110, md: 50, lg: 60, xl: 110 },
              fontSize: { xs: "0.875rem", md: "0.7rem", lg: "0.875rem" },
              textAlign: "right"
            }}
          >
            {selectedFilter === "All" && searchQuery === "" 
              ? "Viewing all categories" 
              : selectedFilter !== "All" && searchQuery === ""
              ? `Viewing ${selectedFilter} category`
              : searchQuery !== "" && selectedFilter === "All"
              ? `Search results for "${searchQuery}"`
              : `Search results for "${searchQuery}" in ${selectedFilter}`
            }
          </Typography>
        </Box>
      </Paper>

      {/* Filter Menu */}
      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={closeFilterMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 150,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            border: '1px solid #e5e7eb',
            borderRadius: 2
          }
        }}
      >
        {categories.map((category) => (
          <MenuItem
            key={category}
            onClick={() => handleFilterSelect(category)}
            sx={{
              fontSize: '0.875rem',
              py: 1.5,
              px: 2,
              '&:hover': {
                backgroundColor: '#f3f4f6'
              },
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

      {/* Infinite Scroll Gallery Content */}
      {viewMode === "list" ? (
        <InfiniteScrollList
          images={images}
          category={selectedFilter}
          searchQuery={searchQuery}
          onImageClick={openImageDialog}
          onMenuClick={openMenu}
        />
      ) : (
        <InfiniteScrollGrid
          images={images}
          category={selectedFilter}
          searchQuery={searchQuery}
          onImageClick={openImageDialog}
          onMenuClick={openMenu}
        />
      )}

      {/* Popup Menu for dots */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={closeMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem
          onClick={() => {
            if (menuImageIndex !== null) {
              openImageDialog(menuImageIndex);
            }
            closeMenu();
          }}
        >
          View Details
        </MenuItem>
        <MenuItem
          onClick={async () => {
            if (menuImageData) {
              const img = menuImageData;
              try {
                // For blob URLs or data URLs, we can download directly
                if (img.src.startsWith('blob:') || img.src.startsWith('data:')) {
                  const link = document.createElement("a");
                  link.href = img.src;
                  link.download = `${img.title || "image"}.jpg`;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } else {
                  // For external URLs, fetch and download
                  const response = await fetch(img.src);
                  const blob = await response.blob();
                  const url = window.URL.createObjectURL(blob);
                  const link = document.createElement("a");
                  link.href = url;
                  link.download = `${img.title || "image"}.jpg`;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  window.URL.revokeObjectURL(url);
                }
              } catch (error) {
                console.error("Download failed:", error);
                // Fallback to opening in new tab
                window.open(img.src, '_blank');
              }
            }
            closeMenu();
          }}
        >
          Download
        </MenuItem>
      </Menu>

      {/* Image Details Dialog */}
      <ImageDetailsDialog
        key={selectedImageIndex ?? "no-selection"}
        open={imageDialogOpen}
        onClose={closeImageDialog}
        images={filteredImages}
        startIndex={getDialogStartIndex()}
        cardImages={selectedImageIndex !== null ? getCardImages(selectedImageIndex) : null}
      />

      {/* Upload Dialog */}
      <UploadDialog 
        open={uploadDialogOpen} 
        onClose={closeUploadDialog} 
        onUpload={handleImageUpload}
      />
    </Box>
  );
}
