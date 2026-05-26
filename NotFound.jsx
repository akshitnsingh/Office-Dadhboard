import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Home as HomeIcon, ErrorOutline as ErrorIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#f8fafc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
        position: 'relative'
      }}
    >
      {/* Main Content - Centered */}
      <Box
        sx={{
          textAlign: 'center',
          maxWidth: { xs: '90%', sm: '500px', md: '600px' }
        }}
      >
        {/* Error Icon */}
        <ErrorIcon
          sx={{
            fontSize: { xs: 60, sm: 80, md: 100 },
            color: '#ef4444',
            mb: { xs: 2, sm: 2.5, md: 3 },
            opacity: 0.8
          }}
        />

        {/* Error Code */}
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '3rem', sm: '4rem', md: '5rem' },
            fontWeight: 900,
            color: '#1f2937',
            mb: { xs: 1.5, sm: 2, md: 2 },
            lineHeight: 1
          }}
        >
          404
        </Typography>

        {/* Error Title */}
        <Typography
          variant="h4"
          sx={{
            fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.875rem' },
            fontWeight: 700,
            color: '#374151',
            mb: { xs: 1.5, sm: 2, md: 2 }
          }}
        >
          Page Not Found
        </Typography>

        {/* Error Message */}
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: '0.875rem', sm: '1rem', md: '1.125rem' },
            color: '#6b7280',
            lineHeight: 1.6,
            maxWidth: { xs: '300px', sm: '350px', md: '400px' },
            mx: 'auto',
            mb: { xs: 3, sm: 3.5, md: 4 }
          }}
        >
          The page you are looking for doesn't exist or has been moved to a different location.
        </Typography>

        {/* Go to Dashboard Button - Centered */}
        <Button
          variant="outlined"
          startIcon={<HomeIcon />}
          onClick={handleGoToDashboard}
          sx={{
            borderColor: '#3b82f6',
            color: '#3b82f6',
            '&:hover': {
              borderColor: '#2563eb',
              backgroundColor: 'rgba(59, 130, 246, 0.04)'
            },
            '&:focus': {
              outline: 'none',
              boxShadow: 'none'
            },
            '&.Mui-focusVisible': {
              outline: 'none',
              boxShadow: 'none'
            },
            px: { xs: 2, sm: 2.5, md: 3 },
            py: { xs: 1, sm: 1.25, md: 1.5 },
            borderRadius: 2,
            fontWeight: 600,
            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
            '& .MuiButton-startIcon': {
              fontSize: { xs: 16, sm: 18, md: 20 }
            }
          }}
        >
          Go to Dashboard
        </Button>
      </Box>
    </Box>
  );
};

export default NotFound;
