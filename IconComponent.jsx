import React from 'react';
import {
  Dashboard as DashboardIcon,
  Schedule as ScheduleIcon,
  AccessTime as AccessTimeIcon,
  EventNote as EventNoteIcon,
  Security as SecurityIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  CalendarToday as CalendarTodayIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  Business as BusinessIcon
} from '@mui/icons-material';

// Icon mapping component
const IconComponent = ({ iconName, ...props }) => {
  const iconMap = {
    'Dashboard': DashboardIcon,
    'Schedule': ScheduleIcon,
    'AccessTime': AccessTimeIcon,
    'EventNote': EventNoteIcon,
    'Security': SecurityIcon,
    'Assignment': AssignmentIcon,
    'CheckCircle': CheckCircleIcon,
    'CalendarToday': CalendarTodayIcon,
    'Notifications': NotificationsIcon,
    'Person': PersonIcon,
    'Work': WorkIcon,
    'Business': BusinessIcon
  };
  
  const Icon = iconMap[iconName] || DashboardIcon;
  return <Icon {...props} />;
};

export default IconComponent;
