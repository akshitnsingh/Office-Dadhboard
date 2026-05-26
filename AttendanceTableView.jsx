import React, { useState, useEffect } from 'react';
import { useTheme } from '@mui/material/styles';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableFooter,
  TablePagination,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Grid
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  FileDownload as DownloadIcon,
  AccessTime as ClockIcon,
  FirstPage as FirstPageIcon,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  LastPage as LastPageIcon
} from '@mui/icons-material';

// Import data and utility functions
import { 
  attendanceRecords, 
  getFilteredAttendanceData, 
  getStatusColor, 
  getStatusBackground 
} from '../../../data/attendanceRecordsData';

/**
 * Custom Pagination Actions Component
 * Provides first, previous, next, and last page navigation buttons
 */
const TablePaginationActions = ({ count, page, rowsPerPage, onPageChange }) => {
  const theme = useTheme();

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
        sx={{ color: page === 0 ? '#9ca3af' : '#6b7280' }}
      >
        <FirstPageIcon />
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
        sx={{ color: page === 0 ? '#9ca3af' : '#6b7280' }}
      >
        <KeyboardArrowLeft />
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
        sx={{ color: page >= Math.ceil(count / rowsPerPage) - 1 ? '#9ca3af' : '#6b7280' }}
      >
        <KeyboardArrowRight />
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
        sx={{ color: page >= Math.ceil(count / rowsPerPage) - 1 ? '#9ca3af' : '#6b7280' }}
      >
        <LastPageIcon />
      </IconButton>
    </Box>
  );
};

/**
 * AttendanceTableView Component
 * Displays attendance records in a detailed table format with search, filter, and pagination
 */
