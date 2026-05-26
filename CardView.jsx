
import React, { useState } from 'react';


import { timesheetData as initialTimesheetData } from '../data/timesheetData';


import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Grid
} from '@mui/material';


import {
  Check as CheckIcon,
  Close as CloseIcon,
  LocationOn as LocationIcon,
  Schedule as TimeIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  AccessTime as ClockIcon
} from '@mui/icons-material';

/**
 * CardView Component
 * Displays timesheet entries in a card layout grouped by date
 * Each date section contains multiple cards with employee details and approval actions
 */
const CardView = () => {
  // State to manage timesheet data with approval/decline functionality
  const [timesheetData, setTimesheetData] = useState(initialTimesheetData);

  /**
   * Handle approval of a specific timesheet entry
   * @param {number} id - The ID of the timesheet entry to approve
   */
  const handleApprove = (id) => {
    setTimesheetData(prev => prev.map(entry => 
      entry.id === id ? { ...entry, status: 'approved' } : entry
    ));
  };

  /**
   * Handle decline of a specific timesheet entry
   * @param {number} id - The ID of the timesheet entry to decline
   */
  const handleDecline = (id) => {
    setTimesheetData(prev => prev.map(entry => 
      entry.id === id ? { ...entry, status: 'declined' } : entry
    ));
  };

  /**
   * Generate status chip component based on entry status
   * @param {string} status - The status of the timesheet entry
   * @returns {JSX.Element} Material-UI Chip component with appropriate styling
   */
  const getStatusChip = (status) => {
    // Configuration for different status types with colors and labels
    const statusConfig = {
      approved: { color: 'success', label: 'Approved' },
      declined: { color: 'error', label: 'Declined' },
      pending: { color: 'warning', label: 'Pending' }
    };

    const config = statusConfig[status];
    return (
      <Chip
        label={config.label}
        color={config.color}
        size="small"
        sx={{ fontWeight: 500 }}
      />
    );
  };

  // Group data by date
  const groupedData = timesheetData.reduce((acc, entry) => {
    if (!acc[entry.date]) {
      acc[entry.date] = [];
    }
    acc[entry.date].push(entry);
    return acc;
  }, {});

  /**
   * Calculate statistics for a specific date group
   * @param {Array} entries - Array of timesheet entries for a specific date
   * @returns {Object} Object containing pending count and total hours
   */
  const getDateStats = (entries) => {
    const pendingCount = entries.filter(entry => entry.status === 'pending').length;
    const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);
    return { pendingCount, totalHours };
  };

  /**
   * Handle bulk approval of all entries for a specific date
   * @param {string} date - The date to approve all entries for
   */
  const handleApproveAll = (date) => {
    setTimesheetData(prev => prev.map(entry => 
      entry.date === date ? { ...entry, status: 'approved' } : entry
    ));
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* Header */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={8}>
          <Typography variant="h5" sx={{ 
            fontWeight: 800, 
            color: '#1e293b',
            fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.5rem' }
          }}>
            Timesheet Approvals - Card View
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" sx={{ 
            color: '#64748b', 
            fontWeight: 500,
            fontSize: { xs: '0.875rem', sm: '0.875rem', md: '1rem' },
            textAlign: { xs: 'left', sm: 'right', md: 'right' }
          }}>
            Total pending: {timesheetData.filter(entry => entry.status === 'pending').length} records
          </Typography>
        </Grid>
      </Grid>

      {/* Date Sections */}
      {Object.entries(groupedData).map(([date, entries]) => {
        const { pendingCount, totalHours } = getDateStats(entries);
        return (
          <Box key={date} sx={{ mb: 4 }}>
            {/* Monday Big Card */}
            {date === 'Monday, January 15, 2024' && (
              <Card sx={{ 
                width: '100%',
                border: '1px solid #e5e7eb',
                '&:hover': { 
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.2s ease-in-out'
                }
              }}>
                <CardContent sx={{ p: 3 }}>
                  {/* Monday Header */}
                  <Box sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between', 
                    alignItems: { xs: 'flex-start', sm: 'center' }, 
                    mb: 3,
                    pb: 2,
                    borderBottom: '1px solid #e5e7eb',
                    gap: { xs: 2, sm: 0 }
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarIcon sx={{ color: '#6b7280' }} />
                      <Typography variant="h6" sx={{ 
                        fontWeight: 600, 
                        color: '#374151',
                        fontSize: { xs: '1rem', sm: '1.25rem', md: '1.25rem' }
                      }}>
                        {date}
                      </Typography>
                    </Box>
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' }, 
                      gap: { xs: 1, sm: 2 }
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ClockIcon sx={{ color: '#6b7280' }} />
                        <Typography variant="body1" sx={{ 
                          color: '#374151', 
                          fontWeight: 500,
                          fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                        }}>
                          {totalHours}h total
                        </Typography>
                      </Box>
                      {pendingCount > 0 && (
                        <>
                          <Chip
                            label={`${pendingCount} pending`}
                            color="warning"
                            size="small"
                            sx={{ 
                              fontWeight: 500,
                              fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                            }}
                          />
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={() => handleApproveAll(date)}
                            disabled={pendingCount === 0}
                            sx={{
                              textTransform: 'none',
                              fontWeight: 500,
                              px: { xs: 1.5, sm: 2, md: 2 },
                              py: { xs: 0.5, sm: 0.5, md: 0.5 },
                              fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                            }}
                          >
                            Approve All ({pendingCount})
                          </Button>
                        </>
                      )}
                    </Box>
                  </Box>

                  {/* Monday Data Rows */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {entries.map((entry) => (
                      <Card key={entry.id} sx={{ 
                        width: '100%',
                        border: '1px solid #e5e7eb',
                        borderLeft: '4px solid transparent',
                        '&:hover': { 
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                          transform: 'translateY(-2px)',
                          borderLeft: '4px solid #3b82f6',
                          transition: 'all 0.2s ease-in-out'
                        }
                      }}>
                        <CardContent sx={{ p: { xs: 2, sm: 3, md: 3 }, position: 'relative' }}>
                          <Box sx={{ 
                            display: 'flex', 
                            flexDirection: { xs: 'column', sm: 'row' },
                            justifyContent: 'space-between', 
                            alignItems: { xs: 'flex-start', sm: 'flex-start' },
                            gap: { xs: 2, sm: 0 }
                          }}>
                            {/* Left Side - Employee, Project, Hours, Location, and Description Details */}
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              {/* Employee Details - Top Left */}
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <PersonIcon sx={{ fontSize: { xs: 18, sm: 20, md: 20 }, color: '#3b82f6' }} />
                                <Typography variant="body1" sx={{ 
                                  fontWeight: 600, 
                                  color: '#1e293b',
                                  fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                                }}>
                                  {entry.name}
                                </Typography>
                              </Box>
                              <Typography variant="body2" sx={{ 
                                color: '#6b7280', 
                                mb: 2,
                                fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                              }}>
                                Submitted at {entry.time}
                              </Typography>

                              {/* Project, Hours, and Location - Responsive Layout */}
                              <Box sx={{ 
                                display: 'flex', 
                                flexDirection: { xs: 'column', sm: 'row' },
                                gap: { xs: 2, sm: 3, md: 4, lg: 35 }, 
                                mb: 2 
                              }}>
                                {/* Project */}
                                <Box>
                                  <Typography variant="body2" sx={{ 
                                    color: '#6b7280', 
                                    mb: 0.5,
                                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                  }}>
                                    Project
                                  </Typography>
                                  <Typography variant="body1" sx={{ 
                                    color: '#1e293b', 
                                    fontWeight: 600, 
                                    whiteSpace: 'nowrap',
                                    fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                                  }}>
                                    {entry.project}
                                  </Typography>
                                </Box>

                                {/* Hours */}
                                <Box>
                                  <Typography variant="body2" sx={{ 
                                    color: '#6b7280', 
                                    mb: 0.5,
                                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                  }}>
                                    Hours
                                  </Typography>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <TimeIcon sx={{ fontSize: { xs: 16, sm: 18, md: 18 }, color: '#3b82f6' }} />
                                    <Typography variant="h6" sx={{ 
                                      color: '#1e293b', 
                                      fontWeight: 600,
                                      fontSize: { xs: '1rem', sm: '1.25rem', md: '1.25rem' }
                                    }}>
                                      {entry.hours}h
                                    </Typography>
                                  </Box>
                                </Box>

                                {/* Location */}
                                <Box>
                                  <Typography variant="body2" sx={{ 
                                    color: '#6b7280', 
                                    mb: 0.5,
                                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                  }}>
                                    Location
                                  </Typography>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <LocationIcon sx={{ fontSize: { xs: 16, sm: 18, md: 18 }, color: '#3b82f6' }} />
                                    <Typography variant="body2" sx={{ 
                                      color: '#3b82f6',
                                      fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                    }}>
                                      {entry.location}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Box>

                              {/* Description - Bottom Left */}
                              <Box>
                                <Typography variant="body2" sx={{ 
                                  color: '#6b7280', 
                                  mb: 0.5,
                                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                }}>
                                  Description
                                </Typography>
                                <Typography variant="body2" sx={{ 
                                  color: '#6b7280',
                                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                }}>
                                  {entry.description}
                                </Typography>
                              </Box>
                            </Box>

                            {/* Right Side - Status and Actions */}
                            <Box sx={{ 
                              display: 'flex', 
                              flexDirection: { xs: 'row', sm: 'column' },
                              alignItems: { xs: 'flex-start', sm: 'flex-end' }, 
                              gap: { xs: 1, sm: 2 },
                              alignSelf: { xs: 'stretch', sm: 'flex-start' }
                            }}>
                              {/* Status and Action Buttons - Responsive Layout */}
                              {entry.status === 'pending' && (
                                <Box sx={{ 
                                  display: 'flex', 
                                  flexDirection: { xs: 'column', sm: 'row' },
                                  alignItems: { xs: 'flex-start', sm: 'center' },
                                  gap: { xs: 1, sm: 2 }
                                }}>
                                  {/* Status Chip */}
                                  <Box>
                                    {getStatusChip(entry.status)}
                                  </Box>
                                  
                                  {/* Action Buttons */}
                                  <Box sx={{ 
                                    display: 'flex', 
                                    flexDirection: { xs: 'row', sm: 'column' },
                                    gap: 1 
                                  }}>
                                    <Button
                                      variant="contained"
                                      color="success"
                                      size="small"
                                      startIcon={<CheckIcon />}
                                      onClick={() => handleApprove(entry.id)}
                                                                            sx={{
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        px: { xs: 1.5, sm: 2, md: 2 },
                                        py: { xs: 0.5, sm: 0.5, md: 0.5 },
                                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                      }}
                                    >
                                      Approve
                                    </Button>
                                    <Button
                                      variant="contained"
                                      color="error"
                                      size="small"
                                      startIcon={<CloseIcon />}
                                      onClick={() => handleDecline(entry.id)}
                                      sx={{
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        px: { xs: 1.5, sm: 2, md: 2 },
                                        py: { xs: 0.5, sm: 0.5, md: 0.5 },
                                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                      }}
                                    >
                                      Decline
                                    </Button>
                                  </Box>
                                </Box>
                              )}
                              
                              {/* Show only status chip for non-pending entries */}
                              {entry.status !== 'pending' && (
                                <Box>
                                  {getStatusChip(entry.status)}
                                </Box>
                              )}
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            )}

            {/* Sunday Section */}
            {date === 'Sunday, January 14, 2024' && (
              <Card sx={{ 
                width: '100%',
                border: '1px solid #e5e7eb',
                '&:hover': { 
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.2s ease-in-out'
                }
              }}>
                <CardContent sx={{ p: 3 }}>
                  {/* Sunday Header */}
                  <Box sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between', 
                    alignItems: { xs: 'flex-start', sm: 'center' }, 
                    mb: 3,
                    pb: 2,
                    borderBottom: '1px solid #e5e7eb',
                    gap: { xs: 2, sm: 0 }
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarIcon sx={{ color: '#6b7280' }} />
                      <Typography variant="h6" sx={{ 
                        fontWeight: 600, 
                        color: '#374151',
                        fontSize: { xs: '1rem', sm: '1.25rem', md: '1.25rem' }
                      }}>
                        {date}
                      </Typography>
                    </Box>
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' }, 
                      gap: { xs: 1, sm: 2 }
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ClockIcon sx={{ color: '#6b7280' }} />
                        <Typography variant="body1" sx={{ 
                          color: '#374151', 
                          fontWeight: 500,
                          fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                        }}>
                          {totalHours}h total
                        </Typography>
                      </Box>
                      {pendingCount > 0 && (
                        <>
                          <Chip
                            label={`${pendingCount} pending`}
                            color="warning"
                            size="small"
                            sx={{ 
                              fontWeight: 500,
                              fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                            }}
                          />
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={() => handleApproveAll(date)}
                            disabled={pendingCount === 0}
                            sx={{
                              textTransform: 'none',
                              fontWeight: 500,
                              px: { xs: 1.5, sm: 2, md: 2 },
                              py: { xs: 0.5, sm: 0.5, md: 0.5 },
                              fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                            }}
                          >
                            Approve All ({pendingCount})
                          </Button>
                        </>
                      )}
                    </Box>
                  </Box>

                  {/* Sunday Data Rows */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {entries.map((entry) => (
                      <Card key={entry.id} sx={{ 
                        width: '100%',
                        border: '1px solid #e5e7eb',
                        borderLeft: '4px solid transparent',
                        '&:hover': { 
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                          transform: 'translateY(-2px)',
                          borderLeft: '4px solid #3b82f6',
                          transition: 'all 0.2s ease-in-out'
                        }
                      }}>
                        <CardContent sx={{ p: { xs: 2, sm: 3, md: 3 }, position: 'relative' }}>
                          <Box sx={{ 
                            display: 'flex', 
                            flexDirection: { xs: 'column', sm: 'row' },
                            justifyContent: 'space-between', 
                            alignItems: { xs: 'flex-start', sm: 'flex-start' },
                            gap: { xs: 2, sm: 0 }
                          }}>
                            {/* Left Side - Employee, Project, Hours, Location, and Description Details */}
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              {/* Employee Details - Top Left */}
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <PersonIcon sx={{ fontSize: { xs: 18, sm: 20, md: 20 }, color: '#3b82f6' }} />
                                <Typography variant="body1" sx={{ 
                                  fontWeight: 600, 
                                  color: '#1e293b',
                                  fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                                }}>
                                  {entry.name}
                                </Typography>
                              </Box>
                              <Typography variant="body2" sx={{ 
                                color: '#6b7280', 
                                mb: 2,
                                fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                              }}>
                                Submitted at {entry.time}
                              </Typography>

                              {/* Project, Hours, and Location - Responsive Layout */}
                              <Box sx={{ 
                                display: 'flex', 
                                flexDirection: { xs: 'column', sm: 'row' },
                                gap: { xs: 2, sm: 3, md: 4, lg: 40 }, 
                                mb: 2 
                              }}>
                                {/* Project */}
                                <Box>
                                  <Typography variant="body2" sx={{ 
                                    color: '#6b7280', 
                                    mb: 0.5,
                                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                  }}>
                                    Project
                                  </Typography>
                                  <Typography variant="body1" sx={{ 
                                    color: '#1e293b', 
                                    fontWeight: 600, 
                                    whiteSpace: 'nowrap',
                                    fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                                  }}>
                                    {entry.project}
                                  </Typography>
                                </Box>

                                {/* Hours */}
                                <Box>
                                  <Typography variant="body2" sx={{ 
                                    color: '#6b7280', 
                                    mb: 0.5,
                                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                  }}>
                                    Hours
                                  </Typography>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <TimeIcon sx={{ fontSize: { xs: 16, sm: 18, md: 18 }, color: '#3b82f6' }} />
                                    <Typography variant="h6" sx={{ 
                                      color: '#1e293b', 
                                      fontWeight: 600,
                                      fontSize: { xs: '1rem', sm: '1.25rem', md: '1.25rem' }
                                    }}>
                                      {entry.hours}h
                                    </Typography>
                                  </Box>
                                </Box>

                                {/* Location */}
                                <Box>
                                  <Typography variant="body2" sx={{ 
                                    color: '#6b7280', 
                                    mb: 0.5,
                                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                  }}>
                                    Location
                                  </Typography>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <LocationIcon sx={{ fontSize: { xs: 16, sm: 18, md: 18 }, color: '#3b82f6' }} />
                                    <Typography variant="body2" sx={{ 
                                      color: '#3b82f6',
                                      fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                    }}>
                                      {entry.location}
                                    </Typography>
                                  </Box>
                                </Box>
                              </Box>

                              {/* Description - Bottom Left */}
                              <Box>
                                <Typography variant="body2" sx={{ 
                                  color: '#6b7280', 
                                  mb: 0.5,
                                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                }}>
                                  Description
                                </Typography>
                                <Typography variant="body2" sx={{ 
                                  color: '#6b7280',
                                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                }}>
                                  {entry.description}
                                </Typography>
                              </Box>
                            </Box>

                            {/* Right Side - Status and Actions */}
                            <Box sx={{ 
                              display: 'flex', 
                              flexDirection: { xs: 'row', sm: 'column' },
                              alignItems: { xs: 'flex-start', sm: 'flex-end' }, 
                              gap: { xs: 1, sm: 2 },
                              alignSelf: { xs: 'stretch', sm: 'flex-start' }
                            }}>
                              {/* Status and Action Buttons - Responsive Layout */}
                              {entry.status === 'pending' && (
                                <Box sx={{ 
                                  display: 'flex', 
                                  flexDirection: { xs: 'column', sm: 'row' },
                                  alignItems: { xs: 'flex-start', sm: 'center' },
                                  gap: { xs: 1, sm: 2 }
                                }}>
                                  {/* Status Chip */}
                                  <Box>
                                    {getStatusChip(entry.status)}
                                  </Box>
                                  
                                  {/* Action Buttons */}
                                  <Box sx={{ 
                                    display: 'flex', 
                                    flexDirection: { xs: 'row', sm: 'column' },
                                    gap: 1 
                                  }}>
                                    <Button
                                      variant="contained"
                                      color="success"
                                      size="small"
                                      startIcon={<CheckIcon />}
                                      onClick={() => handleApprove(entry.id)}
                                      sx={{
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        px: { xs: 1.5, sm: 2, md: 2 },
                                        py: { xs: 0.5, sm: 0.5, md: 0.5 },
                                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                      }}
                                    >
                                      Approve
                                    </Button>
                                    <Button
                                      variant="contained"
                                      color="error"
                                      size="small"
                                      startIcon={<CloseIcon />}
                                      onClick={() => handleDecline(entry.id)}
                                      sx={{
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        px: { xs: 1.5, sm: 2, md: 2 },
                                        py: { xs: 0.5, sm: 0.5, md: 0.5 },
                                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                                      }}
                                    >
                                      Decline
                                    </Button>
                                  </Box>
                                </Box>
                              )}
                              
                              {/* Show only status chip for non-pending entries */}
                              {entry.status !== 'pending' && (
                                <Box>
                                  {getStatusChip(entry.status)}
                                </Box>
                              )}
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            )}
          </Box>
        );
      })}
    </Box>
  );
};

export default CardView;
