import React, { useState, useEffect } from 'react';

/**
 * DashboardView Component with Persistent Attendance State
 * 
 * This component maintains attendance state across navigation using global window storage.
 * When you navigate away from this view and come back, all attendance data will remain
 * exactly as it was, including:
 * - Current status (checked in/out, on break)
 * - Check-in time
 * - Break start/end times
 * - Total break time
 * - Today's hours worked
 * - Recent activity history
 * 
 * Key Features:
 * - Attendance state persists across route changes
 * - No data loss when navigating between views
 * - Real-time monitoring continues in background
 * - All timestamps and calculations are preserved
 */
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid
} from '@mui/material';

import { startIdleMonitor, stopIdleMonitor, notifyIdle, notifyActive } from '../monitoring';
import { sendHrNotification } from '../realtime/channel';

/**
 * DashboardView Component
 * Displays the main dashboard with current status, today's hours, weekly summary, and recent activity
 */
const DashboardView = () => {
  // State management for attendance tracking with persistence
  const [currentStatus, setCurrentStatus] = useState(() => {
    // Restore from global storage or use default
    return window.attendanceCurrentStatus || 'checkedOut';
  });
  const [checkInTime, setCheckInTime] = useState(() => {
    return window.attendanceCheckInTime || null;
  });
  const [breakStartTime, setBreakStartTime] = useState(() => {
    return window.attendanceBreakStartTime ? new Date(window.attendanceBreakStartTime) : null;
  });
  const [breakEndTime, setBreakEndTime] = useState(() => {
    return window.attendanceBreakEndTime ? new Date(window.attendanceBreakEndTime) : null;
  });
  const [totalBreakTime, setTotalBreakTime] = useState(() => {
    return window.attendanceTotalBreakTime || 0;
  });
  const [todayHours, setTodayHours] = useState(() => {
    return window.attendanceTodayHours || 0;
  });
  const [recentActivities, setRecentActivities] = useState(() => {
    return window.attendanceRecentActivities || [
      { action: 'Checked In', time: '09:15 AM', date: 'Today', icon: '✅', color: '#16a34a' },
      { action: 'Break Started', time: '12:30 PM', date: 'Today', icon: '⚠️', color: '#ea580c' },
      { action: 'Break Ended', time: '01:15 PM', date: 'Today', icon: '✅', color: '#16a34a' },
      { action: 'Checked Out', time: '05:30 PM', date: 'Yesterday', icon: '✅', color: '#16a34a' }
    ];
  });

  // Wrapper functions to update both local state and global storage
  const updateCurrentStatus = (newStatus) => {
    setCurrentStatus(newStatus);
    window.attendanceCurrentStatus = newStatus;
  };

  const updateCheckInTime = (newTime) => {
    setCheckInTime(newTime);
    window.attendanceCheckInTime = newTime;
  };

  const updateBreakStartTime = (newTime) => {
    setBreakStartTime(newTime);
    window.attendanceBreakStartTime = newTime ? newTime.toISOString() : null;
  };

  const updateBreakEndTime = (newTime) => {
    setBreakEndTime(newTime);
    window.attendanceBreakEndTime = newTime ? newTime.toISOString() : null;
  };

  const updateTotalBreakTime = (newTime) => {
    setTotalBreakTime(newTime);
    window.attendanceTotalBreakTime = newTime;
  };

  const updateTodayHours = (newHours) => {
    setTodayHours(newHours);
    window.attendanceTodayHours = newHours;
  };

  const updateRecentActivities = (newActivities) => {
    setRecentActivities(newActivities);
    window.attendanceRecentActivities = newActivities;
  };

  // Handle new day reset while preserving persistent state
  useEffect(() => {
    const checkNewDay = () => {
      const now = new Date();
      const lastCheckInDate = window.attendanceLastCheckInDate;
      
      if (lastCheckInDate) {
        const lastDate = new Date(lastCheckInDate);
        const isNewDay = now.toDateString() !== lastDate.toDateString();
        
        if (isNewDay) {
          // Reset daily values for new day
          updateTotalBreakTime(0);
          updateTodayHours(0);
          updateBreakStartTime(null);
          updateBreakEndTime(null);
          
          // Keep persistent status and check-in time for continuity
          // Only reset if not currently checked in
          if (currentStatus === 'checkedOut') {
            updateCheckInTime(null);
          }
        }
      }
    };

    // Check for new day every hour
    const dayCheckInterval = setInterval(checkNewDay, 60 * 60 * 1000);
    
    // Initial check
    checkNewDay();
    
    return () => clearInterval(dayCheckInterval);
  }, [currentStatus]);

  // Calculate current time and update status
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentStatus === 'checkedIn' && !breakStartTime && checkInTime) {
        // Update today's hours based on check-in time
        const now = new Date();
        const checkInDate = new Date();
        const [hours, minutes] = checkInTime.split(':');
        const ampm = minutes.includes('AM') ? 'AM' : 'PM';
        const checkInHours = parseInt(hours);
        const checkInMinutes = parseInt(minutes.replace(ampm, ''));
        
        checkInDate.setHours(
          ampm === 'PM' && checkInHours !== 12 ? checkInHours + 12 : checkInHours,
          checkInMinutes,
          0
        );
        
        const diffMs = now - checkInDate;
        const diffHours = diffMs / (1000 * 60 * 60);
        const workedHours = Math.max(0, diffHours - (totalBreakTime / 60));
        
        updateTodayHours(Math.min(8.0, Math.round(workedHours * 10) / 10));
      }
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [currentStatus, checkInTime, breakStartTime, totalBreakTime]);

  // Handle start break functionality
  const handleStartBreak = () => {
    if (currentStatus === 'checkedIn') {
      updateCurrentStatus('onBreak');
      updateBreakStartTime(new Date());
      try { stopIdleMonitor(); } catch (_) {}
      
      // Add break started activity
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
      
      updateRecentActivities([
        { action: 'Break Started', time: timeString, date: 'Today', icon: '⚠️', color: '#ea580c' },
        ...recentActivities.slice(0, 3)
      ]);
    }
  };

  // Handle end break functionality
  const handleEndBreak = async () => {
    if (currentStatus === 'onBreak') {
      try {
        const endTime = new Date();
        updateCurrentStatus('checkedIn');
        updateBreakEndTime(endTime);

        // Restart idle monitor on resume
        startIdleMonitor({
          idleMs: 2 * 60 * 1000,
          onIdle: ({ idleSinceIso }) => notifyIdle({ employeeId: 'emp-001', employeeName: 'Employee', idleSinceIso }),
          onActive: ({ activeAtIso }) => notifyActive({ employeeId: 'emp-001', employeeName: 'Employee', activeAtIso })
        });

        // Calculate break duration
        if (breakStartTime) {
          const breakDuration = Math.round((endTime - breakStartTime) / (1000 * 60));
          updateTotalBreakTime(totalBreakTime + breakDuration);
        }

        // Add break ended activity
        const timeString = endTime.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        });
        
        updateRecentActivities([
          { action: 'Break Ended', time: timeString, date: 'Today', icon: '✅', color: '#16a34a' },
          ...recentActivities.slice(0, 3)
        ]);
        
        updateBreakStartTime(null);
      } catch (_) {
        // If there's an error, remain on break
        console.error('Error ending break');
      }
    }
  };

  // Handle check in functionality
  const handleCheckIn = async () => {
    if (currentStatus === 'checkedOut') {
      try {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });

        updateCurrentStatus('checkedIn');
        updateCheckInTime(timeString);
        updateTotalBreakTime(0);
        updateTodayHours(0);
        updateRecentActivities([
          { action: 'Checked In', time: timeString, date: 'Today', icon: '✅', color: '#16a34a' },
          ...recentActivities.slice(0, 3)
        ]);
        updateBreakStartTime(null);
        updateBreakEndTime(null);
        
        // Store last check-in date for new day detection
        window.attendanceLastCheckInDate = now.toISOString();

        // Start idle monitor after successful check-in
        startIdleMonitor({
          idleMs: 2 * 60 * 1000, // 2 minutes
          onIdle: ({ idleSinceIso }) => notifyIdle({ employeeId: 'emp-001', employeeName: 'Employee', idleSinceIso }),
          onActive: ({ activeAtIso }) => notifyActive({ employeeId: 'emp-001', employeeName: 'Employee', activeAtIso })
        });

        // Send HR notification for check-in
        sendHrNotification({
          type: 'employee_active',
          employeeId: 'emp-001',
          employeeName: 'Employee',
          activeAtIso: now.toISOString()
        });

      } catch (error) {
        console.error('Error during check-in:', error);
      }
    }
  };

  // Handle check out functionality
  const handleCheckOut = () => {
    if (currentStatus === 'checkedIn' || currentStatus === 'onBreak') {
      updateCurrentStatus('checkedOut');
      
      // Stop idle monitoring
      try { 
        stopIdleMonitor(); 
      } catch (error) {
        console.error('❌ Error stopping idle monitor during checkout:', error);
      }
      
      // Add check out activity
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
      
      updateRecentActivities([
        { action: 'Checked Out', time: timeString, date: 'Today', icon: '✅', color: '#16a34a' },
        ...recentActivities.slice(0, 3)
      ]);
      
      // Reset break times
      setBreakStartTime(null);
      setBreakEndTime(null);
    }
  };

  // Get status display text and color
  const getStatusDisplay = () => {
    switch (currentStatus) {
      case 'checkedIn':
        return { text: 'Checked In', color: '#16a34a', icon: '✓' };
      case 'onBreak':
        return { text: 'On Break', color: '#ea580c', icon: '☕' };
      case 'checkedOut':
        return { text: 'Checked Out', color: '#dc2626', icon: '⏹️' };
      default:
        return { text: 'Unknown', color: '#6b7280', icon: '❓' };
    }
  };

  const statusDisplay = getStatusDisplay();

  return (
    <Box>
      {/* Top Section - Two Cards Side by Side */}
      <Grid container spacing={1.5} sx={{ mb: 1.5 }}>
        {/* Left Card - Current Status */}
        <Grid item xs={12} md={6}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #dcfce7',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            minWidth: { xs: '200px', sm: '490px', md: '100%', lg: '550px', xl: '622px' }
          }}>
            <CardContent sx={{ p: 1.5 }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                mb: 1
              }}>
                <Box>
                  <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 0.25 }}>
                    Current Status
                  </Typography>
                  <Typography variant="h6" sx={{ color: statusDisplay.color, fontWeight: 700, mb: 0.25 }}>
                    {statusDisplay.text}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    {currentStatus === 'checkedIn' && `Since ${checkInTime}`}
                    {currentStatus === 'onBreak' && `Since ${breakStartTime?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}`}
                    {currentStatus === 'checkedOut' && 'Session ended'}
                  </Typography>
                </Box>
                <Box sx={{ 
                  width: '36px', 
                  height: '36px', 
                  backgroundColor: statusDisplay.color,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Box sx={{ fontSize: '18px', color: '#ffffff' }}>{statusDisplay.icon}</Box>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, mt: 1.5 }}>
                {currentStatus === 'onBreak' ? (
                  <Button
                    variant="outlined"
                    startIcon={<span style={{ fontSize: '14px' }}>⏸️</span>}
                    onClick={handleEndBreak}
                    sx={{
                      borderColor: '#ea580c',
                      color: '#ea580c',
                      textTransform: 'none',
                      fontWeight: 500,
                      borderWidth: '1px',
                      px: 1,
                      py: 0.5,
                      minWidth: { xs: '100px', sm: '140px', md: '160px', lg: '180px', xl: '280px' }
                    }}
                  >
                    End Break
                  </Button>
                ) : (
                  <Button
                    variant="outlined"
                    startIcon={<span style={{ fontSize: '14px' }}>☕</span>}
                    onClick={handleStartBreak}
                    disabled={currentStatus !== 'checkedIn'}
                    sx={{
                      borderColor: currentStatus === 'checkedIn' ? '#d1d5db' : '#e5e7eb',
                      color: currentStatus === 'checkedIn' ? '#374151' : '#9ca3af',
                      textTransform: 'none',
                      fontWeight: 500,
                      borderWidth: '1px',
                      px: 1,
                      py: 0.5,
                      minWidth: { xs: '100px', sm: '140px', md: '160px', lg: '180px', xl: '280px' }
                    }}
                  >
                    Start Break
                  </Button>
                )}
                {(currentStatus === 'checkedIn' || currentStatus === 'onBreak') ? (
                  <Button
                    variant="contained"
                    startIcon={<span style={{ fontSize: '14px' }}>➡️</span>}
                    onClick={handleCheckOut}
                    sx={{
                      backgroundColor: '#dc2626',
                      '&:hover': { backgroundColor: '#b91c1c' },
                      textTransform: 'none',
                      fontWeight: 500,
                      px: 1,
                      py: 0.5,
                      minWidth: { xs: '120px', sm: '140px', md: '160px', lg: '180px', xl: '280px' }
                    }}
                  >
                    Check Out
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    startIcon={<span style={{ fontSize: '14px' }}>⬅️</span>}
                    onClick={handleCheckIn}
                    sx={{
                      backgroundColor: '#16a34a',
                      '&:hover': { backgroundColor: '#15803d' },
                      textTransform: 'none',
                      fontWeight: 500,
                      px: 1,
                      py: 0.5,
                      minWidth: { xs: '120px', sm: '140px', md: '160px', lg: '180px', xl: '280px' }
                    }}
                  >
                    Check In
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Card - Today's Hours */}
        <Grid item xs={12} md={6}>
          <Card sx={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            minWidth: { xs: '255px', sm: '490px', md: '330px', lg: '590px', xl: '622px' },
            minHeight: { xs: '100%', sm: '100%', md: '100%', lg: '140px', xl: '80px' }
          }}>
            <CardContent sx={{ p: 1.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>
                  Today's Hours
                </Typography>
                <Box sx={{ 
                  width: '24px', 
                  height: '24px', 
                  backgroundColor: '#3b82f6',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Box sx={{ fontSize: '14px', color: '#ffffff' }}>🕐</Box>
                </Box>
              </Box>
              <Typography variant="h5" sx={{ color: '#111827', fontWeight: 700, mb: 0.5 ,mt:-1}}>
                {todayHours}h
              </Typography>
              <Typography variant="body2" sx={{ color: '#6b7280', mb: 1.5 ,mt:-0.4}}>
                Break: {totalBreakTime} min
              </Typography>
              <Box sx={{ mb: 0.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Progress
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    {todayHours}/8.0 hours
                  </Typography>
                </Box>
                <Box sx={{ 
                  width: '100%', 
                  height: '4px', 
                  backgroundColor: '#e5e7eb', 
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <Box sx={{ 
                    width: `${Math.min(100, (todayHours / 8.0) * 100)}%`, 
                    height: '100%', 
                    backgroundColor: '#3b82f6',
                    borderRadius: '4px'
                  }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Middle Section - This Week's Summary */}
      <Card sx={{ 
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: 3,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        mb: 1.5
      }}>
        <CardContent sx={{ p: 1.5 }}>
          <Typography variant="h6" sx={{ color: '#374151', fontWeight: 600, mb: 0.5 }}>
            This Week's Summary
          </Typography>
          <Typography variant="body2" sx={{ color: '#6b7280', mb: 1.5 }}>
            Your attendance overview for the current week
          </Typography>
          <Grid container spacing={{ xs: 1, sm: 1.5, md: 2, lg: 3, xl: 20 }} justifyContent="center">
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#16a34a', fontWeight: 700, mb: 0.5 }}>
                  4
                </Typography>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Present
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#dc2626', fontWeight: 700, mb: 0.5 }}>
                  0
                </Typography>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Absent
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#ea580c', fontWeight: 700, mb: 0.5 }}>
                  1
                </Typography>
                <Typography variant="body2" sx={{ color: '#374151' }}>
                  Late
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#3b82f6', fontWeight: 700, mb: 0.5 }}>
                  0
                </Typography>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Half Day
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Bottom Section - Recent Activity */}
      <Card sx={{ 
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: 3,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        <CardContent sx={{ p: 1.5 }}>
          <Typography variant="h6" sx={{ color: '#374151', fontWeight: 600, mb: 0.5 }}>
            Recent Activity
          </Typography>
          <Typography variant="body2" sx={{ color: '#6b7280', mb: 1.5 }}>
            Your latest attendance actions
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {recentActivities.map((activity, index) => (
              <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ fontSize: '16px', color: activity.color }}>{activity.icon}</Box>
                  <Typography variant="body2" sx={{ color: '#374151' }}>
                    {activity.action}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>{activity.date}</Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>{activity.time}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DashboardView; 