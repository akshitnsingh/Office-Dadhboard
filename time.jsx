import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Grid
} from '@mui/material';
import {
  ExpandMore,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Schedule as ScheduleIcon,
  ViewModule as ViewModuleIcon,
  ViewList as ViewListIcon,
  ViewAgenda as ViewAgendaIcon,
  Dashboard as DashboardIcon
} from '@mui/icons-material';

// Sample timesheet data grouped by date
const timesheetData = [
  {
    date: '2024-01-15',
    dateDisplay: 'Monday, January 15, 2024',
    totalHours: 8.5,
    entries: [
      {
        id: 1,
        project: 'Web Development',
        task: 'Frontend Development',
        startTime: '09:00',
        endTime: '12:00',
        hours: 3.0,
        description: 'Working on user interface components',
        status: 'approved'
      },
      {
        id: 2,
        project: 'Web Development',
        task: 'Backend API',
        startTime: '13:00',
        endTime: '17:30',
        hours: 4.5,
        description: 'Implementing REST API endpoints',
        status: 'pending'
      }
    ]
  },
  {
    date: '2024-01-16',
    dateDisplay: 'Tuesday, January 16, 2024',
    totalHours: 7.5,
    entries: [
      {
        id: 4,
        project: 'Mobile App',
        task: 'UI Design',
        startTime: '09:00',
        endTime: '13:00',
        hours: 4.0,
        description: 'Designing mobile app screens',
        status: 'approved'
      },
      {
        id: 5,
        project: 'Mobile App',
        task: 'Testing',
        startTime: '14:00',
        endTime: '17:30',
        hours: 3.5,
        description: 'Testing mobile app functionality',
        status: 'pending'
      }
    ]
  }
];

const TimeComponent = () => {
  const [viewMode, setViewMode] = useState('accordion');
  const [expandedAccordion, setExpandedAccordion] = useState(false);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedAccordion(isExpanded ? panel : false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  const getTotalWeekHours = () => {
    return timesheetData.reduce((total, day) => total + day.totalHours, 0);
  };

  const renderViewToggle = () => (
    <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
      <Button
        variant={viewMode === 'accordion' ? 'contained' : 'outlined'}
        startIcon={<ViewAgendaIcon />}
        onClick={() => setViewMode('accordion')}
      >
        Accordion View
      </Button>
      <Button
        variant={viewMode === 'card' ? 'contained' : 'outlined'}
        startIcon={<ViewModuleIcon />}
        onClick={() => setViewMode('card')}
      >
        Card View
      </Button>
      <Button
        variant={viewMode === 'table' ? 'contained' : 'outlined'}
        startIcon={<ViewListIcon />}
        onClick={() => setViewMode('table')}
      >
        Table View
      </Button>
    </Box>
  );

  const renderAccordionView = () => (
    <Box>
      {timesheetData.map((dayData, index) => (
        <Accordion
          key={dayData.date}
          expanded={expandedAccordion === `panel${index}`}
          onChange={handleAccordionChange(`panel${index}`)}
          sx={{ mb: 2 }}
        >
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <Typography variant="h6">{dayData.dateDisplay}</Typography>
              <Chip label={`${dayData.totalHours} hours`} color="primary" size="small" sx={{ mr: 2 }} />
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Project</TableCell>
                  <TableCell>Task</TableCell>
                  <TableCell>Time</TableCell>
                  <TableCell>Hours</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {dayData.entries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.project}</TableCell>
                    <TableCell>{entry.task}</TableCell>
                    <TableCell>{`${entry.startTime} - ${entry.endTime}`}</TableCell>
                    <TableCell>{entry.hours}h</TableCell>
                    <TableCell>
                      <Chip label={entry.status} color={getStatusColor(entry.status)} size="small" />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary"><EditIcon /></IconButton>
                      <IconButton size="small" color="error"><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'rgb(77, 46, 131)' }}>
            <ScheduleIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Date Grouped Timesheets
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Total Week Hours: {getTotalWeekHours()}h
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ backgroundColor: 'rgb(77, 46, 131)', '&:hover': { backgroundColor: 'rgb(60, 36, 100)' } }}
        >
          Add Time Entry
        </Button>
      </Box>
      {renderViewToggle()}
      {renderAccordionView()}
    </Box>
  );
};

export default TimeComponent;
