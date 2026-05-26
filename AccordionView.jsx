// React and state management imports
import React, { useState } from 'react';

// Import helper function for grouped timesheet data
import { getGroupedData } from '../data/timesheetData';

// Material-UI component imports
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid
} from '@mui/material';

// Material-UI icon imports
import {
  ExpandMore as ExpandMoreIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Person as PersonIcon,
  LocationOn as LocationIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

/**
 * AccordionView Component
 * Displays timesheet entries in collapsible accordion sections grouped by date
 * Each accordion section contains a table of entries with approval actions
 */
const AccordionView = () => {
  // State to manage grouped timesheet data with approval/decline functionality
  const [timesheetData, setTimesheetData] = useState(getGroupedData());

  /**
   * Handle approval of a specific timesheet entry
   * @param {number} dateIndex - Index of the date group in the timesheet data
   * @param {number} entryId - ID of the specific entry to approve
   */
  const handleApprove = (dateIndex, entryId) => {
    setTimesheetData(prev => prev.map((dateGroup, index) => {
      if (index === dateIndex) {
        return {
          ...dateGroup,
          entries: dateGroup.entries.map(entry => 
            entry.id === entryId ? { ...entry, status: 'approved' } : entry
          ),
          pendingCount: dateGroup.entries.filter(entry => 
            entry.id === entryId ? false : entry.status === 'pending'
          ).length
        };
      }
      return dateGroup;
    }));
  };

  /**
   * Handle decline of a specific timesheet entry
   * @param {number} dateIndex - Index of the date group in the timesheet data
   * @param {number} entryId - ID of the specific entry to decline
   */
  const handleDecline = (dateIndex, entryId) => {
    setTimesheetData(prev => prev.map((dateGroup, index) => {
      if (index === dateIndex) {
        return {
          ...dateGroup,
          entries: dateGroup.entries.map(entry => 
            entry.id === entryId ? { ...entry, status: 'declined' } : entry
          ),
          pendingCount: dateGroup.entries.filter(entry => 
            entry.id === entryId ? false : entry.status === 'pending'
          ).length
        };
      }
      return dateGroup;
    }));
  };

  /**
   * Handle bulk approval of all entries for a specific date
   * @param {number} dateIndex - Index of the date group to approve all entries for
   */
  const handleApproveAll = (dateIndex) => {
    setTimesheetData(prev => prev.map((dateGroup, index) => {
      if (index === dateIndex) {
        return {
          ...dateGroup,
          entries: dateGroup.entries.map(entry => ({ ...entry, status: 'approved' })),
          pendingCount: 0
        };
      }
      return dateGroup;
    }));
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
            Timesheet Approvals - Accordion View
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" sx={{ 
            color: '#64748b', 
            fontWeight: 500,
            fontSize: { xs: '0.875rem', sm: '0.875rem', md: '1rem' },
            textAlign: { xs: 'left', sm: 'right', md: 'right' }
          }}>
            Total pending: {timesheetData.reduce((sum, group) => sum + group.pendingCount, 0)} records
          </Typography>
        </Grid>
      </Grid>

      {/* Accordion Sections */}
      {timesheetData.map((dateGroup, dateIndex) => (
        <Accordion 
          key={dateIndex}
          sx={{ 
            mb: 2,
            '&:before': { display: 'none' },
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
              '&:hover': { backgroundColor: '#f3f4f6' }
            }}
          >
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              width: '100%', 
              pr: 2 
            }}>
              <Typography variant="h6" sx={{ 
                fontWeight: 600, 
                color: '#374151',
                fontSize: { xs: '0.875rem', sm: '1.25rem', md: '1.25rem', lg: '1.25rem', xl: '1.25rem' }
              }}>
                {dateGroup.date}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ 
                  color: '#6b7280', 
                  fontWeight: 500,
                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem', lg: '0.875rem', xl: '0.875rem' }
                }}>
                  {dateGroup.totalHours}h total
                </Typography>
                {dateGroup.pendingCount > 0 && (
                  <>
                    {/* Mobile view: pending count below approve all button */}
                    <Box sx={{ 
                      display: { xs: 'flex', sm: 'none' },
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 0.5
                    }}>
                      <Box
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApproveAll(dateIndex);
                        }}
                        sx={{
                          backgroundColor: 'success.main',
                          color: 'white',
                          px: { xs: 1.5, sm: 2, md: 2, lg: 2, xl: 2 },
                          py: { xs: 0.75, sm: 1, md: 1, lg: 1, xl: 1 },
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontSize: { xs: '0.625rem', sm: '0.75rem', md: '0.75rem', lg: '0.75rem', xl: '0.75rem' },
                          fontWeight: 500,
                          height: { xs: '28px', sm: '32px', md: '32px', lg: '32px', xl: '32px' },
                          '&:hover': {
                            backgroundColor: 'success.dark'
                          },
                          transition: 'background-color 0.2s'
                        }}
                      >
                        Approve All ({dateGroup.pendingCount})
                      </Box>
                      <Chip
                        label={`${dateGroup.pendingCount} pending`}
                        color="warning"
                        size="small"
                        sx={{ 
                          fontWeight: 500,
                          fontSize: { xs: '0.625rem', sm: '0.75rem', md: '0.75rem', lg: '0.75rem', xl: '0.75rem' }
                        }}
                      />
                    </Box>
                    {/* Desktop view: pending count and approve all button side by side */}
                    <Box sx={{ 
                      display: { xs: 'none', sm: 'flex' },
                      alignItems: 'center',
                      gap: 1
                    }}>
                      <Chip
                        label={`${dateGroup.pendingCount} pending`}
                        color="warning"
                        size="small"
                        sx={{ 
                          fontWeight: 500,
                          fontSize: { xs: '0.625rem', sm: '0.75rem', md: '0.75rem', lg: '0.75rem', xl: '0.75rem' }
                        }}
                      />
                      <Box
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApproveAll(dateIndex);
                        }}
                        sx={{
                          backgroundColor: 'success.main',
                          color: 'white',
                          px: { xs: 1.5, sm: 2, md: 2, lg: 2, xl: 2 },
                          py: { xs: 0.75, sm: 1, md: 1, lg: 1, xl: 1 },
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontSize: { xs: '0.625rem', sm: '0.75rem', md: '0.75rem', lg: '0.75rem', xl: '0.75rem' },
                          fontWeight: 500,
                          height: { xs: '28px', sm: '32px', md: '32px', lg: '32px', xl: '32px' },
                          '&:hover': {
                            backgroundColor: 'success.dark'
                          },
                          transition: 'background-color 0.2s'
                        }}
                      >
                        Approve All ({dateGroup.pendingCount})
                      </Box>
                    </Box>
                  </>
                )}
              </Box>
            </Box>
          </AccordionSummary>
          
          <AccordionDetails sx={{ p: 0 }}>
            <Box sx={{ p: 3 }}>
              {/* Table for timesheet entries */}
              <Paper sx={{ 
                width: '100%', 
                overflow: 'hidden', 
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                '& .MuiTable-root': {
                  minWidth: { xs: '600px', sm: '800px', md: 'auto' }
                }
              }}>
                <TableContainer sx={{ 
                  overflowX: { xs: 'auto', sm: 'auto', md: 'visible' }
                }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#f9fafb' }}>
                        <TableCell sx={{ 
                          fontWeight: 600, 
                          backgroundColor: '#f9fafb',
                          fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                          px: { xs: 1, sm: 2, md: 2 }
                        }}>
                          Employee
                        </TableCell>
                        <TableCell sx={{ 
                          fontWeight: 600, 
                          backgroundColor: '#f9fafb',
                          fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                          px: { xs: 1, sm: 2, md: 2 }
                        }}>
                          Project
                        </TableCell>
                        <TableCell sx={{ 
                          fontWeight: 600, 
                          backgroundColor: '#f9fafb',
                          fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                          px: { xs: 1, sm: 2, md: 2 }
                        }}>
                          Hours
                        </TableCell>
                        <TableCell sx={{ 
                          fontWeight: 600, 
                          backgroundColor: '#f9fafb',
                          fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                          px: { xs: 1, sm: 2, md: 2 }
                        }}>
                          Status
                        </TableCell>
                        <TableCell sx={{ 
                          fontWeight: 600, 
                          backgroundColor: '#f9fafb',
                          fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                          px: { xs: 1, sm: 2, md: 2 }
                        }}>
                          Actions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {dateGroup.entries.map((entry) => (
                        <TableRow key={entry.id} sx={{ '&:nth-of-type(odd)': { backgroundColor: '#fafafa' }, '&:hover': { backgroundColor: '#f5f5f5' } }}>
                          <TableCell sx={{ px: { xs: 1, sm: 2, md: 2 } }}>
                            <Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                <PersonIcon sx={{ fontSize: { xs: 16, sm: 18, md: 18 }, color: '#3b82f6' }} />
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
                                fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                              }}>
                                {entry.time}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ px: { xs: 1, sm: 2, md: 2 } }}>
                            <Box>
                              <Typography variant="body1" sx={{ 
                                fontWeight: 600, 
                                color: '#374151', 
                                mb: 0.5,
                                fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                              }}>
                                {entry.project}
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
                          </TableCell>
                          <TableCell sx={{ px: { xs: 1, sm: 2, md: 2 } }}>
                            <Box>
                              <Typography variant="body1" sx={{ 
                                fontWeight: 600, 
                                color: '#374151', 
                                mb: 0.5,
                                fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem' }
                              }}>
                                {entry.hours}h
                              </Typography>
                              <Typography variant="body2" sx={{ 
                                color: '#6b7280',
                                fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' }
                              }}>
                                {entry.description}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ px: { xs: 1, sm: 2, md: 2 } }}>{getStatusChip(entry.status)}</TableCell>
                          <TableCell sx={{ px: { xs: 1, sm: 2, md: 2 } }}>
                            {entry.status === 'pending' && (
                              <Grid container spacing={0.5}>
                                <Grid item xs={6} sm={6} md={6}>
                                  <Button
                                    fullWidth
                                    variant="contained"
                                    color="success"
                                    size="small"
                                    onClick={() => handleApprove(dateIndex, entry.id)}
                                    sx={{
                                      textTransform: 'none',
                                      fontWeight: 500,
                                      px: { xs: 1.5, sm: 2, md: 2 },
                                      py: { xs: 0.5, sm: 0.5, md: 0.5 },
                                      fontSize: { xs: '0.625rem', sm: '0.75rem', md: '0.75rem' },
                                      minWidth: { xs: '60px', sm: 'auto', md: 'auto' }
                                    }}
                                  >
                                    Approve
                                  </Button>
                                </Grid>
                                <Grid item xs={6} sm={6} md={6}>
                                  <Button
                                    fullWidth
                                    variant="contained"
                                    color="error"
                                    size="small"
                                    onClick={() => handleDecline(dateIndex, entry.id)}
                                    sx={{
                                      textTransform: 'none',
                                      fontWeight: 500,
                                      px: { xs: 1.5, sm: 2, md: 2 },
                                      py: { xs: 0.5, sm: 0.5, md: 0.5 },
                                      fontSize: { xs: '0.625rem', sm: '0.75rem', md: '0.75rem' },
                                      minWidth: { xs: '60px', sm: 'auto', md: 'auto' }
                                    }}
                                  >
                                    Decline
                                  </Button>
                                </Grid>
                              </Grid>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default AccordionView;
