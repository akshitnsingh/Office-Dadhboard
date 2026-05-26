import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  IconButton,
  Paper,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  CalendarMonth as CalendarIcon,
  ChevronLeft as LeftArrowIcon,
  ChevronRight as RightArrowIcon
} from '@mui/icons-material';

/**
 * AttendanceCalendarView Component
 * Displays a calendar interface with attendance status indicators and legend
 */
const AttendanceCalendarView = () => {
  const [currentMonth, setCurrentMonth] = useState('January 2025');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [selectedDateKey, setSelectedDateKey] = useState(null);

  // Sample attendance data for different months
  const attendanceData = {
    // January 2025
    '2025-01-01': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-01-02': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-01-03': { status: 'Late', color: '#ea580c', letter: 'L' },
    '2025-01-06': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-01-07': { status: 'Half Day', color: '#3b82f6', letter: 'H' },
    '2025-01-08': { status: 'Absent', color: '#dc2626', letter: 'A' },
    '2025-01-09': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-01-10': { status: 'Present', color: '#16a34a', letter: 'P' },
    
    // February 2025
    '2025-02-03': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-02-04': { status: 'Late', color: '#ea580c', letter: 'L' },
    '2025-02-05': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-02-06': { status: 'Half Day', color: '#3b82f6', letter: 'H' },
    '2025-02-07': { status: 'Absent', color: '#dc2626', letter: 'A' },
    
    // March 2025
    '2025-03-03': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-03-04': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-03-05': { status: 'Late', color: '#ea580c', letter: 'L' },
    '2025-03-06': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2025-03-07': { status: 'Half Day', color: '#3b82f6', letter: 'H' },
    
    // December 2024
    '2024-12-02': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2024-12-03': { status: 'Late', color: '#ea580c', letter: 'L' },
    '2024-12-04': { status: 'Present', color: '#16a34a', letter: 'P' },
    '2024-12-05': { status: 'Absent', color: '#dc2626', letter: 'A' },
    '2024-12-06': { status: 'Present', color: '#16a34a', letter: 'P' }
  };

  // Optional detailed data for selected dates
  const attendanceDetails = {
    '2025-01-10': { status: 'Present', checkIn: '09:05', checkOut: '17:35', totalHours: '8.5h' },
    '2025-01-03': { status: 'Late', checkIn: '09:30', checkOut: '17:30', totalHours: '8.5h' },
    '2025-01-08': { status: 'Absent', checkIn: null, checkOut: null, totalHours: null },
    '2025-01-07': { status: 'Half Day', checkIn: '09:00', checkOut: '13:00', totalHours: '8.5h' }
  };

  // Function to generate calendar data for any month
  const generateCalendarData = (month, year) => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const monthIndex = months.indexOf(month);
    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    const calendarData = [];
    let currentDay = 1;
    
    // Generate weeks
    for (let week = 0; week < 6; week++) {
      const weekData = [];
      
      for (let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek++) {
        if (week === 0 && dayOfWeek < startingDayOfWeek) {
          // Empty cells before the first day of the month
          weekData.push({ day: '', status: null });
        } else if (currentDay > daysInMonth) {
          // Empty cells after the last day of the month
          weekData.push({ day: '', status: null });
        } else {
          // Regular day with potential attendance data
          const dateKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(currentDay).padStart(2, '0')}`;
          const status = attendanceData[dateKey]?.status || null;
          
          weekData.push({ 
            day: currentDay, 
            status: status 
          });
          currentDay++;
        }
      }
      
      calendarData.push(weekData);
      
      // Stop if we've filled all days
      if (currentDay > daysInMonth) break;
    }
    
    return calendarData;
  };

  // Generate calendar data for current month
  const calendarData = generateCalendarData(
    currentMonth.split(' ')[0], 
    parseInt(currentMonth.split(' ')[1])
  );

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getStatusInfo = (day) => {
    if (!day || !day.status) return null;
    
    const statusMap = {
      'Present': { color: '#16a34a', letter: 'P' },
      'Late': { color: '#ea580c', letter: 'L' },
      'Half Day': { color: '#3b82f6', letter: 'H' },
      'Absent': { color: '#dc2626', letter: 'A' }
    };
    
    return statusMap[day.status];
  };

  const getStatusDisplay = (status) => {
    const map = {
      'Present': { label: 'PRESENT', color: '#16a34a' },
      'Late': { label: 'LATE', color: '#ea580c' },
      'Half Day': { label: 'HALF DAY', color: '#3b82f6' },
      'Absent': { label: 'ABSENT', color: '#dc2626' }
    };
    return map[status] || { label: status, color: '#6b7280' };
  };

  const getAttendanceDetails = (dateKey) => {
    const base = attendanceData[dateKey];
    if (!base) return null;
    const extra = attendanceDetails[dateKey] || { status: base.status, checkIn: null, checkOut: null, totalHours: null };
    return { ...extra };
  };

  const formatDateHeader = (dateKey) => {
    const [y, m, d] = dateKey.split('-').map(v => parseInt(v));
    const date = new Date(y, m - 1, d);
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${weekdays[date.getDay()]}, ${months[date.getMonth()]} ${d}`;
  };

  const handlePreviousMonth = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const currentYear = parseInt(currentMonth.split(' ')[1]);
    const currentMonthIndex = months.indexOf(currentMonth.split(' ')[0]);
    
    let newMonthIndex = currentMonthIndex - 1;
    let newYear = currentYear;
    
    if (newMonthIndex < 0) {
      newMonthIndex = 11;
      newYear = currentYear - 1;
    }
    
    const newMonth = `${months[newMonthIndex]} ${newYear}`;
    setCurrentMonth(newMonth);
    
    // Regenerate calendar data for the new month
    const newCalendarData = generateCalendarData(months[newMonthIndex], newYear);
    // Note: The calendarData will automatically update on next render
  };

  const handleNextMonth = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const currentYear = parseInt(currentMonth.split(' ')[1]);
    const currentMonthIndex = months.indexOf(currentMonth.split(' ')[0]);
    
    let newMonthIndex = currentMonthIndex + 1;
    let newYear = currentYear;
    
    if (newMonthIndex > 11) {
      newMonthIndex = 0;
      newYear = currentYear + 1;
    }
    
    const newMonth = `${months[newMonthIndex]} ${newYear}`;
    setCurrentMonth(newMonth);
    
    // Regenerate calendar data for the new month
    const newCalendarData = generateCalendarData(months[newMonthIndex], newYear);
    // Note: The calendarData will automatically update on next render
  };

  const handleDateClick = (day) => {
    if (day && day.status) {
      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      const year = parseInt(currentMonth.split(' ')[1]);
      const monthIndex = months.indexOf(currentMonth.split(' ')[0]);
      const dateKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day.day).padStart(2, '0')}`;
      setSelectedDateKey(dateKey);
    }
  };

  return (
    <Box>
      <Grid container spacing={{ xs: 2, sm: 1.5 }}>
        {/* Calendar Card - Left Side */}
        <Grid item xs={12} sm={8} md={8}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            height: '100%',
            minWidth: { xs: '100%', sm: '100%', md: '100%', lg: '600px', xl: '750px' }
          }}>
            <CardContent sx={{ p: { xs: 0.5, sm: 1, md: 1.5, lg: 2, xl: 3 } }}>
              {/* Calendar Header */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: { xs: 1, sm: 1.5, md: 2, lg: 2.5, xl: 3 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarIcon sx={{ fontSize: { xs: '16px', sm: '18px', md: '20px', lg: '22px', xl: '24px' }, color: '#3b82f6' }} />
                  <Typography variant="h4" sx={{ 
                    fontWeight: 700, 
                    color: '#1e293b',
                    fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem', lg: '1.5rem', xl: '2.125rem' }
                  }}>
                    {currentMonth}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton 
                    onClick={handlePreviousMonth}
                    size={isMobile ? "small" : "medium"}
                    sx={{ 
                      border: '1px solid #d1d5db',
                      '&:hover': { backgroundColor: '#f3f4f6' }
                    }}
                  >
                    <LeftArrowIcon />
                  </IconButton>
                  <IconButton 
                    onClick={handleNextMonth}
                    size={isMobile ? "small" : "medium"}
                    sx={{ 
                      border: '1px solid #d1d5db',
                      '&:hover': { backgroundColor: '#f3f4f6' }
                    }}
                  >
                    <RightArrowIcon />
                  </IconButton>
                </Box>
              </Box>

              {/* Instruction Text */}
              <Typography variant="body1" sx={{ 
                color: '#6b7280',
                mb: { xs: 1, sm: 1.5, md: 2, lg: 2.5, xl: 3 },
                fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem', lg: '1rem' }
              }}>
                Click on any date to view attendance details
              </Typography>

              {/* Calendar Grid */}
              {/* Days of Week Header */}
              <Grid container sx={{ mb: 0.5 }}>
                {daysOfWeek.map((day) => (
                  <Grid item xs={1.5} key={day}>
                    <Box sx={{ 
                      textAlign: 'center',
                      py: { xs: 0.15, sm: 0.25, md: 0.5, lg: 1 },
                      px: { xs: 0.25, sm: 0.35, md: 1, lg: 2, xl: 4 },
                      fontWeight: 600,
                      color: '#374151',
                      fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.8rem', lg: '0.9rem' },
                      minHeight: { xs: '20px', sm: '25px', md: '30px', lg: '35px', xl: '40px' },
                      minWidth: { xs: '35px', sm: '40px', md: '60px', lg: '80px', xl: '120px' },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {day}
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Calendar Dates */}
              {calendarData.map((week, weekIndex) => (
                <Grid container key={weekIndex} sx={{ mb: 0.15 }}>
                  {week.map((day, dayIndex) => (
                    <Grid item xs={1.5} key={dayIndex}>
                      <Box 
                        sx={{ 
                          textAlign: 'center',
                          py: { xs: 0.25, sm: 1.7, md: 2, lg: 1, xl: 1.5 },
                          px: { xs: 0.25, sm: 0.35, md: 1, lg: 2, xl: 4 },
                          minHeight: { xs: '28px', sm: '42px', md: '50px', lg: '45px', xl: '55px' },
                          minWidth: { xs: '35px', sm: '40px', md: '60px', lg: '80px', xl: '120px' },
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: day && day.status ? 'pointer' : 'default',
                          '&:hover': day && day.status ? {
                            backgroundColor: '#f3f4f6',
                            borderRadius: 1
                          } : {}
                        }}
                        onClick={() => handleDateClick(day)}
                      >
                        {day.day && (
                          <>
                            <Typography variant="body1" sx={{ 
                              color: '#374151',
                              fontWeight: 500,
                              mb: { xs: 0.1, sm: 0.15, md: 0.25, lg: 0.5 },
                              fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem', lg: '1rem', xl: '1.1rem' }
                            }}>
                              {day.day}
                            </Typography>
                            {day.status && (
                              <Box sx={{ 
                                width: { xs: '14px', sm: '16px', md: '20px', lg: '24px', xl: '28px' },
                                height: { xs: '14px', sm: '16px', md: '20px', lg: '24px', xl: '28px' },
                                backgroundColor: getStatusInfo(day).color,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#ffffff',
                                fontSize: { xs: '7px', sm: '8px', md: '9px', lg: '10px', xl: '11px' },
                                fontWeight: 600
                              }}>
                                {getStatusInfo(day).letter}
                              </Box>
                            )}
                          </>
                        )}
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Legend Card - Right Side - Always show */}
        <Grid item xs={12} sm={4} md={4}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            minWidth: { xs: '250px', sm: '178px', md: '247px', lg: '520px', xl: '359px' }
          }}>
            <CardContent sx={{ p: { xs: 1, sm: 1.5, md: 2, lg: 2.5, xl: 3 } }}>
              <Typography variant="h5" sx={{ 
                fontWeight: 600,
                color: '#374151',
                mb: { xs: 1, sm: 1.5, md: 2, lg: 2.5, xl: 3 },
                fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem', lg: '1.5rem', xl: '1.5rem' }
              }}>
                Legend
              </Typography>

              {/* Status Definitions */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 0.75, sm: 1, md: 1.5, lg: 2 } }}>
                {/* Present */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.75, sm: 1, md: 1.5, lg: 2 } }}>
                  <Box sx={{ 
                    width: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    height: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    backgroundColor: '#16a34a',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontSize: { xs: '8px', sm: '9px', md: '10px', lg: '11px', xl: '12px' },
                    fontWeight: 600
                  }}>
                    P
                  </Box>
                  <Typography variant="body1" sx={{ 
                    color: '#374151', 
                    fontWeight: 500,
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem', lg: '1rem' }
                  }}>
                    Present
                  </Typography>
                </Box>

                {/* Late */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.75, sm: 1, md: 1.5, lg: 2 } }}>
                  <Box sx={{ 
                    width: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    height: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    backgroundColor: '#ea580c',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontSize: { xs: '8px', sm: '9px', md: '10px', lg: '11px', xl: '12px' },
                    fontWeight: 600
                  }}>
                    L
                  </Box>
                  <Typography variant="body1" sx={{ 
                    color: '#374151', 
                    fontWeight: 500,
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem', lg: '1rem' }
                  }}>
                    Late
                  </Typography>
                </Box>

                {/* Half Day */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.75, sm: 1, md: 1.5, lg: 2 } }}>
                  <Box sx={{ 
                    width: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    height: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    backgroundColor: '#3b82f6',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontSize: { xs: '8px', sm: '9px', md: '10px', lg: '11px', xl: '12px' },
                    fontWeight: 600
                  }}>
                    H
                  </Box>
                  <Typography variant="body1" sx={{ 
                    color: '#374151', 
                    fontWeight: 500,
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem', lg: '1rem' }
                  }}>
                    Half Day
                  </Typography>
                </Box>

                {/* Absent */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.75, sm: 1, md: 1.5, lg: 2 } }}>
                  <Box sx={{ 
                    width: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    height: { xs: '20px', sm: '22px', md: '24px', lg: '26px', xl: '30px' },
                    backgroundColor: '#dc2626',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontSize: { xs: '8px', sm: '9px', md: '10px', lg: '11px', xl: '12px' },
                    fontWeight: 600
                  }}>
                    A
                  </Box>
                  <Typography variant="body1" sx={{ 
                    color: '#374151', 
                    fontWeight: 500,
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem', lg: '1rem' }
                  }}>
                    Absent
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Details Card - shows only when a date with data is selected */}
          {selectedDateKey && getAttendanceDetails(selectedDateKey) && (
            <Card sx={{ 
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: 3,
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              mt: { xs: 1.5, sm: 2 }
            }}>
              <CardContent sx={{ p: { xs: 1, sm: 1.5, md: 2, lg: 2.5, xl: 3 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: { xs: 0.75, sm: 1 } }}>
                  <Typography variant="h5" sx={{ 
                    fontWeight: 600,
                    color: '#111827',
                    fontSize: { xs: '0.95rem', sm: '0.8rem', md: '1.2rem', lg: '1.5rem', xl: '1.5rem' }
                  }}>
                    {formatDateHeader(selectedDateKey)}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#6b7280', mb: { xs: 1, sm: 1.5 }, fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' } }}>
                  Attendance Details
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', my: { xs: 1, sm: 1.25 } }}>
                  {(() => {
                    const detail = getAttendanceDetails(selectedDateKey);
                    const disp = getStatusDisplay(detail.status);
                    return (
                      <Box sx={{
                        backgroundColor: disp.color,
                        color: '#ffffff',
                        px: 1.25,
                        py: 0.5,
                        borderRadius: 9999,
                        fontWeight: 700,
                        fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.75rem' }
                      }}>
                        {disp.label}
                      </Box>
                    );
                  })()}
                </Box>

                {(() => {
                  const detail = getAttendanceDetails(selectedDateKey);
                  const dash = '—';
                  return (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body1" sx={{ color: '#374151', fontSize: { xs: '0.8rem', sm: '0.85rem', md: '1rem' } }}>Check In:</Typography>
                        <Typography variant="body1" sx={{ color: '#111827', fontWeight: 600, fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}>{detail.checkIn || dash}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body1" sx={{ color: '#374151', fontSize: { xs: '0.8rem', sm: '0.85rem', md: '1rem' } }}>Check Out:</Typography>
                        <Typography variant="body1" sx={{ color: '#111827', fontWeight: 600, fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}>{detail.checkOut || dash}</Typography>
                      </Box>
                      <Box sx={{ borderTop: '1px solid #e5e7eb', my: 1 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body1" sx={{ color: '#374151', fontSize: { xs: '0.8rem', sm: '0.85rem', md: '1rem' } }}>Total Hours:</Typography>
                        <Typography variant="body1" sx={{ color: '#111827', fontWeight: 600, fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}>{detail.totalHours || dash}</Typography>
                      </Box>
                    </Box>
                  );
                })()}
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default AttendanceCalendarView; 