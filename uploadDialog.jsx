import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  IconButton,
  TextField,
  MenuItem,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Close";

export default function UploadDialog({ open, onClose, onUpload }) {
  const [files, setFiles] = useState([]);
  const [validationErrors, setValidationErrors] = useState({});

  const handleDrop = (e) => {
    e.preventDefault();
    const newFiles = Array.from(e.dataTransfer.files);
    addFiles(newFiles);
  };

  const handleSelect = (e) => {
    const newFiles = Array.from(e.target.files);
    addFiles(newFiles);
  };

  const addFiles = (newFiles) => {
    const maxFiles = 6;
    const currentFileCount = files.length;
    const availableSlots = maxFiles - currentFileCount;
    
    if (availableSlots <= 0) {
      alert(`Maximum ${maxFiles} images allowed. Please remove some images before adding new ones.`);
      return;
    }
    
    const filesToAdd = newFiles.slice(0, availableSlots);
    
    if (newFiles.length > availableSlots) {
      alert(`Only ${availableSlots} more image(s) can be added. ${newFiles.length - availableSlots} image(s) were skipped.`);
    }
    
    const mapped = filesToAdd.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      title: "",
      category: "",
      description: "",
    }));
    setFiles((prev) => [...prev, ...mapped]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...files];
    updated[index][field] = value;
    setFiles(updated);
    
    // Clear validation error for this field when user starts typing
    if (validationErrors[index] && validationErrors[index][field]) {
      const newErrors = { ...validationErrors };
      delete newErrors[index][field];
      if (Object.keys(newErrors[index]).length === 0) {
        delete newErrors[index];
      }
      setValidationErrors(newErrors);
    }
  };

  const handleRemove = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAllData = () => {
    // Clean up object URLs to prevent memory leaks
    files.forEach(file => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });
    setFiles([]);
    setValidationErrors({});
  };

  const validateFiles = () => {
    const errors = {};
    let isValid = true;

    files.forEach((file, index) => {
      const fileErrors = {};
      
      if (!file.title || file.title.trim() === '') {
        fileErrors.title = 'Title is required';
        isValid = false;
      }
      
      if (!file.category || file.category.trim() === '') {
        fileErrors.category = 'Category is required';
        isValid = false;
      }
      
      if (!file.description || file.description.trim() === '') {
        fileErrors.description = 'Description is required';
        isValid = false;
      }

      if (Object.keys(fileErrors).length > 0) {
        errors[index] = fileErrors;
      }
    });

    setValidationErrors(errors);
    return isValid;
  };

  const handleClose = () => {
    clearAllData();
    onClose();
  };

  const handleUpload = () => {
    if (validateFiles()) {
      console.log("Uploading:", files);
      
      // Call the upload handler with the files data
      if (onUpload) {
        onUpload(files);
      }
      
      clearAllData();
      onClose();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="md" 
      fullWidth
      sx={{
        '& .MuiDialog-paper': {
          height: files.length > 0 ? '80vh' : 'auto',
          display: 'flex',
          flexDirection: 'column',
          // XS view specific styling
          width: { xs: '95vw', sm: 'auto' },
          minWidth: { xs: '95vw', sm: '600px', md: '800px', lg: '900px', xl: '1000px' },
          maxWidth: { xs: '95vw', sm: '600px', md: '800px', lg: '900px', xl: '1000px' },
          margin: { xs: '16px', sm: 'auto' },
          maxHeight: { xs: '90vh', sm: files.length > 0 ? '600px' : '400px' }
        }
      }}
    >
      {/* Fixed Title with close button */}
      <DialogTitle sx={{ m: 0, p: 2, flexShrink: 0 }}>
        {files.length > 0 ? `Images to Upload (${files.length})` : 'Upload Images'}
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Scrollable content area with dropzone */}
      <DialogContent 
        sx={{ 
          flex: files.length > 0 ? 1 : 'none', 
          overflow: files.length > 0 ? 'auto' : 'visible', 
          px: 3, 
          py: 2,
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
          },
          '&::-webkit-scrollbar-thumb': {
            background: '#c1c1c1',
            borderRadius: '3px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            background: '#a8a8a8',
          },
        }}
      >
        {/* Dropzone area (now scrollable) */}
        <Box
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          sx={{
            border: "2px dashed #ccc",
            borderRadius: 2,
            textAlign: "center",
            height: 200, // fixed height
            cursor: "pointer",
            bgcolor: "#fafafa",
            mb: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            transition: "border-color 0.3s ease, background-color 0.3s ease",
            "&:hover": {
              borderColor: "#1976d2",
              bgcolor: "#f3f8ff",
            },
          }}
        >
        <CloudUploadIcon sx={{ fontSize: 48, color: "gray", mb: 1 }} />
        <Typography variant="body1" color="text.secondary">
          Drag and drop images or click to select
        </Typography>
        
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
          {files.length}/6 images selected
        </Typography>

        <Button
          variant="outlined"
          component="label"
          disabled={files.length >= 6}
          sx={{ 
            mt: 2, 
            textTransform: "none",
            "&:disabled": {
              opacity: 0.6
            }
          }}
        >
          Select Images
          <input
            type="file"
            hidden
            multiple
            accept="image/*"
            onChange={handleSelect}
          />
        </Button>
        </Box>

        {/* Uploaded images */}
        {files.length > 0 && (
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>
              Images to Upload ({files.length})
            </Typography>

            {files.map((file, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "center", sm: "flex-start" },
                  gap: { xs: 2, sm: 2 },
                  mb: 2,
                  p: { xs: 1.5, sm: 2 },
                  border: "1px solid #e0e0e0",
                  borderRadius: 2,
                }}
              >
                {/* Thumbnail */}
                <Box sx={{ position: "relative" }}>
                  <img
                    src={file.preview}
                    alt="preview"
                    width={80}
                    height={80}
                    style={{
                      borderRadius: 4,
                      objectFit: "cover",
                    }}
                  />
                  {/* Remove Button positioned on image for xs */}
                  <IconButton
                    onClick={() => handleRemove(index)}
                    sx={{ 
                      color: "red",
                      position: "absolute",
                      top: -8,
                      right: -8,
                      backgroundColor: "white",
                      border: "1px solid #e0e0e0",
                      display: { xs: "flex", sm: "none" },
                      width: 24,
                      height: 24,
                      "&:hover": {
                        backgroundColor: "#f5f5f5"
                      }
                    }}
                  >
                    <DeleteIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>

                {/* Inputs */}
                <Box flex={1} sx={{ width: { xs: "100%", sm: "auto" } }}>
                  <TextField
                    label="Title *"
                    fullWidth
                    value={file.title}
                    onChange={(e) =>
                      handleChange(index, "title", e.target.value)
                    }
                    error={validationErrors[index]?.title ? true : false}
                    helperText={validationErrors[index]?.title}
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    select
                    label="Category *"
                    fullWidth
                    value={file.category}
                    onChange={(e) =>
                      handleChange(index, "category", e.target.value)
                    }
                    error={validationErrors[index]?.category ? true : false}
                    helperText={validationErrors[index]?.category}
                    sx={{ mb: 2 }}
                  >
                    <MenuItem value="Marketing">Marketing</MenuItem>
                    <MenuItem value="Events">Events</MenuItem>
                    <MenuItem value="Profiles">Profiles</MenuItem>
                    <MenuItem value="Training">Training</MenuItem>
                    <MenuItem value="Workplace">Workplace</MenuItem>
                  </TextField>
                  <TextField
                    label="Description *"
                    fullWidth
                    multiline
                    rows={2}
                    value={file.description}
                    onChange={(e) =>
                      handleChange(index, "description", e.target.value)
                    }
                    error={validationErrors[index]?.description ? true : false}
                    helperText={validationErrors[index]?.description}
                  />
                </Box>

                {/* Remove Button - Hidden on xs, shown on sm+ */}
                <IconButton
                  onClick={() => handleRemove(index)}
                  sx={{ 
                    color: "red",
                    display: { xs: "none", sm: "flex" }
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
          </Box>
        )}
      </DialogContent>

      {/* Fixed Actions at bottom */}
      <DialogActions sx={{ flexShrink: 0, p: 2, justifyContent: 'space-between' }}>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>
        <Button
          variant="contained"
          disabled={files.length === 0}
          onClick={handleUpload}
          sx={{
            backgroundColor: "#1976d2",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
            "&:disabled": {
              backgroundColor: "#e0e0e0",
              color: "#9e9e9e"
            }
          }}
        >
          Upload {files.length} Image{files.length > 1 ? "s" : ""}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
