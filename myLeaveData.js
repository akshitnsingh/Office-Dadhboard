import { Event as EventIcon, CheckCircle as CheckCircleIcon, Schedule as ScheduleIcon } from '@mui/icons-material';

export const leaveBalances = [
  { type: 'Annual Leave', days: 15, icon: EventIcon },
  { type: 'Sick Leave', days: 7, icon: EventIcon },
  { type: 'Personal Leave', days: 3, icon: EventIcon }
];

export const leaveHistory = [
  {
    type: 'Annual Leave',
    status: 'Approved',
    description: 'Family vacation',
    dateRange: '2024-03-15 to 2024-03-19 (5 days)',
    appliedDate: '2024-02-20',
    statusColor: 'success',
    icon: CheckCircleIcon
  },
  {
    type: 'Sick Leave',
    status: 'Approved',
    description: 'Medical appointment',
    dateRange: '2024-02-10 to 2024-02-12 (3 days)',
    appliedDate: '2024-02-08',
    statusColor: 'success',
    icon: CheckCircleIcon
  },
  {
    type: 'Personal Leave',
    status: 'Pending',
    description: 'Personal matters',
    dateRange: '2024-04-01 to 2024-04-01 (1 days)',
    appliedDate: '2024-03-25',
    statusColor: 'warning',
    icon: ScheduleIcon
  }
];


