/**
 * Attendance Records Data for AttendanceTableView Component
 * Contains sample attendance records with proper date objects for filtering
 * This is different from timesheetData.js which contains work hours and project data
 */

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
    overtime: '+0.5h',
    fullDate: new Date(2024, 0, 10)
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
    overtime: '+0.5h',
    fullDate: new Date(2024, 0, 9)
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
    overtime: '-',
    fullDate: new Date(2024, 0, 8)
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
    overtime: '-',
    fullDate: new Date(2024, 0, 7)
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
    overtime: '-',
    fullDate: new Date(2024, 0, 6)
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
    overtime: '-',
    fullDate: new Date(2024, 0, 3)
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
    overtime: '+0.5h',
    fullDate: new Date(2024, 0, 2)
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
    overtime: '+0.5h',
    fullDate: new Date(2024, 0, 1)
  },
  // December data for last month filter
  {
    id: 9,
    date: 'Dec 29',
    day: 'Friday',
    status: 'Present',
    checkIn: '09:00',
    checkOut: '17:30',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '-',
    fullDate: new Date(2023, 11, 29)
  },
  {
    id: 10,
    date: 'Dec 28',
    day: 'Thursday',
    status: 'Present',
    checkIn: '08:55',
    checkOut: '17:25',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '-',
    fullDate: new Date(2023, 11, 28)
  },
  // Quarter data
  {
    id: 11,
    date: 'Oct 15',
    day: 'Sunday',
    status: 'Present',
    checkIn: '09:00',
    checkOut: '17:30',
    totalHours: '8.5h',
    breakTime: '45 min',
    overtime: '-',
    fullDate: new Date(2023, 9, 15)
  }
];

/**
 * Get filtered attendance data based on search, status, and date filters
 * @param {Array} data - The attendance data array
 * @param {string} searchTerm - Search term for filtering
 * @param {string} statusFilter - Status filter value
 * @param {string} dateFilter - Date filter value
 * @returns {Array} Filtered attendance data
 */
export const getFilteredAttendanceData = (data, searchTerm, statusFilter, dateFilter) => {
  return data.filter(record => {
    const matchesSearch = record.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.day.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.date.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || record.status.toLowerCase() === statusFilter.toLowerCase();
    
    let matchesDate = true;
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    switch (dateFilter) {
      case 'thisMonth':
        matchesDate = record.fullDate.getMonth() === currentMonth && 
                     record.fullDate.getFullYear() === currentYear;
        break;
      case 'lastMonth':
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        matchesDate = record.fullDate.getMonth() === lastMonth && 
                     record.fullDate.getFullYear() === lastMonthYear;
        break;
      case 'thisQuarter':
        const quarter = Math.floor(currentMonth / 3);
        const quarterStartMonth = quarter * 3;
        const quarterEndMonth = quarterStartMonth + 2;
        matchesDate = record.fullDate.getMonth() >= quarterStartMonth && 
                     record.fullDate.getMonth() <= quarterEndMonth &&
                     record.fullDate.getFullYear() === currentYear;
        break;
      case 'all':
        matchesDate = true;
        break;
      default:
        matchesDate = true;
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });
};

/**
 * Get status color for attendance status
 * @param {string} status - The attendance status
 * @returns {string} Color hex code
 */
export const getStatusColor = (status) => {
  switch (status) {
    case 'Present':
      return '#16a34a';
    case 'Absent':
      return '#dc2626';
    case 'Half Day':
      return '#64748b';
    case 'Late':
      return '#ea580c';
    default:
      return '#6b7280';
  }
};

/**
 * Get status background color for attendance status
 * @param {string} status - The attendance status
 * @returns {string} Color hex code
 */
export const getStatusBackground = (status) => {
  switch (status) {
    case 'Present':
      return '#dcfce7';
    case 'Absent':
      return '#fef2f2';
    case 'Half Day':
      return '#f1f5f9';
    case 'Late':
      return '#fff7ed';
    default:
      return '#f3f4f6';
  }
}; 