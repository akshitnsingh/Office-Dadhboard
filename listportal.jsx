import React, { useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
} from "@mui/material";
import {
  Visibility,
  MoreHoriz,
  Person,
  CalendarToday,
  Download,
} from "@mui/icons-material";
import ImageDetailsDialog from "./ImageDetailsDialog.jsx";

export default function ListPortal({ images: filteredImages = [] }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  // Menu state
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuImageIndex, setMenuImageIndex] = useState(null);
  const menuOpen = Boolean(anchorEl);

  const openDialog = (index) => {
    setSelectedImageIndex(index);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setSelectedImageIndex(null);
  };

  const handleMenuClick = (event, index) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setMenuImageIndex(index);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuImageIndex(null);
  };

  // Map images to expected format for ImageDetailsDialog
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

  return (
    <>
      {filteredImages.length === 0 ? (
        <Box 
          sx={{ 
            textAlign: "center", 
            py: 8,
            bgcolor: "white",
            borderRadius: 2,
            boxShadow: 1
          }}
        >
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No images found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search terms or filters
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={{ xs: 2, md: 3 }}>
          {filteredImages.map((img, index) => (
           <Grid item xs={12} sm={8} md={6} key={img.id}>
             <Card
               sx={{
                 borderRadius: 2,
                 overflow: "hidden",
                 minWidth: { xs: "303px",sm: "567px", md: "780px", lg: "1215px", xl: "1300px" },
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
              onClick={() => openDialog(index)} // open dialog on card click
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
                  {/* Eye Icon → open details dialog */}
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDialog(index);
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

                  {/* Horizontal three-dot menu */}
                  <IconButton
                    size="small"
                    onClick={(e) => handleMenuClick(e, index)}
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
      )}

      {/* Popup Menu */}
      <Menu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem
          onClick={async () => {
            if (menuImageIndex !== null) {
              const img = filteredImages[menuImageIndex];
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
            handleMenuClose();
          }}
        >
          <ListItemIcon>
            <Download fontSize="small" />
          </ListItemIcon>
          Download
        </MenuItem>

        <MenuItem
          onClick={() => {
            if (menuImageIndex !== null) openDialog(menuImageIndex);
            handleMenuClose();
          }}
        >
          <ListItemIcon>
            <Visibility fontSize="small" />
          </ListItemIcon>
          View Details
        </MenuItem>
      </Menu>

      {/* Image Details Dialog */}
      <ImageDetailsDialog
        key={selectedImageIndex ?? "no-selection"}
        open={dialogOpen}
        onClose={closeDialog}
        images={dialogImages}
        startIndex={selectedImageIndex ?? 0}
        cardImages={selectedImageIndex !== null ? getCardImages(selectedImageIndex) : null}
      />
    </>
  );
}
