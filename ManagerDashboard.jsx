import React, { useMemo, useState } from 'react';
import ManagerList from './components/manager/ManagerList';
import ManagerCards from './components/manager/ManagerCards';
import { managerRows } from './data/managerData';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Chip,
  ToggleButton,
  ToggleButtonGroup,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TablePagination
} from '@mui/material';
import {
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  Schedule as ScheduleIcon,
  Group as GroupIcon,
  EventAvailable as EventAvailableIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  PersonOutline as PersonOutlineIcon,
  CancelOutlined as CancelOutlinedIcon,
  CheckCircleOutlined as CheckCircleOutlinedIcon,
  AccessTimeOutlined as ClockIcon
} from '@mui/icons-material';

const ManagerDashboard = ({ title = 'Manager Dashboard', subtitle = 'Review and approve team leave requests' }) => {
  const [viewMode, setViewMode] = useState('card');
  const [requests, setRequests] = useState([]);
  const [toast, setToast] = useState(null); // { message, type }
  const [confirmDialog, setConfirmDialog] = useState({ open: false, requestId: null, employeeName: '' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const summary = useMemo(
    () => ({ pending: 4, team: 12, approvedThisMonth: 8 }),
    []
  );

  const rows = useMemo(() => managerRows, []);

  // initialize local state for removal operations
  React.useEffect(() => {
    setRequests(rows);
  }, [rows]);

  const showToast = (message) => {
    setToast({ message });
    setTimeout(() => setToast(null), 2000);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Get paginated data
  const paginatedRequests = requests.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleAction = (id, action) => {
    if (action === 'rejected') {
      const found = rows.find((r) => r.id === id);
      const name = found ? found.name : 'employee';
      setConfirmDialog({ open: true, requestId: id, employeeName: name });
      return;
    }
    
    // Handle approve action directly
    setRequests((prev) => prev.filter((r) => r.id !== id));
    const found = rows.find((r) => r.id === id);
    const name = found ? found.name : 'request';
    showToast(`Leave request for ${name} has been ${action}`);
  };

  const handleConfirmReject = () => {
    const { requestId, employeeName } = confirmDialog;
    setRequests((prev) => prev.filter((r) => r.id !== requestId));
    showToast(`Leave request for ${employeeName} has been rejected`);
    setConfirmDialog({ open: false, requestId: null, employeeName: '' });
  };

  const handleCancelReject = () => {
    setConfirmDialog({ open: false, requestId: null, employeeName: '' });
  };

  const handleViewChange = (_e, next) => {
    if (next) setViewMode(next);
  };

  const typeColor = (type) => {
    return 'info'; // Return blue for all types
  };

  const chipStyleByType = (_type) => {
    return {
      backgroundColor: '#2563eb',
      color: '#fff',
      fontWeight: 700,
      transition: 'background-color 0.2s ease',
      '&:hover': { backgroundColor: '#1d4ed8' }
    };
  };

  return (
    <Box sx={{ 
      p: { xs: 2, sm: 2.5, md: 3 }, 
      pl: { xs: 2, sm: 0, md: 3 },
      pr: { xs: 2, sm: 3, md: 3 },
      backgroundColor: '#f8fafc', 
      minHeight: '100vh' 
    }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' }, 
        justifyContent: { xs: 'flex-start', sm: 'space-between' }, 
        mb: { xs: 2, sm: 2.5, md: 3 },
        gap: { xs: 1.5, sm: 0 }
      }}>
        <Box>
          <Typography variant="h4" sx={{ 
            fontWeight: 'bold', 
            color: '#374151', 
            mb: 1, 
            fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
          }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ 
            color: '#6b7280', 
            fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
          }}>
            {subtitle}
          </Typography>
        </Box>

        <Chip
          label={`${summary.pending} Pending`}
          sx={{
            backgroundColor: '#eef2ff',
            color: 'black',
            fontWeight: 700,
            borderRadius: 9999,
            px: { xs: 2, sm: 2, md: 2.5 },
            py: { xs: 0.75, sm: 0.8, md: 1 },
            fontSize: { xs: '0.9rem', sm: '0.9rem', md: '1.1rem' },
            height: 'auto',
            '& .MuiChip-label': {
              px: { xs: 0.5, sm: 0.5, md: 1 }
            }
          }}
        />
      </Box>

      {/* Summary cards */}
      <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} sx={{ mb: { xs: 2, sm: 2.5, md: 3 } }}>
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5, md: 3 }, 
            borderRadius: 2, 
            height: '100%', 
            minWidth: { xs: '280px', sm: '254px', md: '360px', lg: '380px', xl: '407px' }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ 
                color: '#111827', 
                fontWeight: 400,
                fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.875rem' }
              }}>
                Pending Requests
              </Typography>
              <ScheduleIcon sx={{ 
                color: '#f59e0b',
                fontSize: { xs: 18, sm: 19, md: 20 }
              }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 700, 
              color: 'orange',
              fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
            }}>
              {summary.pending}
            </Typography>
            <Typography variant="caption" sx={{ 
              color: '#6b7280',
              fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' }
            }}>
              Awaiting approval
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5, md: 3 }, 
            borderRadius: 2, 
            height: '100%', 
            minWidth: { xs: '280px', sm: '254px', md: '360px', lg: '380px', xl: '407px' }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ 
                color: '#111827', 
                fontWeight: 400,
                fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.875rem' }
              }}>
                Team Members
              </Typography>
              <GroupIcon sx={{ 
                color: '#0ea5e9',
                fontSize: { xs: 18, sm: 19, md: 20 }
              }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 700, 
              color: '#111827',
              fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
            }}>
              {summary.team}
            </Typography>
            <Typography variant="caption" sx={{ 
              color: '#6b7280',
              fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' }
            }}>
              Direct reports
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ 
            p: { xs: 2, sm: 2.5, md: 3 }, 
            borderRadius: 2, 
            height: '100%', 
            minWidth: { xs: '280px', sm: '254px', md: '360px', lg: '380px', xl: '407px' }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ 
                color: '#111827', 
                fontWeight: 400,
                fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.875rem' }
              }}>
                This Month
              </Typography>
              <EventAvailableIcon sx={{ 
                color: '#22c55e',
                fontSize: { xs: 18, sm: 19, md: 20 }
              }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 700, 
              color: '#111827',
              fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
            }}>
              {summary.approvedThisMonth}
            </Typography>
            <Typography variant="caption" sx={{ 
              color: '#6b7280',
              fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' }
            }}>
              Approved requests
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Pending table */}
      <Paper sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderRadius: 2 }}>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' }, 
          justifyContent: { xs: 'flex-start', sm: 'space-between' }, 
          mb: { xs: 1.5, sm: 2, md: 2 },
          gap: { xs: 1, sm: 0.5, md: 0 }
        }}>
          <Typography variant="h6" sx={{ 
            fontWeight: 800, 
            color: '#111827',
            fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.25rem' }
          }}>
            Pending Leave Requests
          </Typography>
          <Paper elevation={0} sx={{ p: 0.5, border: '1px solid #e5e7eb', borderRadius: 2 }}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewChange}
              size="small"
              sx={{
                backgroundColor: '#f3f4f6',
                borderRadius: 1.5,
                p: '2px',
                '& .MuiToggleButton-root': {
                  border: 'none',
                  textTransform: 'none',
                  px: { xs: 1, sm: 1.1, md: 1.5 },
                  py: { xs: 0.5, sm: 0.6, md: 0.75 },
                  fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                  '&:focus': { outline: 'none', boxShadow: 'none' },
                  '&.Mui-focusVisible': { outline: 'none', boxShadow: 'none' },
                  '&.Mui-selected': { backgroundColor: '#3b82f6', color: '#fff' }
                }
              }}
            >
              <ToggleButton value="list">
                <ViewListIcon sx={{ 
                  mr: { xs: 0.5, sm: 0.75, md: 1 }, 
                  fontSize: { xs: 16, sm: 17, md: 18 } 
                }} />
                List
              </ToggleButton>
              <ToggleButton value="card">
                <ViewModuleIcon sx={{ 
                  mr: { xs: 0.5, sm: 0.75, md: 1 }, 
                  fontSize: { xs: 16, sm: 17, md: 18 } 
                }} />
                Card
              </ToggleButton>
            </ToggleButtonGroup>
          </Paper>
        </Box>

        {requests.length === 0 ? (
          <Box sx={{ 
            width: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            py: { xs: 6, sm: 8, md: 10 }, 
            color: '#9ca3af' 
          }}>
            <ClockIcon sx={{ fontSize: { xs: 36, sm: 42, md: 48 }, mb: 1 }} />
            <Typography sx={{ 
              color: '#6b7280', 
              textAlign: 'center',
              fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.875rem' }
            }}>
              No pending leave requests
            </Typography>
          </Box>
        ) : viewMode === 'list' ? (
          <ManagerList requests={paginatedRequests} handleAction={handleAction} typeColor={typeColor} />
        ) : (
          <ManagerCards requests={paginatedRequests} handleAction={handleAction} chipStyleByType={chipStyleByType} />
        )}
        
        {/* Pagination */}
        {requests.length > 0 && (
          <Box sx={{ borderTop: '1px solid #e5e7eb', mt: 2 }}>
            <TablePagination
              component="div"
              count={requests.length}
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
      {toast && (
        <Box sx={{ 
          position: 'fixed', 
          right: { xs: 12, sm: 14, md: 16 }, 
          bottom: { xs: 12, sm: 14, md: 16 }, 
          backgroundColor: '#fff', 
          border: '1px solid #e5e7eb', 
          borderRadius: 2, 
          p: { xs: 1.5, sm: 1.75, md: 2 }, 
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)' 
        }}>
          <Typography variant="body2" sx={{ 
            color: '#111827',
            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' }
          }}>
            {toast.message}
          </Typography>
        </Box>
      )}
      
      {/* Confirmation Dialog for Reject */}
      <Dialog
        open={confirmDialog.open}
        onClose={handleCancelReject}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: { sx: { borderRadius: 2 } }
        }}
      >
        <DialogTitle sx={{ 
          fontWeight: 700, 
          color: '#111827', 
          fontSize: { xs: '1.1rem', sm: '1.25rem' }
        }}>
          Confirm Rejection
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography variant="body1" sx={{ 
            color: '#374151', 
            fontSize: { xs: '0.875rem', sm: '1rem' }
          }}>
            Are you sure you want to reject the leave request for{' '}
            <strong>{confirmDialog.employeeName}</strong>?
          </Typography>
          <Typography variant="body2" sx={{ 
            color: '#6b7280', 
            mt: 1,
            fontSize: { xs: '0.8rem', sm: '0.875rem' }
          }}>
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 1.5, sm: 2 } }}>
          <Button 
            onClick={handleCancelReject}
            variant="outlined"
            sx={{ 
              color: '#6b7280',
              borderColor: '#d1d5db',
              '&:hover': { borderColor: '#9ca3af' }
            }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleConfirmReject}
            variant="contained"
            sx={{ 
              backgroundColor: '#ef4444',
              '&:hover': { backgroundColor: '#dc2626' }
            }}
          >
            Reject Request
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ManagerDashboard;


