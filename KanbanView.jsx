// React and state management imports
import React, { useState } from 'react';

// Import centralized timesheet data and helper functions
import { timesheetData as initialTimesheetData, getTotalPendingCount } from '../data/timesheetData';

// Material-UI component imports
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Paper
} from '@mui/material';

// Material-UI icon imports
import {
  Check as CheckIcon,
  Close as CloseIcon,
  LocationOn as LocationIcon,
  Schedule as TimeIcon,
  Work as ProjectIcon
} from '@mui/icons-material';

/**
 * KanbanView Component
 * Displays timesheet entries in a Kanban board layout with status-based columns
 * Each column represents a different status (Pending, Approved, Declined)
 * Cards can be moved between columns by changing their status
 */
const KanbanView = () => {
  // State to manage timesheet data with approval/decline functionality
  const [timesheetData, setTimesheetData] = useState(initialTimesheetData);

  /**
   * Handle approval of a timesheet entry (moves card to Approved column)
   * @param {number} id - The ID of the timesheet entry to approve
   */
  const handleApprove = (id) => {
    setTimesheetData(prev => prev.map(entry => 
      entry.id === id ? { ...entry, status: 'approved' } : entry
    ));
  };

  /**
   * Handle decline of a timesheet entry (moves card to Declined column)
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

  // Configuration for Kanban board columns with styling
  const columns = [
    {
      id: 'pending',
      title: 'Pending',
      color: '#fbbf24',        // Amber color for pending status
      backgroundColor: '#fef3c7' // Light amber background
    },
    {
      id: 'approved',
      title: 'Approved',
      color: '#10b981',        // Green color for approved status
      backgroundColor: '#d1fae5' // Light green background
    },
    {
      id: 'declined',
      title: 'Declined',
      color: '#ef4444',        // Red color for declined status
      backgroundColor: '#fee2e2' // Light red background
    }
  ];

  /**
   * Filter timesheet data by status for a specific column
   * @param {string} status - The status to filter by (pending, approved, declined)
   * @returns {Array} Filtered array of timesheet entries
   */
  const getColumnData = (status) => {
    return timesheetData.filter(entry => entry.status === status);
  };

  // Get total pending count using helper function
  const pendingCount = getTotalPendingCount();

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
            Timesheet Approvals - Kanban View
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" sx={{ 
            color: '#64748b', 
            fontWeight: 500,
            fontSize: { xs: '0.875rem', sm: '0.875rem', md: '1rem' },
            textAlign: { xs: 'left', sm: 'right', md: 'right' }
          }}>
            Total pending: {pendingCount} records
          </Typography>
        </Grid>
      </Grid>

      {/* Kanban Board */}
      <Box sx={{ 
        display: 'flex', 
        gap: 3, 
        width: '100%',
        flexDirection: { xs: 'column', md: 'row' }
      }}>
        {columns.map((column) => (
          <Box 
            key={column.id} 
            sx={{ 
              flex: 1,
              minWidth: 0
            }}
          >
            <Box 
              sx={{ 
                backgroundColor: 'white',
                border: 'none',
                borderRadius: 2,
                p: 2,
                minHeight: { xs: 'auto', sm: 'auto', md: 'auto' },
                height: 'fit-content',
                width: '100%'
              }}
            >
              {/* Column Header */}
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                mb: 3,
                p: 2,
                borderRadius: 1,
                border: `1px solid #e5e7eb`
              }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'black' }}>
                  {column.title}
                </Typography>
                <Chip 
                  label={getColumnData(column.id).length} 
                  size="small"
                  sx={{ 
                    backgroundColor: column.color, 
                    color: 'white',
                    fontWeight: 600
                  }}
                />
              </Box>

              {/* Column Cards */}
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: { xs: 1.5, sm: 2, md: 2 },
                minHeight: 'auto'
              }}>
                {getColumnData(column.id).length > 0 ? (
                  getColumnData(column.id).map((entry) => (
                    <Card 
                      key={entry.id}
                      sx={{ 
                        backgroundColor: column.backgroundColor,
                        border: `1px solid ${column.color}`,
                        borderLeft: `4px solid ${column.color}`,
                        '&:hover': { 
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                          transform: 'translateY(-2px)',
                          transition: 'all 0.2s ease-in-out'
                        }
                      }}
                    >
                      <CardContent sx={{ 
                        p: { xs: 1.5, sm: 2, md: 2 },
                        height: 'fit-content'
                      }}>
                        {/* Employee Name with Person Icon */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Box sx={{ 
                            width: 16, 
                            height: 16, 
                            borderRadius: '50%', 
                            backgroundColor: '#3b82f6',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <Typography variant="caption" sx={{ color: 'white', fontSize: 10 }}>
                              👤
                            </Typography>
                          </Box>
                          <Typography variant="body1" sx={{ fontWeight: 600, color: '#1e293b' }}>
                            {entry.name}
                          </Typography>
                        </Box>

                        {/* Date and Time with Calendar Icon */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                          <Box sx={{ 
                            width: 16, 
                            height: 16, 
                            borderRadius: '50%', 
                            backgroundColor: '#3b82f6',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <Typography variant="caption" sx={{ color: 'white', fontSize: 10 }}>
                              📅
                            </Typography>
                          </Box>
                          <Typography variant="body2" sx={{ color: '#374151' }}>
                            {entry.date.split(',')[1].trim()} at {entry.time}
                          </Typography>
                        </Box>

                        {/* Project Title */}
                        <Typography variant="body1" sx={{ fontWeight: 600, color: '#1e293b', mb: 1 }}>
                          {entry.project}
                        </Typography>

                        {/* Description */}
                        <Typography variant="body2" sx={{ color: '#6b7280', mb: 3, lineHeight: 1.5 }}>
                          {entry.description}
                        </Typography>

                        {/* Hours and Location Row */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                          {/* Hours with Clock Icon */}
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ 
                              width: 16, 
                              height: 16, 
                              borderRadius: '50%', 
                              backgroundColor: '#3b82f6',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}>
                              <Typography variant="caption" sx={{ color: 'white', fontSize: 10 }}>
                                🕐
                              </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ color: '#374151' }}>
                              {entry.hours}h
                            </Typography>
                          </Box>

                          {/* Location with Location Pin Icon */}
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ 
                              width: 16, 
                              height: 16, 
                              borderRadius: '50%', 
                              backgroundColor: '#3b82f6',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}>
                              <Typography variant="caption" sx={{ color: 'white', fontSize: 10 }}>
                                📍
                              </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ color: '#374151' }}>
                              {entry.location}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Action Buttons - Only show for pending entries */}
                        {entry.status === 'pending' && (
                          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              onClick={() => handleApprove(entry.id)}
                              sx={{ 
                                textTransform: 'none',
                                fontWeight: 500,
                                py: 0.5,
                                fontSize: '0.75rem',
                                flex: 1,
                                minWidth: 0
                              }}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="contained"
                              color="error"
                              size="small"
                              onClick={() => handleDecline(entry.id)}
                              sx={{ 
                                textTransform: 'none',
                                fontWeight: 500,
                                py: 0.5,
                                fontSize: '0.75rem',
                                flex: 1,
                                minWidth: 0
                              }}
                            >
                              Decline
                            </Button>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  /* Empty State Message */
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      py: { xs: 6, sm: 8, md: 8 },
                      px: { xs: 2, sm: 3, md: 3 },
                      minHeight: { xs: 'auto', sm: 'auto', md: 'auto' },
                      height: 'fit-content'
                    }}
                  >
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: '#6b7280', 
                        fontWeight: 500,
                        mb: 1,
                        textAlign: 'center'
                      }}
                    >
                      No {column.title.toLowerCase()} records
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: '#9ca3af',
                        textAlign: 'center',
                        maxWidth: 200
                      }}
                    >
                      {column.id === 'pending' 
                        ? 'All timesheets have been processed'
                        : column.id === 'approved'
                        ? 'No approved timesheets yet'
                        : 'No declined timesheets yet'
                      }
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default KanbanView;
