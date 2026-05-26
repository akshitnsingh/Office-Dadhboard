// React and state management imports
import React, { useState } from 'react';

// Import helper function for grouped timesheet data
import { getGroupedData } from '../data/timesheetData';

// Material-UI component imports
import {
  Box,
  Typography,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Grid
} from '@mui/material';

// Material-UI icon imports
import {
  Check as CheckIcon,
  Close as CloseIcon
} from '@mui/icons-material';

/**
 * TableView Component
 * Displays timesheet entries in a traditional table format grouped by date
 * Each date section has its own table with employee details and approval actions
 */
const TableView = () => {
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

  // Calculate total pending count across all date groups
  const totalPending = timesheetData.reduce((sum, group) => sum + group.pendingCount, 0);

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
            Timesheet Approvals - Table View
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" sx={{ 
            color: '#64748b', 
            fontWeight: 500,
            fontSize: { xs: '0.875rem', sm: '0.875rem', md: '1rem' },
            textAlign: { xs: 'left', sm: 'right', md: 'right' }
          }}>
            Total pending: {totalPending} records
          </Typography>
        </Grid>
      </Grid>

      {/* Date Sections */}
      {timesheetData.map((dateGroup, dateIndex) => (
        <Box key={dateIndex} sx={{ mb: 4 }}>
          {/* Combined Date and Table */}
          <Paper sx={{ width: '100%', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
            {/* Date Header integrated into table */}
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              backgroundColor: '#f9fafb',
              p: { xs: 1.5, sm: 2, md: 2 },
              borderBottom: '1px solid #e5e7eb'
            }}>
              <Typography variant="h6" sx={{ 
                fontWeight: 600, 
                color: '#374151',
                fontSize: { xs: '1rem', sm: '1.25rem', md: '1.25rem', lg: '1.25rem', xl: '1.25rem' }
              }}>
                {dateGroup.date}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body1" sx={{ 
                  color: '#374151', 
                  fontWeight: 500,
                  fontSize: { xs: '0.875rem', sm: '1rem', md: '1rem', lg: '1rem', xl: '1rem' }
                }}>
                  {dateGroup.totalHours}h total
                </Typography>
                {dateGroup.pendingCount > 0 && (
                  <>
                    <Chip
                      label={`${dateGroup.pendingCount} pending`}
                      color="warning"
                      size="small"
                      sx={{ 
                        fontWeight: 500,
                        fontSize: { xs: '0.625rem', sm: '0.75rem', md: '0.75rem', lg: '0.75rem', xl: '0.75rem' }
                      }}
                    />
                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                      onClick={() => handleApproveAll(dateIndex)}
                      disabled={dateGroup.pendingCount === 0}
                      sx={{
                        textTransform: 'none',
                        fontWeight: 500,
                        px: { xs: 1.5, sm: 2, md: 2, lg: 2, xl: 2 },
                        py: { xs: 0.5, sm: 0.5, md: 0.5, lg: 0.5, xl: 0.5 },
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem', lg: '0.875rem', xl: '0.875rem' }
                      }}
                    >
                      Approve All ({dateGroup.pendingCount})
                    </Button>
                  </>
                )}
              </Box>
            </Box>

            <TableContainer sx={{ 
              overflowX: { xs: 'auto', sm: 'auto', md: 'visible' }
            }}>
              <Table sx={{
                minWidth: { xs: '800px', sm: '1000px', md: 'auto' }
              }}>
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
                      Description
                    </TableCell>
                    <TableCell sx={{ 
                      fontWeight: 600, 
                      backgroundColor: '#f9fafb',
                      fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                      px: { xs: 1, sm: 2, md: 2 }
                    }}>
                      Location
                    </TableCell>
                    <TableCell sx={{ 
                      fontWeight: 600, 
                      backgroundColor: '#f9fafb',
                      fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                      px: { xs: 1, sm: 2, md: 2 }
                    }}>
                      Submitted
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
                      <TableCell>
                        <Typography variant="body1" sx={{ fontWeight: 500, color: '#1e293b' }}>
                          {entry.name}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body1" sx={{ color: '#374151' }}>
                          {entry.project}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body1" sx={{ fontWeight: 500, color: '#374151' }}>
                          {entry.hours}h
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#6b7280', maxWidth: 200 }}>
                          {entry.description}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {entry.location}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {entry.time}
                        </Typography>
                      </TableCell>
                      <TableCell>{getStatusChip(entry.status)}</TableCell>
                      <TableCell>
                        {entry.status === 'pending' ? (
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <IconButton
                              color="success"
                              size="small"
                              onClick={() => handleApprove(dateIndex, entry.id)}
                              sx={{ 
                                backgroundColor: '#dcfce7',
                                '&:hover': { backgroundColor: '#bbf7d0' }
                              }}
                            >
                              <CheckIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              color="error"
                              size="small"
                              onClick={() => handleDecline(dateIndex, entry.id)}
                              sx={{ 
                                backgroundColor: '#fee2e2',
                                '&:hover': { backgroundColor: '#fecaca' }
                              }}
                            >
                              <CloseIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        ) : (
                          <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                            —
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      ))}
    </Box>
  );
};

export default TableView;
