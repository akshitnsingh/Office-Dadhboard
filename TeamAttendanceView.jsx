import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Chip,
  Avatar,
  Grid,
  IconButton
} from '@mui/material';
import {
  Search as SearchIcon,
  CalendarMonth as CalendarIcon,
  CheckCircle as PresentIcon,
  Cancel as AbsentIcon,
  Warning as LateIcon,
  AccessTime as HalfDayIcon
} from '@mui/icons-material';

// Import data and utility functions
import { 
  teamData, 
  getFilteredTeamData, 
  getTeamCounts, 
  getStatusColor, 
  getStatusBackground 
} from '../../../data/teamAttendanceData';

/**
 * TeamAttendanceView Component
 * Displays team attendance overview with employee cards showing individual attendance status
 */
const TeamAttendanceView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  // Use imported team data
  const teamDataArray = teamData;

  // Get status icon component
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Present':
        return <PresentIcon sx={{ fontSize: { xs: '14px', sm: '16px', md: '18px' }, color: '#16a34a' }} />;
      case 'Absent':
        return <AbsentIcon sx={{ fontSize: { xs: '14px', sm: '16px', md: '18px' }, color: '#dc2626' }} />;
      case 'Half Day':
        return <HalfDayIcon sx={{ fontSize: { xs: '14px', sm: '16px', md: '18px' }, color: '#64748b' }} />;
      case 'Late':
        return <LateIcon sx={{ fontSize: { xs: '14px', sm: '16px', md: '18px' }, color: '#ea580c' }} />;
      default:
        return null;
    }
  };

  // Filter team data using imported function
  const filteredTeam = getFilteredTeamData(teamDataArray, searchTerm, statusFilter, departmentFilter);

  // Get dynamic counts using imported function
  const { presentCount, absentCount, lateCount, totalCount } = getTeamCounts(filteredTeam);

  return (
    <Box>
      {/* Attendance Summary Cards */}
      <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
        {/* Present Today Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#dcfce7',
            border: '1px solid #dcfce7',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: '100%',
            minHeight: { xs: '80px', sm: '90px', md: '80px', lg: '70px', xl: '60px' },
            minWidth: { xs: '255px', sm: '230px', md: '340px', lg: '270px', xl: '300px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 } }}>
                <Box sx={{ 
                  width: { xs: '36px', sm: '40px', md: '48px' }, 
                  height: { xs: '36px', sm: '40px', md: '48px' }, 
                  backgroundColor: '#16a34a',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <PresentIcon sx={{ fontSize: { xs: '18px', sm: '20px', md: '24px' }, color: '#ffffff' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#111827', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' }
                  }}>
                    {presentCount}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' }
                  }}>
                    Present Today
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Absent Today Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#fef2f2',
            border: '1px solid #fef2f2',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: '100%',
            minHeight: { xs: '80px', sm: '90px', md: '80px', lg: '70px', xl: '60px' },
            minWidth: { xs: '255px', sm: '230px', md: '340px', lg: '270px', xl: '300px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 } }}>
                <Box sx={{ 
                  width: { xs: '36px', sm: '40px', md: '48px' }, 
                  height: { xs: '36px', sm: '40px', md: '48px' }, 
                  backgroundColor: '#dc2626',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <AbsentIcon sx={{ fontSize: { xs: '18px', sm: '20px', md: '24px' }, color: '#ffffff' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#111827', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' }
                  }}>
                    {absentCount}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' }
                  }}>
                    Absent Today
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Late Today Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#fff7ed',
            border: '1px solid #fff7ed',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: '100%',
            minHeight: { xs: '80px', sm: '90px', md: '80px', lg: '70px', xl: '60px' },
            minWidth: { xs: '255px', sm: '230px', md: '340px', lg: '270px', xl: '300px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 } }}>
                <Box sx={{ 
                  width: { xs: '36px', sm: '40px', md: '48px' }, 
                  height: { xs: '36px', sm: '40px', md: '48px' }, 
                  backgroundColor: '#ea580c',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <LateIcon sx={{ fontSize: { xs: '18px', sm: '20px', md: '24px' }, color: '#ffffff' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#111827', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' }
                  }}>
                    {lateCount}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' }
                  }}>
                    Late Today
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Total Employees Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 2,
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            height: '100%',
            minHeight: { xs: '80px', sm: '90px', md: '80px', lg: '70px', xl: '60px' },
            minWidth: { xs: '255px', sm: '230px', md: '340px', lg: '270px', xl: '300px' }
          }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 } }}>
                <Box sx={{ 
                  width: { xs: '36px', sm: '40px', md: '48px' }, 
                  height: { xs: '36px', sm: '40px', md: '48px' }, 
                  backgroundColor: '#3b82f6',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Box sx={{ fontSize: { xs: '18px', sm: '20px', md: '24px' }, color: '#ffffff' }}>👥</Box>
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ 
                    color: '#111827', 
                    fontWeight: 700,
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' }
                  }}>
                    {totalCount}
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    color: '#6b7280', 
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', sm: '0.875rem', md: '1rem' }
                  }}>
                    Total Employees
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Team Attendance Card */}
      <Card sx={{ 
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: 3,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        {/* Header Section */}
        <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: { xs: 1.5, sm: 2 } }}>
            <Box>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700, 
                  color: '#1e293b',
                  mb: { xs: 0.5, sm: 1 },
                  fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2.125rem' }
                }}
              >
                Team Attendance
              </Typography>
              <Typography 
                variant="h6" 
                sx={{ 
                  color: '#64748b',
                  fontWeight: 400,
                  fontSize: { xs: '0.875rem', sm: '1rem', md: '1.25rem' }
                }}
              >
                Overview of today's attendance by employee
              </Typography>
            </Box>
            
            {/* Reset Filters Button - Top Right */}
            {(searchTerm || statusFilter !== 'all' || departmentFilter !== 'all') && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setDepartmentFilter('all');
                }}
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
                Reset Filters
              </Button>
            )}
          </Box>
        </Box>

        {/* Search and Filter Bar */}
        <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 2.5, md: 3 }, 
            alignItems: { xs: 'stretch', sm: 'center' },
            mt: { xs: -2, sm: -2.5, md: -4 }
          }}>
            {/* Search Input */}
            <TextField
              placeholder="Search by name, department, or status..."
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
                minWidth: { xs: '100%', sm: '150px', md: '300px', lg: '700px', xl: '826px' },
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
            <FormControl sx={{ minWidth: { xs: '100%', sm: '120px', md: '140px', lg: '160px', xl: '160px' } }} size="small">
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
                <MenuItem value="half day">Half Day</MenuItem>
              </Select>
            </FormControl>

            {/* Department Filter */}
            <FormControl sx={{ minWidth: { xs: '100%', sm: '140px', md: '160px', lg: '180px', xl: '180px' } }} size="small">
              <Select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                displayEmpty
                sx={{
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#d1d5db',
                  },
                }}
              >
                <MenuItem value="all">All Departments</MenuItem>
                <MenuItem value="engineering">Engineering</MenuItem>
                <MenuItem value="design">Design</MenuItem>
                <MenuItem value="marketing">Marketing</MenuItem>
                <MenuItem value="sales">Sales</MenuItem>
                <MenuItem value="hr">HR</MenuItem>
                <MenuItem value="finance">Finance</MenuItem>
              </Select>
            </FormControl>


          </Box>
        </Box>

        {/* Team Attendance Cards Grid */}
        <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
          {filteredTeam.length > 0 ? (
            <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
              {filteredTeam.map((employee) => (
                <Grid item xs={12} sm={6} md={4} lg={4} xl={4} key={employee.id}>
                  <Card sx={{ 
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    mt: { xs: -1, sm: -1, md: -1 },
                    borderRadius: 2,
                    minWidth: { xs: '219px', sm: '450px', md: '312px', lg: '350px', xl: '390px' },
                    minHeight: { xs: '280px', sm: '300px', md: '350px', lg: '105%', xl: '350px' },
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                    height: '100%',
                    position: 'relative',
                    '&:hover': {
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      transform: 'translateY(-2px)',
                      transition: 'all 0.2s ease-in-out'
                    }
                  }}>
                    {/* Status Icon - Top Right */}
                    <Box sx={{ 
                      position: 'absolute', 
                      top: { xs: 8, sm: 10, md: 12 }, 
                      right: { xs: 8, sm: 10, md: 12 } 
                    }}>
                      {getStatusIcon(employee.status)}
                    </Box>

                    <CardContent sx={{ p: { xs: 1.25, sm: 1.75, md: 2 } }}>
                      {/* Employee Header */}
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: { xs: 1.25, sm: 1.75, md: 2 } }}>
                        <Avatar 
                          sx={{ 
                            width: { xs: 32, sm: 36, md: 40 }, 
                            height: { xs: 32, sm: 36, md: 40 }, 
                            backgroundColor: employee.avatarColor,
                            fontSize: { xs: '14px', sm: '15px', md: '16px' },
                            fontWeight: 600,
                            mr: { xs: 1.25, sm: 1.5 }
                          }}
                        >
                          {employee.initials}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" sx={{ 
                            color: '#1e293b', 
                            fontWeight: 600,
                            mb: { xs: 0.2, sm: 0.35 },
                            fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1.05rem' }
                          }}>
                            {employee.name}
                          </Typography>
                          <Typography variant="body2" sx={{ 
                            color: '#6b7280',
                            fontWeight: 500,
                            fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' }
                          }}>
                            {employee.department}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Status Chip */}
                      <Box sx={{ mb: { xs: 0.75, sm: 1, md: 1.25 }, display: 'flex', justifyContent: 'center' }}>
                        <Chip
                          label={employee.status}
                          size="small"
                          sx={{
                            backgroundColor: getStatusBackground(employee.status),
                            color: getStatusColor(employee.status),
                            fontWeight: 600,
                            borderRadius: '16px',
                            px: 0.5,
                            fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' }
                          }}
                        />
                      </Box>
                      <Box sx={{ borderTop: '1px solid #e5e7eb', my: { xs: 0.6, sm: 0.9, md: 1.1 } }} />

                      {/* Check In/Out Times */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: { xs: 0.9, sm: 1.1 } }}>
                        <Box>
                          <Typography variant="body2" sx={{ 
                            color: '#6b7280', 
                            mb: { xs: 0.15, sm: 0.3 },
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.75rem' }
                          }}>
                            Check In
                          </Typography>
                          <Typography variant="body1" sx={{ 
                            color: '#374151', 
                            fontWeight: 700,
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }
                          }}>
                            {employee.checkIn}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="body2" sx={{ 
                            color: '#6b7280', 
                            mb: { xs: 0.15, sm: 0.3 },
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.75rem' }
                          }}>
                            Check Out
                          </Typography>
                          <Typography variant="body1" sx={{ 
                            color: '#374151', 
                            fontWeight: 700,
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }
                          }}>
                            {employee.checkOut}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ borderTop: '1px solid #e5e7eb', my: { xs: 0.6, sm: 0.9, md: 1.1 } }} />

                      {/* Hours Worked */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: { xs: 0.9, sm: 1.1 } }}>
                        <Box>
                          <Typography variant="body2" sx={{ 
                            color: '#6b7280', 
                            mb: { xs: 0.15, sm: 0.3 },
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.75rem' }
                          }}>
                            Today
                          </Typography>
                          <Typography variant="body1" sx={{ 
                            color: '#374151', 
                            fontWeight: 700,
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }
                          }}>
                            {employee.todayHours}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="body2" sx={{ 
                            color: '#6b7280', 
                            mb: { xs: 0.15, sm: 0.3 },
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.75rem' }
                          }}>
                            This Week
                          </Typography>
                          <Typography variant="body1" sx={{ 
                            color: '#374151', 
                            fontWeight: 700,
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }
                          }}>
                            {employee.weekHours}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ borderTop: '1px solid #e5e7eb', my: { xs: 0.6, sm: 0.9, md: 1.1 } }} />

                      {/* Overtime */}
                      {employee.overtime && (
                        <Box sx={{ mb: { xs: 1, sm: 1.25, md: 1.5 }, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ 
                            color: '#6b7280',
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.75rem' }
                          }}>
                            Overtime
                          </Typography>
                          <Chip
                            label={employee.overtime}
                            size="small"
                            variant="outlined"
                            sx={{
                              borderColor: '#1d4ed8',
                              color: '#1d4ed8',
                              backgroundColor: 'transparent',
                              fontWeight: 600,
                              borderRadius: '16px',
                              height: { xs: 22, sm: 24, md: 26 },
                              px: 0.75,
                              '& .MuiChip-label': { px: 0.75, py: 0 },
                              fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' }
                            }}
                          />
                        </Box>
                      )}
                      {employee.overtime && <Box sx={{ borderTop: '1px solid #e5e7eb', my: { xs: 0.6, sm: 0.9, md: 1.1 } }} />}

                      {/* View History Button */}
                      <Button
                        variant="outlined"
                        startIcon={<CalendarIcon />}
                        fullWidth
                        size="small"
                        sx={{
                          borderColor: '#d1d5db',
                          color: '#374151',
                          textTransform: 'none',
                          fontWeight: 500,
                          fontSize: { xs: '0.68rem', sm: '0.72rem', md: '0.78rem' },
                          mt: { xs: 1, sm: 1.25, md: 1.5 },
                          '&:hover': {
                            borderColor: '#9ca3af',
                            backgroundColor: '#f9fafb'
                          }
                        }}
                      >
                        View History
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <Typography variant="h6" sx={{ color: '#6b7280', mb: 2 }}>
                No employees found
              </Typography>
              <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                Try adjusting your search or filter criteria
              </Typography>
            </Box>
          )}
        </Box>
      </Card>
    </Box>
  );
};

export default TeamAttendanceView; 