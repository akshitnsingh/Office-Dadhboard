import React, { useMemo, useState, useEffect } from 'react';

/**
 * HRView Component
 * 
 * This component provides HR leave management functionality with notification system.
 * 
 * Key Features:
 * - Leave request management
 * - HR notifications
 * - Data filtering and export
 */
import HrList from './components/hr/HrList';
import HrCards from './components/hr/HrCards';
import { hrRows } from './data/hrData';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Chip,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  TextField,
  MenuItem,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Badge,
  Avatar,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Alert,
  Snackbar,
  CircularProgress
} from '@mui/material';
import {
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  CalendarMonthOutlined as CalendarIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  CancelOutlined as CancelOutlinedIcon,
  FileDownloadOutlined as FileDownloadIcon,
  FilterAltOutlined as FilterIcon,
  GroupOutlined as GroupIcon,
  PersonOutline as PersonIcon,
  ApartmentOutlined as ApartmentIcon,
  DescriptionOutlined as ReportIcon,
  NotificationsOutlined as NotificationIcon,
  Circle as CircleIcon,
  AccessTime as AccessTimeIcon,
  Work as WorkIcon,
  Close as CloseIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { listenHrNotifications } from '../../realtime/channel';

const HRView = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [viewMode, setViewMode] = useState('card');
  const [tab, setTab] = useState('overview');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [advOpen, setAdvOpen] = useState(false);
  const [advFrom, setAdvFrom] = useState(null);
  const [advTo, setAdvTo] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hrNotifications, setHrNotifications] = useState(() => window.hrNotifications || []);

  // Load any persisted notifications on first render; open if present
  useEffect(() => {
    try {
      const persisted = Array.isArray(window.hrNotifications) ? window.hrNotifications : [];
      if (persisted.length) {
        setHrNotifications(persisted);
      }
    } catch (_) {}
  }, []);

  // Ensure HR view always starts at the top when mounted
  useEffect(() => {
    // Reset scroll position to top when HR view mounts
    const resetScroll = () => {
      // Reset main content scroll
      const mainContent = document.querySelector('[data-main-content]');
      if (mainContent) {
        mainContent.scrollTop = 0;
      }
      
      // Reset window scroll as fallback
      window.scrollTo(0, 0);
      
      // Reset body and html scroll
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    };

    // Immediate reset
    resetScroll();
    
    // Delayed reset to ensure it works
    const timer = setTimeout(resetScroll, 50);
    
    return () => clearTimeout(timer);
  }, []);

  // Effect to establish real-time HR notifications
  useEffect(() => {
    // Subscribe to real-time HR notifications
    const off = listenHrNotifications((data) => {
      if (!data) return;
      const item = {
        id: `${data.type}-${data.employeeId}-${data._ts || Date.now()}`,
        type: data.type,
        employeeId: data.employeeId,
        employeeName: data.employeeName,
        idleSinceIso: data.idleSinceIso,
        activeAtIso: data.activeAtIso,
        createdAt: new Date(data._ts || Date.now()).toISOString()
      };
      setHrNotifications((prev) => {
        const next = [item, ...prev].slice(0, 100);
        window.hrNotifications = next;
        return next;
      });
      setNotificationOpen(true);
    });

    return () => { try { off && off(); } catch (_) {} };
  }, []);

  // When dialog opens, refresh from persisted global storage only (no derivation)
  useEffect(() => {
    if (notificationOpen) {
      try {
        const persisted = Array.isArray(window.hrNotifications) ? window.hrNotifications : [];
        // Clean up any existing duplicates
        const cleaned = persisted.reduce((acc, item) => {
          const exists = acc.some(existing => 
            existing.type === item.type && 
            existing.employeeId === item.employeeId && 
            Math.abs(new Date(existing.createdAt).getTime() - new Date(item.createdAt).getTime()) < 10000
          );
          if (!exists) {
            acc.push(item);
          }
          return acc;
        }, []);
        
        setHrNotifications(cleaned);
        // Update global storage with cleaned data
        window.hrNotifications = cleaned;
        window.hrNotificationsVersion = Date.now();
      } catch (_) {}
    }
  }, [notificationOpen]);

  // While dialog is open, poll global buffer once per second for new notifications
  useEffect(() => {
    if (!notificationOpen) return;
    let lastVersion = window.hrNotificationsVersion || 0;
    const id = setInterval(() => {
      try {
        const v = window.hrNotificationsVersion || 0;
        if (v !== lastVersion) {
          lastVersion = v;
          const next = Array.isArray(window.hrNotifications) ? window.hrNotifications : [];
          setHrNotifications(next);
        }
      } catch (_) {}
    }, 1000);
    return () => clearInterval(id);
  }, [notificationOpen]);

  const summary = useMemo(
    () => ({ total: 4, pending: 1, approved: 2, rejected: 1 }),
    []
  );

  const rows = useMemo(() => hrRows, []);

  const chipByStatus = (status) => {
    const base = { fontWeight: 700, transition: 'background-color 0.2s ease' };
    if (status === 'Approved') return { label: 'Approved', sx: { ...base, backgroundColor: '#10b981', color: '#fff', '&:hover': { backgroundColor: '#059669' } } };
    if (status === 'Rejected') return { label: 'Rejected', sx: { ...base, backgroundColor: '#ef4444', color: '#fff', '&:hover': { backgroundColor: '#dc2626' } } };
    return { label: 'Pending', sx: { ...base, backgroundColor: '#f59e0b', color: '#fff', '&:hover': { backgroundColor: '#d97706' } } };
  };

  const typeChipSx = { backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, transition: 'background-color 0.2s ease', '&:hover': { backgroundColor: '#1d4ed8' } };

  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      const deptOk = deptFilter === 'All Departments' || r.department === deptFilter;
      const statusOk = statusFilter === 'All Status' || r.status === statusFilter;
      const searchOk = !searchText ||
        r.name.toLowerCase().includes(searchText.toLowerCase()) ||
        r.id.toLowerCase().includes(searchText.toLowerCase()) ||
        r.type.toLowerCase().includes(searchText.toLowerCase());
      let dateOk = true;
      if (advFrom || advTo) {
        const applied = dayjs(r.applied);
        if (advFrom) dateOk = dateOk && applied.isSameOrAfter(dayjs(advFrom), 'day');
        if (advTo) dateOk = dateOk && applied.isSameOrBefore(dayjs(advTo), 'day');
      }
      return deptOk && statusOk && searchOk && dateOk;
    });
  }, [rows, deptFilter, statusFilter, advFrom, advTo, searchText]);

  // Get paginated data
  const paginatedFilteredRows = filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Reset page when filters change
  React.useEffect(() => {
    setPage(0);
  }, [deptFilter, statusFilter, advFrom, advTo, searchText]);

  const handleExport = () => {
    const header = ['ID', 'Employee', 'Department', 'Type', 'Status', 'Dates', 'Days', 'Reason', 'Applied'];
    const lines = filteredRows.map((r) => [r.id, r.name, r.department, r.type, r.status, r.dates, r.days, r.reason, r.applied]);
    const csv = [header, ...lines].map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'leave-records.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ 
      p: { xs: 2, sm: 2.5, md: 3 }, 
      pl: { xs: 2, sm: 0, md: 3 },
      pr: { xs: 2, sm: 2.5, md: 3 },
      backgroundColor: '#f8fafc', 
      minHeight: '100vh' 
    }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' }, 
        justifyContent: { xs: 'flex-start', sm: 'space-between' }, 
        mb: { xs: 2, sm: 3 },
        gap: { xs: 1.5, sm: 0 }
      }}>
        <Box>
          <Typography variant="h4" sx={{ 
            fontWeight: 'bold', 
            color: '#374151', 
            mb: 1, 
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
          }}>
            HR Dashboard
          </Typography>
          <Typography variant="body2" sx={{ 
            color: '#6b7280',
            fontSize: { xs: '0.85rem', sm: '0.875rem' }
          }}>
            Complete leave management overview
          </Typography>
        </Box>
        <Box sx={{ 
          display: 'flex', 
          gap: { xs: 1, sm: 1.5 },
          flexDirection: { xs: 'row', sm: 'row' },
          width: { xs: '100%', sm: 'auto' }
        }}>
          <Button
            variant="outlined"
            startIcon={<FileDownloadIcon />}
            sx={{ 
              textTransform: 'none', 
              borderColor: '#e5e7eb', 
              color: '#111827',
              px: { xs: 1.5, sm: 2 },
              py: { xs: 0.75, sm: 1 },
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              flex: { xs: 1, sm: 'none' }
            }}
            onClick={handleExport}
          >
            Export
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<NotificationIcon />}
            sx={{ 
              textTransform: 'none', 
              borderColor: '#e5e7eb', 
              color: '#111827',
              px: { xs: 1.5, sm: 2 },
              py: { xs: 0.75, sm: 1 },
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              flex: { xs: 1, sm: 'none' }
            }}
            onClick={() => setNotificationOpen(true)}
          >
            <Badge badgeContent={hrNotifications.length} color="warning" sx={{ mr: 1 }}>
              Notifications
            </Badge>
          </Button>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            sx={{ 
              textTransform: 'none', 
              borderColor: '#e5e7eb', 
              color: '#111827',
              px: { xs: 1.5, sm: 2 },
              py: { xs: 0.75, sm: 1 },
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              flex: { xs: 1, sm: 'none' }
            }}
            onClick={() => setAdvOpen(true)}
          >
            Advanced Filter
          </Button>
        </Box>
      </Box>

      {/* Summary cards */}
      <Grid container spacing={{ xs: 2, sm: 2.5 }} sx={{ mb: { xs: 2, sm: 3 } }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5 }, 
            borderRadius: 2, 
            border: '1px solid #e5e7eb', 
            height: '100%', 
            minWidth: { xs: '100%', sm: '263px', md: '173px', lg: '280px', xl: '300px' }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ 
                color: '#111827', 
                fontWeight: 700,
                fontSize: { xs: '0.8rem', sm: '0.8rem' }
              }}>
                Total Requests
              </Typography>
              <CalendarIcon sx={{ 
                color: '#9ca3af',
                fontSize: { xs: 18, sm: 18 }
              }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 800, 
              color: '#111827',
              fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
            }}>
              {summary.total}
            </Typography>
            <Typography variant="caption" sx={{ 
              color: '#6b7280',
              fontSize: { xs: '0.65rem', sm: '0.7rem' }
            }}>
              This month
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5 }, 
            borderRadius: 2, 
            border: '1px solid #e5e7eb', 
            height: '100%', 
            minWidth: { xs: '100%', sm: '263px', md: '173px', lg: '280px', xl: '300px' }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ 
                color: '#111827', 
                fontWeight: 700,
                fontSize: { xs: '0.8rem', sm: '0.8rem' }
              }}>
                Pending
              </Typography>
              <TrendingUpIcon sx={{ 
                color: '#f59e0b',
                fontSize: { xs: 18, sm: 18 }
              }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 800, 
              color: '#f59e0b',
              fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
            }}>
              {summary.pending}
            </Typography>
            <Typography variant="caption" sx={{ 
              color: '#6b7280',
              fontSize: { xs: '0.65rem', sm: '0.7rem' }
            }}>
              This month
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5 }, 
            borderRadius: 2, 
            border: '1px solid #e5e7eb', 
            height: '100%', 
              minWidth: { xs: '100%', sm: '263px', md: '173px', lg: '285px', xl: '300px' }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ 
                color: '#111827', 
                fontWeight: 700,
                fontSize: { xs: '0.8rem', sm: '0.8rem' }
              }}>
                Approved
              </Typography>
              <TrendingUpIcon sx={{ 
                color: '#10b981',
                fontSize: { xs: 18, sm: 18 }
              }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 800, 
              color: '#10b981',
              fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
            }}>
              {summary.approved}
            </Typography>
            <Typography variant="caption" sx={{ 
              color: '#6b7280',
              fontSize: { xs: '0.65rem', sm: '0.7rem' }
            }}>
              This month
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5 }, 
            borderRadius: 2, 
            border: '1px solid #e5e7eb', 
            height: '100%', 
              minWidth: { xs: '100%', sm: '263px', md: '173px', lg: '280px', xl: '300px' }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ 
                color: '#111827', 
                fontWeight: 700,
                fontSize: { xs: '0.8rem', sm: '0.8rem' }
              }}>
                Rejected
              </Typography>
              <GroupIcon sx={{ 
                color: '#ef4444',
                fontSize: { xs: 18, sm: 18 }
              }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 800, 
              color: '#ef4444',
              fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
            }}>
              {summary.rejected}
            </Typography>
            <Typography variant="caption" sx={{ 
              color: '#6b7280',
              fontSize: { xs: '0.65rem', sm: '0.7rem' }
            }}>
              This month
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: { xs: 1, sm: 1.5 }, 
        mb: { xs: 1.5, sm: 2 },
        overflowX: 'auto',
        pb: { xs: 0.5, sm: 0 }
      }}>
        <ToggleButtonGroup
          exclusive
          value={tab}
          onChange={(_e, next) => next && setTab(next)}
          size="small"
          sx={{
            backgroundColor: '#f3f4f6',
            borderRadius: 2,
            p: 0.5,
            '& .MuiToggleButton-root': {
              border: '1px solid #e5e7eb',
              backgroundColor: 'transparent',
              color: '#6b7280',
              px: { xs: 1.5, sm: 2 },
              py: { xs: 0.5, sm: 0.75 },
              textTransform: 'none',
              borderRadius: 1.5,
              outline: 'none',
              boxShadow: 'none',
              fontSize: { xs: '0.75rem', sm: '0.875rem' }
            },
            '& .MuiToggleButton-root.Mui-selected': {
              backgroundColor: '#ffffff',
              color: '#111827',
              borderColor: '#e5e7eb',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            },
            '& .MuiToggleButton-root.Mui-focusVisible': {
              outline: 'none',
              boxShadow: 'none'
            },
            '& .MuiToggleButton-root:focus': {
              outline: 'none',
              boxShadow: 'none'
            }
          }}
        >
          <ToggleButton value="overview">Overview</ToggleButton>
          <ToggleButton value="analytics">Analytics</ToggleButton>
          <ToggleButton value="reports">Reports</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {tab === 'overview' ? (
        <>
          {/* Filters */}
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5 }, 
            borderRadius: 2, 
            border: '1px solid #e5e7eb', 
            mb: { xs: 2, sm: 3 } 
          }}>
            <Typography sx={{ 
              fontWeight: 700, 
              color: '#111827', 
              mb: { xs: 1.5, sm: 2 }, 
              fontSize: { xs: '1.1rem', sm: '1.2rem' }
            }}>
              Filters
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              gap: { xs: 1.5, sm: 2 }, 
              flexWrap: 'wrap',
              flexDirection: { xs: 'column', sm: 'row' }
            }}>
              <TextField 
                select 
                size="small" 
                label="" 
                value={deptFilter} 
                onChange={(e) => setDeptFilter(e.target.value)} 
                sx={{ 
                  minWidth: { xs: '100%', sm: 200 },
                  '& .MuiInputBase-input': {
                    fontSize: { xs: '0.8rem', sm: '0.8rem' }
                  }
                }}
              >
                {['All Departments', 'Engineering', 'Marketing', 'Sales'].map((d) => (
                  <MenuItem key={d} value={d}>{d}</MenuItem>
                ))}
              </TextField>
              <TextField 
                select 
                size="small" 
                label="" 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)} 
                sx={{ 
                  minWidth: { xs: '100%', sm: 200 },
                  '& .MuiInputBase-input': {
                    fontSize: { xs: '0.8rem', sm: '0.8rem' }
                  }
                }}
              >
                {['All Status', 'Pending', 'Approved', 'Rejected'].map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </TextField>
            </Box>
          </Paper>
        
          {/* All Leave Records - big card container */}
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5 }, 
            borderRadius: 2, 
            border: '1px solid #e5e7eb' 
          }}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' }, 
              justifyContent: { xs: 'flex-start', sm: 'space-between' }, 
              mb: { xs: 1.5, sm: 2 },
              gap: { xs: 1, sm: 0 }
            }}>
              <Typography variant="h6" sx={{ 
                fontWeight: 800, 
                color: '#111827',
                fontSize: { xs: '1.1rem', sm: '1.25rem' }
              }}>
                All Leave Records
              </Typography>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(_e, next) => next && setViewMode(next)}
                size="small"
                sx={{
                  backgroundColor: '#f3f4f6',
                  borderRadius: 2,
                  p: '2px',
                  '& .MuiToggleButton-root': {
                    border: 'none',
                    textTransform: 'none',
                    px: { xs: 1, sm: 1.5 },
                    py: { xs: 0.5, sm: 0.75 },
                    fontSize: { xs: '0.7rem', sm: '0.875rem' },
                    '&:focus': { outline: 'none', boxShadow: 'none' },
                    '&.Mui-focusVisible': { outline: 'none', boxShadow: 'none' },
                    '&.Mui-selected': { backgroundColor: '#3b82f6', color: '#fff' }
                  }
                }}
              >
                <ToggleButton value="list">
                  <ViewListIcon sx={{ 
                    mr: { xs: 0.5, sm: 1 }, 
                    fontSize: { xs: 16, sm: 18 } 
                  }} />
                  List
                </ToggleButton>
                <ToggleButton value="card">
                  <ViewModuleIcon sx={{ 
                    mr: { xs: 0.5, sm: 1 }, 
                    fontSize: { xs: 16, sm: 18 } 
                  }} />
                  Card
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* Records */}
            {viewMode === 'list' ? (
              <HrList rows={paginatedFilteredRows} chipByStatus={chipByStatus} typeChipSx={typeChipSx} />
            ) : (
              <HrCards rows={paginatedFilteredRows} chipByStatus={chipByStatus} typeChipSx={typeChipSx} />
            )}
            
            {/* Pagination */}
            {filteredRows.length > 0 && (
              <Box sx={{ borderTop: '1px solid #e5e7eb', mt: 2 }}>
                <TablePagination
                  component="div"
                  count={filteredRows.length}
                  page={page}
                  onPageChange={handleChangePage}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  rowsPerPageOptions={[5, 10, 25]}
                  labelRowsPerPage="Rows per page:"
                  labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
                  sx={{
                    '& .MuiTablePagination-selectLabel': {
                      fontSize: { xs: '0.75rem', sm: '0.875rem' }
                    },
                    '& .MuiTablePagination-displayedRows': {
                      fontSize: { xs: '0.75rem', sm: '0.875rem' }
                    },
                    '& .MuiTablePagination-select': {
                      fontSize: { xs: '0.75rem', sm: '0.875rem' }
                    }
                  }}
                />
              </Box>
            )}
          </Paper>
        </>
      ) : (
        <Paper elevation={0} sx={{ 
          p: { xs: 2, sm: 3 }, 
          borderRadius: 2, 
          border: '1px solid #e5e7eb' 
        }}>
          <Typography variant="h6" sx={{ 
            fontWeight: 800, 
            color: '#111827', 
            mb: { xs: 3, sm: 4 },
            fontSize: { xs: '1.1rem', sm: '1.25rem' }
          }}>
            {tab === 'analytics' ? 'Leave Analytics' : 'Reports'}
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center', 
            justifyContent: 'center', 
            py: { xs: 6, sm: 8 }, 
            color: '#9ca3af', 
            gap: { xs: 1, sm: 1.5 },
            textAlign: { xs: 'center', sm: 'left' }
          }}>
            {tab === 'analytics' ? 
              <TrendingUpIcon sx={{ fontSize: { xs: 28, sm: 32 } }} /> : 
              <ReportIcon sx={{ fontSize: { xs: 28, sm: 32 } }} />
            }
            <Typography sx={{ 
              color: '#9ca3af',
              fontSize: { xs: '0.8rem', sm: '0.875rem' }
            }}>
              {tab === 'analytics' ? 'Analytics charts and insights coming soon...' : 'Report builder coming soon...'}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Advanced Filter Dialog */}
      <Dialog open={advOpen} onClose={() => setAdvOpen(false)} fullWidth maxWidth="sm" fullScreen={isMobile}
      >
        <DialogTitle sx={{ 
          fontSize: { xs: '1.1rem', sm: '1.25rem' },
          pr: { xs: 4, sm: 6 }
        }}>
          Advanced Filter
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 1.5, sm: 2 }, 
              mt: 1 
            }}>
              <DatePicker 
                label="Applied From" 
                value={advFrom} 
                onChange={(v) => setAdvFrom(v)} 
                slotProps={{ 
                  textField: { 
                    fullWidth: true,
                    size: 'small'
                  } 
                }} 
              />
              <DatePicker 
                label="Applied To" 
                value={advTo} 
                onChange={(v) => setAdvTo(v)} 
                slotProps={{ 
                  textField: { 
                    fullWidth: true,
                    size: 'small'
                  } 
                }} 
              />
            </Box>
          </LocalizationProvider>
        </DialogContent>
        <DialogActions sx={{ 
          px: { xs: 2, sm: 3 },
          pb: { xs: 1.5, sm: 2 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1, sm: 0 }
        }}>
          <Button 
            onClick={() => { setAdvFrom(null); setAdvTo(null); setAdvOpen(false); }}
            sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' }, width: { xs: '100%', sm: 'auto' } }}
          >
            Clear
          </Button>
          <Button 
            variant="contained" 
            onClick={() => {
              setAdvOpen(false);
              // Reset form data when applying
              setAdvFrom(null);
              setAdvTo(null);
            }}
            sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' }, width: { xs: '100%', sm: 'auto' } }}
          >
            Apply
          </Button>
        </DialogActions>
      </Dialog>

      {/* HR Notification Dialog */}
      <Dialog
        open={notificationOpen}
        onClose={() => setNotificationOpen(false)}
        fullWidth
        maxWidth="md"
        fullScreen={isMobile}
        PaperProps={{
          sx: {
            borderRadius: 2,
            border: '1px solid #e5e7eb',
            backgroundColor: '#f9fafb',
            maxHeight: { xs: '100vh', sm: '80vh' }
          },
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          p: { xs: 2, sm: 2.5 }, 
          borderBottom: '1px solid #e5e7eb', 
          fontSize: { xs: '1.1rem', sm: '1.25rem' }
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <NotificationIcon sx={{ color: '#6b7280' }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              HR Notifications
            </Typography>
          </Box>
          <IconButton onClick={() => setNotificationOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent sx={{ p: { xs: 2, sm: 2.5 } }}>
          {/* Real-time HR notifications list */}
          <Paper elevation={0} sx={{ mb: 2, p: 1.5, border: '1px solid #e5e7eb', borderRadius: 2, backgroundColor: '#fff' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              HR Notifications
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 1, flexDirection: { xs: 'column', sm: 'row' } }}>
              <Button size="small" variant="outlined" onClick={() => {
                try {
                  const persisted = Array.isArray(window.hrNotifications) ? window.hrNotifications : [];
                  // Clean up duplicates
                  const cleaned = persisted.reduce((acc, item) => {
                    const exists = acc.some(existing => 
                      existing.type === item.type && 
                      existing.employeeId === item.employeeId && 
                      Math.abs(new Date(existing.createdAt).getTime() - new Date(item.createdAt).getTime()) < 10000
                    );
                    if (!exists) {
                      acc.push(item);
                    }
                    return acc;
                  }, []);
                  
                  setHrNotifications(cleaned);
                  window.hrNotifications = cleaned;
                  window.hrNotificationsVersion = Date.now();
                } catch (_) {}
              }} sx={{ width: { xs: '100%', sm: 'auto' } }}>Clear Duplicates</Button>
              <Button size="small" variant="outlined" color="error" onClick={() => {
                try {
                  setHrNotifications([]);
                  window.hrNotifications = [];
                  window.hrNotificationsVersion = Date.now();
                } catch (_) {}
              }} sx={{ width: { xs: '100%', sm: 'auto' } }}>Clear</Button>
            </Box>
            {hrNotifications && hrNotifications.length > 0 ? (
              <List dense>
                {hrNotifications.slice(0, 10).map((n) => (
                  <ListItem key={n.id} alignItems="flex-start" sx={{ py: 0.5 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: n.type === 'employee_idle' ? '#f59e0b' : '#16a34a' }}>
                        {n.type === 'employee_idle' ? '⏸️' : '✅'}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${n.employeeName || 'Employee'} (${n.employeeId || '-'})`}
                      secondary={
                        <>
                          <Typography component="div" variant="body2" color="text.secondary">
                            Type: {n.type || '-'} • State: {n.type === 'employee_idle' ? 'Idle' : (n.type === 'employee_active' ? 'Active' : 'Unknown')}
                          </Typography>
                          <Typography component="div" variant="body2" color="text.secondary">
                            {n.type === 'employee_idle' && n.idleSinceIso ? `Idle since ${new Date(n.idleSinceIso).toLocaleTimeString()}` : null}
                            {n.type === 'employee_active' && n.activeAtIso ? `Active at ${new Date(n.activeAtIso).toLocaleTimeString()}` : null}
                          </Typography>
                          <Typography component="div" variant="caption" sx={{ color: '#6b7280' }}>
                            Recorded: {n.createdAt ? new Date(n.createdAt).toLocaleString() : new Date().toLocaleString()}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" sx={{ color: '#6b7280' }}>No notifications yet</Typography>
            )}
          </Paper>
        </DialogContent>
        
        <DialogActions sx={{ 
          px: { xs: 2, sm: 3 },
          pb: { xs: 1.5, sm: 2 },
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1, sm: 0 }
        }}>
          <Button 
            variant="contained" 
            onClick={() => setNotificationOpen(false)}
            sx={{ textTransform: 'none', fontSize: { xs: '0.8rem', sm: '0.875rem' }, width: { xs: '100%', sm: 'auto' } }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
      
    </Box>
  );
};

export default HRView;


