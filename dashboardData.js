// Dashboard data structure for sidebar navigation
export const dashboardData = {
  modules: [
    {
      id: 'dashboard',
      name: 'Dashboard',
      icon: 'Dashboard',
      hasSubItems: false,
      subItems: [],
      path: '/dashboard'
    },
    {
      id: 'timesheet',
      name: 'Timesheet',
      icon: 'Schedule',
      hasSubItems: true,
      path: '/timesheet',
      subItems: [
        // {
        //   id: 'my-timesheet',
        //   name: 'My Timesheet',
        //   icon: 'Assignment',
        //   // path: '/timesheet'
        // },
        // {
        //   id: 'time-approval',
        //   name: 'Time Approval',
        //   icon: 'CheckCircle',
        //   // path: '/timesheet'
        // },
        {
          id: 'time-reports',
          name: 'Time Reports',
          icon: 'CalendarToday',
          path: '/timesheet'
        },
        // {
        //   id: 'time-notifications',
        //   name: 'Time Notifications',
        //   icon: 'Notifications',
        //   // path: '/timesheet'
        // }
      ]
    },
    {
      id: 'attendance',
      name: 'My Attendance',
      icon: 'AccessTime',
      hasSubItems: true,
      subItems: [
        // {
        //   id: 'attendance-log',
        //   name: 'Attendance Log',
        //   icon: 'Person'
        // },
        // {
        //   id: 'work-hours',
        //   name: 'Work Hours',
        //   icon: 'Work'
        // },
        {
          id: 'attendance-reports',
          name: 'Attendance Reports',
          icon: 'CalendarToday',
          path: '/attendance'
        }
      ]
    },
    {
      id: 'leave',
      name: 'Leave Management',
      icon: 'EventNote',
      hasSubItems: true,
      subItems: [
        {
          id: 'my-leave',
          name: 'My Leave',
          icon: 'Assignment',
          path: '/leave/my-leave'
        },
        {
          id: 'manager-view',
          name: 'Manager View',
          icon: 'CheckCircle',
          path: '/leave/manager'
        },
        {
          id: 'hr-view',
          name: 'HR View',
          icon: 'Person',
          path: '/leave/hr-view'
        }
      ]
    },
    {
      id: 'permission',
      name: 'Permission',
      icon: 'Security',
      hasSubItems: true,
      subItems: [
        {
          id: 'request-permission',
          name: 'Request Permission',
          icon: 'Assignment'
        },
        {
          id: 'permission-approval',
          name: 'Permission Approval',
          icon: 'CheckCircle'
        },
        {
          id: 'permission-history',
          name: 'Permission History',
          icon: 'CalendarToday'
        }
      ]
    },
    {
      id: 'report',
      name: 'Report',
      icon: 'Assessment',
      hasSubItems: true,
      subItems: [
        {
          id: 'time-reports',
          name: 'Time Reports',
          icon: 'Schedule',
          path: '/reports/time'
        },
        {
          id: 'attendance-reports',
          name: 'Attendance Reports',
          icon: 'AccessTime',
          path: '/reports/attendance'
        },
        {
          id: 'leave-reports',
          name: 'Leave Reports',
          icon: 'EventNote',
          path: '/reports/leave'
        },
        {
          id: 'permission-reports',
          name: 'Permission Reports',
          icon: 'Security',
          path: '/reports/permission'
        }
      ]
    },
    {
      id: 'portal',
      name: 'Portal',
      icon: 'Business',
      hasSubItems: true,
      subItems: [
        {
          id: 'Gallery',
          name: 'Gallery View',
          icon: 'Portal',
          path: '/gallery'
        },
        // {
        //   id: 'attendance-portal',
        //   name: 'Attendance Portal',
        //   icon: 'AccessTime',
        //   // path: '/reports/attendance'
        // },
        // {
        //   id: 'leave-portal',
        //   name: 'Leave Portal',
        //   icon: 'EventNote',
        //   // path: '/reports/leave'
        // },
        // {
        //   id: 'permission-portal',
        //   name: 'Permission Portal',
        //   icon: 'Security',
          // path: '/reports/permission'
        // }
      ]
    }
  ],

  userInfo: {
    name: 'John Doe',
    avatar: 'JD',
    avatarColor: '#f50057'
  },

  companyInfo: {
    name: 'TechCorp Solutions',
    logo: 'Business'
  }
};
