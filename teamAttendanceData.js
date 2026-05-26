/**
 * Team Attendance Data for TeamAttendanceView Component
 * Contains sample team data with employee attendance information
 */

export const teamData = [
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

/**
 * Get filtered team data based on search, status, and department filters
 * @param {Array} data - The team data array
 * @param {string} searchTerm - Search term for filtering
 * @param {string} statusFilter - Status filter value
 * @param {string} departmentFilter - Department filter value
 * @returns {Array} Filtered team data
 */
export const getFilteredTeamData = (data, searchTerm, statusFilter, departmentFilter) => {
  return data.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.status.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'present' && employee.status === 'Present') ||
                         (statusFilter === 'absent' && employee.status === 'Absent') ||
                         (statusFilter === 'late' && employee.status === 'Late') ||
                         (statusFilter === 'half day' && employee.status === 'Half Day');
    
    const matchesDepartment = departmentFilter === 'all' || 
                             employee.department.toLowerCase() === departmentFilter.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });
};

/**
 * Calculate dynamic counts for summary cards
 * @param {Array} filteredData - The filtered team data
 * @returns {Object} Object containing counts for different statuses
 */
export const getTeamCounts = (filteredData) => {
  return {
    presentCount: filteredData.filter(employee => employee.status === 'Present').length,
    absentCount: filteredData.filter(employee => employee.status === 'Absent').length,
    lateCount: filteredData.filter(employee => employee.status === 'Late').length,
    totalCount: filteredData.length
  };
};

/**
 * Get status color for team attendance status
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
 * Get status background color for team attendance status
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

/**
 * Get status icon for team attendance status
 * @param {string} status - The attendance status
 * @returns {string} Icon name for Material-UI icons
 */
export const getStatusIcon = (status) => {
  switch (status) {
    case 'Present':
      return 'CheckCircle';
    case 'Absent':
      return 'Cancel';
    case 'Half Day':
      return 'AccessTime';
    case 'Late':
      return 'Warning';
    default:
      return null;
  }
}; 