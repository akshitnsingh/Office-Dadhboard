/**
 * Attendance Management Data - Main Export File
 * This file consolidates all attendance management data and functions
 * for easy importing across components
 */

// Export all attendance data and functions
export { 
  attendanceRecords, 
  getFilteredAttendanceData, 
  getStatusColor as getAttendanceStatusColor, 
  getStatusBackground as getAttendanceStatusBackground 
} from './attendanceRecordsData';

export { 
  teamData, 
  getFilteredTeamData, 
  getTeamCounts, 
  getStatusColor as getTeamStatusColor, 
  getStatusBackground as getTeamStatusBackground,
  getStatusIcon as getTeamStatusIcon
} from './teamAttendanceData';

export { attendanceViewOptions } from './attendanceOverviewData';

// Re-export commonly used functions with unified names
export { 
  getFilteredAttendanceData as getFilteredData,
  getFilteredTeamData as getFilteredTeamData,
  getTeamCounts as getCounts
}; 