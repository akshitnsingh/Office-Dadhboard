import React from 'react';
import { Box, Typography } from '@mui/material';
import AttendanceOverview from './components/AttendanceOverview';

/**
 * AttendanceManagement Component
 * Main page for attendance management showing the overview with view options
 */
const AttendanceManagement = () => {
  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ 
          fontWeight: 700, 
          color: '#1e293b',
          mb: 1,
          fontSize: { xs: '1rem', sm: '1.7rem', md: '2.1rem', lg: '2.3rem' }
        }}>
          Attendance Management
        </Typography>
        <Typography variant="h6" sx={{ 
          color: '#64748b',
          fontWeight: 400,
          fontSize: { xs: '0.775rem', sm: '1rem', md: '1.025rem', lg: '1.15rem' }
        }}>
          Monitor and track employee attendance with real-time insights and comprehensive reporting
        </Typography>
      </Box>

      {/* Main Content - Attendance Overview */}
      <AttendanceOverview />
    </Box>
  );
};

export default AttendanceManagement; 