const AttendanceTableView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [showFilterDialog, setShowFilterDialog] = useState(false);

  // Use imported attendance data
  const allAttendanceData = attendanceRecords;

  // Filter data using imported function
  const filteredData = getFilteredAttendanceData(allAttendanceData, searchTerm, statusFilter, dateFilter);

  // Paginate filtered data
  const attendanceData = filteredData.slice(page * rowsPerPage, (page + 1) * rowsPerPage);



  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Export functionality
  const handleExport = () => {
    const csvContent = [
      ['Date', 'Day', 'Status', 'Check In', 'Check Out', 'Total Hours', 'Break Time', 'Overtime'],
      ...filteredData.map(record => [
        record.date,
        record.day,
        record.status,
        record.checkIn,
        record.checkOut,
        record.totalHours,
        record.breakTime,
        record.overtime
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `attendance_records_${dateFilter}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setDateFilter('all');
    setPage(0);
  };

  // Update pagination when filters change
  useEffect(() => {
    setPage(0);
  }, [searchTerm, statusFilter, dateFilter]);

  const totalRecords = filteredData.length;
  const startRecord = totalRecords > 0 ? page * rowsPerPage + 1 : 0;
  const endRecord = Math.min((page + 1) * rowsPerPage, totalRecords);

  return (
    <Box>
      {/* Attendance Summary Cards */}
      <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
        {/* Total Days Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: { xs: '100px', sm: '110px', md: '110px', lg: '110px', xl: '110px' },
            minWidth: { xs: '250px', sm: '230px', md: '340px', lg: '267px', xl: '298px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                mb: { xs: 1.5, sm: 2 }
              }}>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#111827', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' },
                    textAlign: 'left'
                  }}>
                    {filteredData.length}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' },
                    textAlign: 'left'
                  }}>
                    Filtered Records
                  </Typography>
                </Box>
                <Box sx={{ 
                  width: { xs: '32px', sm: '36px', md: '40px' }, 
                  height: { xs: '32px', sm: '36px', md: '40px' }, 
                  backgroundColor: '#f3f4f6',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <ClockIcon sx={{ fontSize: { xs: '16px', sm: '18px', md: '20px' }, color: '#6b7280' }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Present Days Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #dcfce7',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: { xs: '100px', sm: '110px', md: '110px', lg: '110px', xl: '110px' },
            minWidth: { xs: '250px', sm: '230px', md: '340px', lg: '267px', xl: '298px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                mb: { xs: 1.5, sm: 2 }
              }}>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#16a34a', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' },
                    textAlign: 'left'
                  }}>
                    {filteredData.filter(record => record.status === 'Present').length}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' },
                    textAlign: 'left'
                  }}>
                    Present
                  </Typography>
                </Box>
                <Box sx={{ 
                  width: { xs: '32px', sm: '36px', md: '40px' }, 
                  height: { xs: '32px', sm: '36px', md: '40px' }, 
                  backgroundColor: '#16a34a',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Absent Days Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #fef2f2',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: { xs: '100px', sm: '110px', md: '110px', lg: '110px', xl: '110px' },
            minWidth: { xs: '250px', sm: '230px', md: '340px', lg: '267px', xl: '298px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                mb: { xs: 1.5, sm: 2 }
              }}>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#dc2626', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' },
                    textAlign: 'left'
                  }}>
                    {filteredData.filter(record => record.status === 'Absent').length}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' },
                    textAlign: 'left'
                  }}>
                    Absent
                  </Typography>
                </Box>
                <Box sx={{ 
                  width: { xs: '32px', sm: '36px', md: '40px' }, 
                  height: { xs: '32px', sm: '36px', md: '40px' }, 
                  backgroundColor: '#dc2626',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Late Days Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #fff7ed',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: { xs: '100px', sm: '110px', md: '110px', lg: '110px', xl: '110px' },
            minWidth: { xs: '250px', sm: '230px', md: '340px', lg: '267px', xl: '298px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                mb: { xs: 1.5, sm: 2 }
              }}>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#ea580c', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' },
                    textAlign: 'left'
                  }}>
                    {filteredData.filter(record => record.status === 'Late').length}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' },
                    textAlign: 'left'
                  }}>
                    Late
                  </Typography>
                </Box>
                <Box sx={{ 
                  width: { xs: '32px', sm: '36px', md: '40px' }, 
                  height: { xs: '32px', sm: '36px', md: '40px' }, 
                  backgroundColor: '#ea580c',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Attendance Records Card */}
      <Card sx={{ 
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: 3,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        mb: { xs: 2, sm: 2.5, md: 3 },
        overflow: 'hidden'
      }}>
        {/* Header Section */}
        <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderBottom: '1px solid #f3f4f6' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: { xs: 1.5, sm: 2 } }}>
            <Box>
              <Typography 
                variant="h4" 
                sx={{ 
                  fontWeight: 700, 
                  color: '#1e293b',
                  mb: { xs: 0.5, sm: 1 },
                  fontSize: { xs: '1.25rem', sm: '1.5rem', md: '2.125rem' }
                }}
              >
                Attendance Records
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: '#64748b',
                  fontWeight: 400,
                  fontSize: { xs: '0.875rem', sm: '1rem' }
                }}
              >
                Detailed view of all attendance records
              </Typography>
            </Box>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 1, sm: 1.5, md: 2 } 
            }}>
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                size="small"
                onClick={handleExport}
                disabled={filteredData.length === 0}
                sx={{
                  borderColor: '#d1d5db',
                  color: '#374151',
                  textTransform: 'none',
                  fontWeight: 500,
                  px: { xs: 2, sm: 2.5, md: 3 },
                  py: { xs: 0.75, sm: 1 },
                  '&:hover': {
                    borderColor: '#9ca3af',
                    backgroundColor: '#f9fafb'
                  }
                }}
              >
                Export ({filteredData.length})
              </Button>
              <Button
                variant="outlined"
                startIcon={<FilterIcon />}
                size="small"
                onClick={() => setShowFilterDialog(true)}
                sx={{
                  borderColor: '#d1d5db',
                  color: '#374151',
                  textTransform: 'none',
                  fontWeight: 500,
                  px: { xs: 2, sm: 2.5, md: 3 },
                  py: { xs: 0.75, sm: 1 },
                  '&:hover': {
                    borderColor: '#9ca3af',
                    backgroundColor: '#f9fafb'
                  }
                }}
              >
                Filter
              </Button>
              {(searchTerm || statusFilter !== 'all' || dateFilter !== 'all') && (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleResetFilters}
                  sx={{
                    borderColor: '#ef4444',
                    color: '#ef4444',
                    textTransform: 'none',
                    fontWeight: 500,
                    px: { xs: 2, sm: 2.5, md: 3 },
                    py: { xs: 0.75, sm: 1 },
                    '&:hover': {
                      borderColor: '#dc2626',
                      backgroundColor: '#fef2f2'
                    }
                  }}
                >
                  Reset
                </Button>
              )}
            </Box>
          </Box>
        </Box>



        {/* Search and Filter Bar */}
        <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderBottom: '1px solid #f3f4f6' }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 2.5, md: 3 }, 
            alignItems: { xs: 'stretch', sm: 'center' },
            mt: { xs: -3, sm: -2.5, md: -5 }
          }}>
            {/* Search Input */}
            <TextField
              placeholder="Search records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="small"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#9ca3af', fontSize: { xs: '18px', sm: '20px' } }} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                minWidth: { xs: '100%', sm: '170px', md: '350px', lg: '800px', xl: '900px' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#d1d5db',
                  },
                  '&:hover fieldset': {
                    borderColor: '#9ca3af',
                  },
                },
              }}
            />
            

            


            {/* Status Filter */}
            <FormControl sx={{ minWidth: { xs: '100%', sm: 120 } }} size="small">
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                displayEmpty
                sx={{
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#d1d5db',
                  },
                }}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="present">Present</MenuItem>
                <MenuItem value="absent">Absent</MenuItem>
                <MenuItem value="late">Late</MenuItem>
                <MenuItem value="halfDay">Half Day</MenuItem>
              </Select>
            </FormControl>

            {/* Date Filter */}
            <FormControl sx={{ minWidth: { xs: '100%', sm: '120px', md: 140 } }} size="small">
              <Select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                displayEmpty
                sx={{
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#d1d5db',
                  },
                }}
              >
                <MenuItem value="all">All Time</MenuItem>
                <MenuItem value="thisMonth">This Month</MenuItem>
                <MenuItem value="lastMonth">Last Month</MenuItem>
                <MenuItem value="thisQuarter">This Quarter</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* Attendance Records Table */}
        <Box sx={{ p: { xs: 0, sm: 0, md: 0 } }}>
          <TableContainer component={Paper} sx={{ boxShadow: 'none', borderRadius: 0 }}>
            <Table sx={{ minWidth: { xs: 300, sm: 500, md: 650 } }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f9fafb' }}>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Date
                  </TableCell>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Day
                  </TableCell>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Status
                  </TableCell>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Check In
                  </TableCell>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Check Out
                  </TableCell>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Total Hours
                  </TableCell>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Break Time
                  </TableCell>
                  <TableCell sx={{ 
                    fontWeight: 600, 
                    color: '#374151', 
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                    padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                  }}>
                    Overtime
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendanceData.length > 0 ? (
                  attendanceData.map((row) => (
                    <TableRow 
                      key={row.id}
                      sx={{ 
                        '&:hover': { backgroundColor: '#f9fafb' },
                        borderBottom: '1px solid #f3f4f6'
                      }}
                    >
                      <TableCell sx={{ 
                        color: '#374151', 
                        fontWeight: 500,
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                      }}>
                        {row.date}
                      </TableCell>
                      <TableCell sx={{ 
                        color: '#6b7280',
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                      }}>
                        {row.day}
                      </TableCell>
                      <TableCell sx={{ padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' } }}>
                        <Chip
                          label={row.status}
                          size="small"
                          sx={{
                            backgroundColor: getStatusBackground(row.status),
                            color: getStatusColor(row.status),
                            fontWeight: 500,
                            borderRadius: '16px',
                            px: 1,
                            fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.875rem' }
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ 
                        color: '#374151', 
                        fontWeight: 500,
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                      }}>
                        {row.checkIn}
                      </TableCell>
                      <TableCell sx={{ 
                        color: '#374151', 
                        fontWeight: 500,
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                      }}>
                        {row.checkOut}
                      </TableCell>
                      <TableCell sx={{ 
                        color: '#374151', 
                        fontWeight: 500,
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                      }}>
                        {row.totalHours}
                      </TableCell>
                      <TableCell sx={{ 
                        color: '#6b7280',
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                      }}>
                        {row.breakTime}
                      </TableCell>
                      <TableCell sx={{ 
                        color: row.overtime !== '-' ? '#3b82f6' : '#6b7280',
                        fontWeight: row.overtime !== '-' ? 500 : 400,
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                        padding: { xs: '8px 4px', sm: '12px 8px', md: '16px' }
                      }}>
                        {row.overtime}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} sx={{ textAlign: 'center', py: 4 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body1" sx={{ color: '#6b7280', mb: 1 }}>
                          No records found
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                          Try adjusting your search or filter criteria
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    colSpan={8}
                    count={totalRecords}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    slotProps={{
                      select: {
                        inputProps: {
                          'aria-label': 'rows per page',
                        },
                        native: true,
                      },
                    }}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                    sx={{
                      '& .MuiTablePagination-selectLabel': {
                        color: '#6b7280',
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' }
                      },
                      '& .MuiTablePagination-displayedRows': {
                        color: '#6b7280',
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' }
                      },
                      '& .MuiTablePagination-select': {
                        color: '#6b7280',
                        fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' }
                      },
                      '& .MuiTablePagination-selectIcon': {
                        color: '#6b7280',
                      },
                    }}
                  />
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        </Box>
      </Card>

      {/* Filter Dialog */}
      {showFilterDialog && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 2
          }}
          onClick={() => setShowFilterDialog(false)}
        >
          <Card
            sx={{
              maxWidth: 400,
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Filter Options
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                  Status
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="all">All Status</MenuItem>
                    <MenuItem value="present">Present</MenuItem>
                    <MenuItem value="absent">Absent</MenuItem>
                    <MenuItem value="late">Late</MenuItem>
                    <MenuItem value="half day">Half Day</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                  Date Range
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="all">All Time</MenuItem>
                    <MenuItem value="thisMonth">This Month</MenuItem>
                    <MenuItem value="lastMonth">Last Month</MenuItem>
                    <MenuItem value="thisQuarter">This Quarter</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => setShowFilterDialog(false)}
                  sx={{ borderColor: '#d1d5db', color: '#374151' }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => setShowFilterDialog(false)}
                  sx={{ backgroundColor: '#3b82f6' }}
                >
                  Apply
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}

    </Box>
  );
};

export default AttendanceTableView; 