import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";

export default function ImageDetailsDialog({ open, onClose, images, startIndex, cardImages = null }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex || 0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0); // For navigating within a single card's images
  const [zoom, setZoom] = useState(1);

  // Get current card's images dynamically
  const getCurrentCardImages = () => {
    const currentCard = images[currentIndex];
    if (currentCard && currentCard.images && currentCard.images.length > 1) {
      return currentCard.images.map((cardImg) => ({
        id: cardImg.id,
        url: cardImg.src,
        title: cardImg.title,
        category: currentCard.category,
        description: cardImg.description || cardImg.title || "",
        uploader: currentCard.name || "",
        uploadDate: currentCard.date || "",
        fileSize: currentCard.size || "",
      }));
    }
    return null;
  };

  // Determine if we're viewing images from a single card with multiple images
  const currentCardImages = getCurrentCardImages();
  const isViewingCardImages = currentCardImages && currentCardImages.length > 1;
  
  // Handle both original data format and mapped format
  const getCurrentImage = () => {
    if (isViewingCardImages) {
      return currentCardImages[currentImageIndex];
    } else {
      const currentCard = images[currentIndex];
      // If it's the original format, map it to dialog format
      if (currentCard && currentCard.src) {
        return {
          id: currentCard.id,
          url: currentCard.src,
          title: currentCard.title,
          category: currentCard.category,
          description: currentCard.description || currentCard.title || "",
          uploader: currentCard.name || "",
          uploadDate: currentCard.date || "",
          fileSize: currentCard.size || "",
        };
      }
      // If it's already in dialog format
      return currentCard;
    }
  };
  
  const currentImage = getCurrentImage();



  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.25, 3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.25, 0.5));

  if (!currentImage) return null;

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="lg"
      fullWidth
      sx={{
        '& .MuiDialog-paper': {
          width: { xs: '95vw', sm: '90vw' },
          maxWidth: { xs: '95vw', sm: '1200px' },
          height: { xs: '95vh', sm: '80vh' },
          maxHeight: { xs: '95vh', sm: '800px' },
          margin: { xs: '8px', sm: 'auto' }
        }
      }}
    >
      {/* Close button */}
      <IconButton
        onClick={onClose}
        sx={{ position: "absolute", top: 10, right: 10, color: "black", zIndex: 10 }}
      >
        <CloseIcon />
      </IconButton>

      {/* Navigation Mode Indicator */}
      {isViewingCardImages && (
        <Box
          sx={{
            position: "absolute",
            top: 10,
            left: 10,
            bgcolor: "#1976d2",
            color: "white",
            px: 2,
            py: 1,
            borderRadius: 1,
            fontSize: "0.75rem",
            fontWeight: 500,
            zIndex: 10,
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          Image {currentImageIndex + 1} of {currentCardImages.length}
        </Box>
      )}

      <Box sx={{ 
        display: "flex", 
        flexDirection: { xs: "column", sm: "row" },
        height: "100%", 
        bgcolor: "#f9f9fb" 
      }}>
        {/* Left: Image with controls */}
        <Box
          sx={{
            flex: { xs: 0, sm: 3 },
            display: { xs: "none", sm: "flex" },
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            bgcolor: "white",
            overflow: "hidden", // Prevent image from going outside container
            minHeight: { xs: "40vh", sm: "auto" }
          }}
        >
           {/* Card Navigation - Prev Button (for changing between different cards) */}
           {currentIndex > 0 && (
             <IconButton
               onClick={() => {
                 const newIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1;
                 setCurrentIndex(newIndex);
                 setCurrentImageIndex(0);
                 setZoom(1);
               }}
               sx={{
                 position: "absolute",
                 left: 16,
                 top: "50%",
                 transform: "translateY(-50%)",
                 bgcolor: "white",
                 zIndex: 20,
                 boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                 "&:hover": { bgcolor: "#eee" },
               }}
             >
               <ArrowBackIosNewIcon />
             </IconButton>
           )}

           {/* Image Navigation - Prev Button (for changing images within same card) */}
           {isViewingCardImages && (
             <IconButton
               onClick={() => {
                 setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : currentCardImages.length - 1));
                 setZoom(1);
               }}
               sx={{
                 position: "absolute",
                 left: 16,
                 top: "30%",
                 transform: "translateY(-50%)",
                 bgcolor: "#1976d2",
                 color: "white",
                 zIndex: 20,
                 boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                 "&:hover": { bgcolor: "#1565c0" },
               }}
             >
               <ArrowBackIosNewIcon />
             </IconButton>
           )}

          {/* Image */}
          <img
            src={currentImage.url}
            alt={currentImage.title}
            style={{
              maxHeight: "85%",
              maxWidth: "85%",
              objectFit: "contain",
              transform: `scale(${zoom})`,
              transition: "transform 0.2s ease",
            }}
          />

           {/* Card Navigation - Next Button (for changing between different cards) */}
           {currentIndex < images.length - 1 && (
             <IconButton
               onClick={() => {
                 const newIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
                 setCurrentIndex(newIndex);
                 setCurrentImageIndex(0);
                 setZoom(1);
               }}
               sx={{
                 position: "absolute",
                 right: 16,
                 top: "50%",
                 transform: "translateY(-50%)",
                 bgcolor: "white",
                 zIndex: 20,
                 boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                 "&:hover": { bgcolor: "#eee" },
               }}
             >
               <ArrowForwardIosIcon />
             </IconButton>
           )}

           {/* Image Navigation - Next Button (for changing images within same card) */}
           {isViewingCardImages && (
             <IconButton
               onClick={() => {
                 setCurrentImageIndex((prev) => (prev < currentCardImages.length - 1 ? prev + 1 : 0));
                 setZoom(1);
               }}
               sx={{
                 position: "absolute",
                 right: 16,
                 top: "30%",
                 transform: "translateY(-50%)",
                 bgcolor: "#1976d2",
                 color: "white",
                 zIndex: 20,
                 boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                 "&:hover": { bgcolor: "#1565c0" },
               }}
             >
               <ArrowForwardIosIcon />
             </IconButton>
           )}

          {/* Zoom Controls */}
          <Box
            sx={{
              position: "absolute",
              bottom: 16,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {/* Zoom Out Button */}
            <Box
              sx={{
                bgcolor: "white",
                borderRadius: 2,
                p: 1,
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                cursor: "pointer",
                "&:hover": {
                  bgcolor: "#f5f5f5"
                }
              }}
              onClick={handleZoomOut}
            >
              <ZoomOutIcon sx={{ color: "#374151", fontSize: 20 }} />
            </Box>

            {/* Zoom Level Indicator */}
            <Box
              sx={{
                bgcolor: "white",
                borderRadius: 2,
                px: 2,
                py: 1,
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                minWidth: "60px",
                textAlign: "center"
              }}
            >
              <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500 }}>
                {Math.round(zoom * 100)}%
              </Typography>
            </Box>

            {/* Zoom In Button */}
            <Box
              sx={{
                bgcolor: "white",
                borderRadius: 2,
                p: 1,
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                cursor: "pointer",
                "&:hover": {
                  bgcolor: "#f5f5f5"
                }
              }}
              onClick={handleZoomIn}
            >
              <ZoomInIcon sx={{ color: "#374151", fontSize: 20 }} />
            </Box>
          </Box>
        </Box>

        {/* Right: Details Panel */}
        <Box
          sx={{
            flex: { xs: 1, sm: 1 },
            p: { xs: 2, sm: 3 },
            bgcolor: "white",
            borderLeft: { xs: "none", sm: "1px solid #e0e0e0" },
            borderTop: { xs: "none", sm: "none" },
            display: "flex",
            flexDirection: "column",
            minWidth: { xs: "auto", sm: "320px" },
            maxWidth: { xs: "100%", sm: "400px" },
            overflow: "auto"
          }}
        >
          <Typography variant="subtitle1" gutterBottom sx={{ 
            fontWeight: 600, 
            mb: { xs: 0.5, sm: 1 }, 
            color: "#374151", 
            fontSize: { xs: "0.75rem", sm: "0.875rem" } 
          }}>
            Image Details
          </Typography>
          
          <Box
            sx={{
              width: "100%",
              height: "1px",
              backgroundColor: "#e5e7eb",
              mb: { xs: 1.5, sm: 2 }
            }}
          />
          
          <Typography variant="h6" gutterBottom sx={{ 
            fontWeight: 600, 
            mb: { xs: 1.5, sm: 2 }, 
            color: "#111827",
            fontSize: { xs: "1rem", sm: "1.25rem" }
          }}>
            {currentImage.title}
          </Typography>
          <Chip 
            label={currentImage.category} 
            color="primary" 
            variant="outlined" 
            sx={{ 
              mb: { xs: 2, sm: 3 },
              alignSelf: "flex-start",
              borderColor: "#1976d2",
              color: "#1976d2",
              fontSize: { xs: "0.7rem", sm: "0.75rem" },
              height: { xs: 24, sm: 32 }
            }} 
          />

          <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ 
            fontWeight: 600, 
            mb: { xs: 0.5, sm: 1 },
            fontSize: { xs: "0.75rem", sm: "0.875rem" }
          }}>
            Description
          </Typography>
          <Typography variant="body2" sx={{ 
            mb: { xs: 2, sm: 3 }, 
            lineHeight: 1.5,
            fontSize: { xs: "0.75rem", sm: "0.875rem" }
          }}>
            {currentImage.description}
          </Typography>

          <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ 
            fontWeight: 600, 
            mb: { xs: 1.5, sm: 2 },
            fontSize: { xs: "0.75rem", sm: "0.875rem" }
          }}>
            Details
          </Typography>
          <Box sx={{ 
            display: "flex", 
            flexDirection: "column", 
            gap: { xs: 1, sm: 1.5 }, 
            mb: { xs: 2, sm: 3 } 
          }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="body2" sx={{ 
                color: "#6b7280",
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                Uploader
              </Typography>
              <Typography variant="body2" sx={{ 
                color: "#111827", 
                fontWeight: 500,
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                {currentImage.uploader}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="body2" sx={{ 
                color: "#6b7280",
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                Upload Date
              </Typography>
              <Typography variant="body2" sx={{ 
                color: "#111827", 
                fontWeight: 500,
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                {currentImage.uploadDate}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="body2" sx={{ 
                color: "#6b7280",
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                File Size
              </Typography>
              <Typography variant="body2" sx={{ 
                color: "#111827", 
                fontWeight: 500,
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                {currentImage.fileSize}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="body2" sx={{ 
                color: "#6b7280",
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                Image ID
              </Typography>
              <Typography variant="body2" sx={{ 
                color: "#111827", 
                fontWeight: 500,
                fontSize: { xs: "0.7rem", sm: "0.875rem" }
              }}>
                {currentImage.id}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              width: "100%",
              height: "1px",
              backgroundColor: "#e5e7eb",
              mb: 2
            }}
          />

          <Box sx={{ 
            mt: "auto", 
            display: "flex", 
            flexDirection: "column", 
            gap: { xs: 1.5, sm: 2 } 
          }}>
            <Button 
              variant="contained" 
              color="primary"
              fullWidth
              sx={{ 
                py: { xs: 1.25, sm: 1.5 },
                textTransform: "none",
                fontWeight: 500,
                fontSize: { xs: "0.75rem", sm: "0.875rem" }
              }}
              onClick={async () => {
                try {
                  // Fetch the image
                  const response = await fetch(currentImage.url);
                  const blob = await response.blob();
                  
                  // Create a blob URL
                  const blobUrl = window.URL.createObjectURL(blob);
                  
                  // Create download link
                  const link = document.createElement("a");
                  link.href = blobUrl;
                  link.download = `${currentImage.title || "image"}.jpg`;
                  
                  // Trigger download
                  document.body.appendChild(link);
                  link.click();
                  
                  // Clean up
                  document.body.removeChild(link);
                  window.URL.revokeObjectURL(blobUrl);
                } catch (error) {
                  console.error("Download failed:", error);
                  // Fallback to direct link
                  const link = document.createElement("a");
                  link.href = currentImage.url;
                  link.download = currentImage.title || "image";
                  link.target = "_blank";
                  link.click();
                }
              }}
            >
              Download Image
            </Button>
            <Button 
              variant="outlined" 
              fullWidth
              sx={{ 
                py: { xs: 1.25, sm: 1.5 },
                textTransform: "none",
                fontWeight: 500,
                borderColor: "#d1d5db",
                color: "#374151",
                fontSize: { xs: "0.75rem", sm: "0.875rem" },
                "&:hover": {
                  borderColor: "#9ca3af",
                  backgroundColor: "#f9fafb"
                }
              }}
            >
              Share Link
            </Button>
          </Box>
        </Box>
      </Box>
    </Dialog>
  );
}
