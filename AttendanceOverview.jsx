import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button
} from '@mui/material';
import DashboardView from '../../../components/DashboardView';
import AttendanceTableView from './AttendanceTableView';
import AttendanceCalendarView from './AttendanceCalendarView';
import TeamAttendanceView from './TeamAttendanceView';

// Import data
import { attendanceViewOptions } from '../../../data/attendanceOverviewData';

/**
 * AttendanceOverview Component
 * Combines the attendance view options display with navigation and content rendering
 */
const AttendanceOverview = () => {
  const [activeAttendanceView, setActiveAttendanceView] = useState('dashboard');



  return (
    <Box sx={{ 
      width: { 
        xs: '100%', 
        sm: '100%', 
        md: '100%', 
        lg: '1200px', 
        xl: '1321px' 
      }, 
      marginLeft: { 
        xs: '-10px', 
        sm: '-10px', 
        md: '-10px', 
        lg: '-20px', 
        xl: '-35px' 
      },
      overflow: 'hidden'
    }}>
      {/* Attendance View Options Display */}
      <Box sx={{ px: { xs: 1, sm: 2, md: 3 }, mb: { xs: 3, sm: 4, md: 6 } }}>
        <Card 
          sx={{ 
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden'
          }}
        >
          <CardContent sx={{ p: 3 }}>
            {/* Header */}
            <Box sx={{ mb: 2 }}>
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 600,
                  color: '#374151',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  fontSize: { xs: '0.85rem', sm: '1.1rem', md: '1.2rem', lg: '1.3rem' }
                }}
              >
                🕐 Attendance View Options
              </Typography>
            </Box>

            {/* View Options Grid - Responsive Layout */}
            <Grid container spacing={2} sx={{ mb: 2 }}>
              {attendanceViewOptions.map((option) => (
                <Grid 
                  item 
                  xs={12}
                  sm={12}
                  md={6} 
                  key={option.id}
                >
                  <Box 
                    sx={{ 
                      textAlign: 'center',
                      p: 1.5,
                      backgroundColor: '#ffffff',
                      border: '1px solid #e5e7eb',
                      height: '100%',
                      minHeight: '120px',
                      minWidth: { 
                        xs: '220px', 
                        sm: '480px', 
                        md: '320px', 
                        lg: '263px',
                        xl: '293px'
                      },
                      maxWidth: { 
                        xs: '220px', 
                        sm: '100%', 
                        md: '400px', 
                        lg: '350px',
                        xl: '400px'
                      },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderRadius: 2
                    }}
                  >
                    <Box>
                      <Box 
                        sx={{ 
                          width: 50,
                          height: 50,
                          mx: 'auto',
                          mb: 1.5,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#eff6ff',
                          borderRadius: '50%',
                          fontSize: '24px'
                        }}
                      >
                        {option.icon}
                      </Box>
                      
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          fontWeight: 600,
                          color: '#374151',
                          mb: 1,
                          fontSize: { xs: '0.65rem', sm: '0.8rem', md: '0.85rem', lg: '0.9rem' }
                        }}
                      >
                        {option.title}
                      </Typography>
                    </Box>
                    
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: '#6b7280',
                        lineHeight: 1.4,
                        fontSize: { xs: '0.55rem', sm: '0.7rem', md: '0.75rem', lg: '0.8rem' }
                      }}
                    >
                      {option.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Box>

      {/* Attendance View Navigation Buttons */}
      <Box sx={{ px: { xs: 1, sm: 2, md: 3 }, mb: { xs: 2, sm: 3, md: 4 } }}>
        <Card 
          sx={{ 
            backgroundColor: '#f5f5f5',
            border: '1px solid #e2e8f0',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            '& .MuiCardContent-root:last-child': { pb: 0 }
          }}
        >
          <CardContent sx={{ px: 0.5, pt: 0.5, pb: 1.5 }}>
            <Grid 
              container 
              spacing={0.5}
              sx={{
                width: '100%',
                mt: 0,
                mb: 0.5
              }}
            >
              {attendanceViewOptions.map((option) => {
                const isActive = activeAttendanceView === option.id;
                return (
                  <Grid item xs={6} sm={6} md={3} lg={3} key={option.id}>
                    <Button
                      fullWidth
                      variant={isActive ? 'contained' : 'outlined'}
                      startIcon={<span style={{ fontSize: '18px' }}>{option.icon}</span>}
                      onClick={() => setActiveAttendanceView(option.id)}
                      sx={{
                        borderRadius: 0,
                        py: 0.5,
                        textTransform: 'none',
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        minWidth: { xs: '120px', sm: '110px', md: '170px', lg: '280px', xl: '312px' },
                        maxWidth: { xs: '120px', sm: '120px', md: '170px', lg: '100%', xl: '100%' },
                        backgroundColor: isActive ? '#ffffff' : '#f5f5f5',
                        borderColor: '#e5e7eb',
                        color: isActive ? '#000000' : '#6b7280',
                        border: '1px solid #e5e7eb',
                        minHeight: '32px',
                        '&:hover': {
                          backgroundColor: isActive ? '#ffffff' : '#e5e5e5',
                          borderColor: '#d1d5db'
                        },
                        '&:focus': {
                          outline: 'none',
                          boxShadow: 'none'
                        },
                        '&:focus-visible': {
                          outline: 'none',
                          boxShadow: 'none'
                        }
                      }}
                    >
                      {option.title}
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </CardContent>
        </Card>
      </Box>

      {/* Content Display Area */}
      <Box sx={{ px: { xs: 1, sm: 2, md: 3 }, pb: { xs: 2, sm: 3, md: 4 } }}>
        {activeAttendanceView === 'dashboard' ? (
          <DashboardView />
        ) : activeAttendanceView === 'calendar' ? (
          <AttendanceCalendarView />
        ) : activeAttendanceView === 'table' ? (
          <AttendanceTableView />
        ) : activeAttendanceView === 'team' ? (
          <TeamAttendanceView />
        ) : (
          <Card sx={{ p: 6, textAlign: 'center', backgroundColor: '#fafafa', borderRadius: 3 }}>
            <Typography variant="h6" sx={{ color: '#64748b', mb: 2 }}>
              Select a view above
            </Typography>
            <Typography variant="body1" sx={{ color: '#94a3b8' }}>
              Click on any view button to see the corresponding content
            </Typography>
          </Card>
        )}
      </Box>
    </Box>
  );
};

export default AttendanceOverview; 