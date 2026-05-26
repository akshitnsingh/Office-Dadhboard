// Attendance Management Data
export const attendanceRecords = [
  {
    id: 1,
    date: 'Jan 10',
    day: 'Friday',
    status: 'Present',
    checkIn: '09:05',
    checkOut: '17:35',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '+0.5h'
  },
  {
    id: 2,
    date: 'Jan 9',
    day: 'Thursday',
    status: 'Present',
    checkIn: '09:10',
    checkOut: '17:40',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '+0.5h'
  },
  {
    id: 3,
    date: 'Jan 8',
    day: 'Wednesday',
    status: 'Absent',
    checkIn: '-',
    checkOut: '-',
    totalHours: '0h',
    breakTime: '-',
    overtime: '-'
  },
  {
    id: 4,
    date: 'Jan 7',
    day: 'Tuesday',
    status: 'Half Day',
    checkIn: '09:00',
    checkOut: '13:00',
    totalHours: '4.0h',
    breakTime: '0 min',
    overtime: '-'
  },
  {
    id: 5,
    date: 'Jan 6',
    day: 'Monday',
    status: 'Present',
    checkIn: '08:45',
    checkOut: '17:15',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '-'
  },
  {
    id: 6,
    date: 'Jan 3',
    day: 'Friday',
    status: 'Late',
    checkIn: '09:30',
    checkOut: '17:30',
    totalHours: '8.0h',
    breakTime: '45 min',
    overtime: '-'
  },
  {
    id: 7,
    date: 'Jan 2',
    day: 'Thursday',
    status: 'Present',
    checkIn: '09:15',
    checkOut: '17:45',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '+0.5h'
  },
  {
    id: 8,
    date: 'Jan 1',
    day: 'Wednesday',
    status: 'Present',
    checkIn: '09:00',
    checkOut: '17:30',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '+0.5h'
  }
];

// Team attendance data
export const teamAttendanceData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    department: 'Engineering',
    initials: 'SJ',
    status: 'Present',
    checkIn: '09:05',
    checkOut: '17:35',
    todayHours: '8.5h',
    weekHours: '42.5h',
    overtime: '+2.5h',
    avatarColor: '#3b82f6'
  },
  {
    id: 2,
    name: 'Mike Chen',
    department: 'Design',
    initials: 'MC',
    status: 'Present',
    checkIn: '09:00',
    checkOut: '17:30',
    todayHours: '8.5h',
    weekHours: '40.0h',
    overtime: null,
    avatarColor: '#10b981'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    department: 'Marketing',
    initials: 'ER',
    status: 'Absent',
    checkIn: '-',
    checkOut: '-',
    todayHours: '0h',
    weekHours: '32.0h',
    overtime: null,
    avatarColor: '#f59e0b'
  },
  {
    id: 4,
    name: 'David Kim',
    department: 'Sales',
    initials: 'DK',
    status: 'Late',
    checkIn: '09:45',
    checkOut: '-',
    todayHours: '7.0h',
    weekHours: '38.5h',
    overtime: null,
    avatarColor: '#8b5cf6'
  },
  {
    id: 5,
    name: 'Lisa Wang',
    department: 'HR',
    initials: 'LW',
    status: 'Half Day',
    checkIn: '09:00',
    checkOut: '13:00',
    todayHours: '4.0h',
    weekHours: '36.0h',
    overtime: null,
    avatarColor: '#ef4444'
  },
  {
    id: 6,
    name: 'Alex Thompson',
    department: 'Finance',
    initials: 'AT',
    status: 'Present',
    checkIn: '08:55',
    checkOut: '17:25',
    todayHours: '8.5h',
    weekHours: '41.0h',
    overtime: '+1.0h',
    avatarColor: '#06b6d4'
  }
];

// Calendar attendance data
export const calendarAttendanceData = {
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

// Summary statistics
export const attendanceSummary = {
  attendancePercentage: 85,
  presentToday: 42,
  absentToday: 8,
  totalDays: 21,
  presentDays: 18,
  absentDays: 2,
  lateDays: 1,
  halfDays: 0
};

// Status color mapping
export const statusColors = {
  Present: {
    color: '#16a34a',
    background: '#dcfce7'
  },
  Absent: {
    color: '#dc2626',
    background: '#fef2f2'
  },
  'Half Day': {
    color: '#64748b',
    background: '#f1f5f9'
  },
  Late: {
    color: '#ea580c',
    background: '#fff7ed'
  }
};

// Department list for filters
export const departments = [
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'HR',
  'Finance'
];

// Status list for filters
export const statusList = [
  'Present',
  'Absent',
  'Late',
  'Half Day'
]; 