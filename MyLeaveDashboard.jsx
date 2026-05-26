import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
  TablePagination
} from '@mui/material';
import {
  Add as AddIcon,
  Event as EventIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  CalendarToday as CalendarIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import InputAdornment from '@mui/material/InputAdornment';
import MyLeaveList from './components/MyLeaveList';
import MyLeaveCards from './components/MyLeaveCards';
import { leaveBalances, leaveHistory } from './data/myLeaveData';

const MyLeaveDashboard = () => {
  const [viewMode, setViewMode] = useState('card');
  const [applyOpen, setApplyOpen] = useState(false);
  const [form, setForm] = useState({
    leaveType: '',
    startDate: null,
    endDate: null,
    reason: '',
    halfDay: false
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null); // { message, severity }
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Data now imported from ./data/myLeaveData

  const handleViewChange = (event, newViewMode) => {
    if (newViewMode !== null) {
      setViewMode(newViewMode);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Get paginated data
  const paginatedLeaveHistory = leaveHistory.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const handleOpenApply = () => setApplyOpen(true);
  const handleCloseApply = () => {
    setApplyOpen(false);
    // Reset form data when closing
    setForm({
      leaveType: '',
      startDate: null,
      endDate: null,
      reason: '',
      halfDay: false
    });
    setErrors({});
  };
  const showToast = (message) => {
    setToast({ message });
    setTimeout(() => setToast(null), 2500);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.leaveType) newErrors.leaveType = 'Leave type is required';
    if (!form.startDate) newErrors.startDate = 'Start date is required';
    if (!form.endDate) newErrors.endDate = 'End date is required';
    if (!String(form.reason).trim()) newErrors.reason = 'Reason is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;
    
    // Console log the full leave application information
    console.log('=== Leave Application Submitted Successfully ===');
    console.log('Leave Type:', form.leaveType);
    console.log('Start Date:', form.startDate ? form.startDate.format('YYYY-MM-DD') : 'Not set');
    console.log('End Date:', form.endDate ? form.endDate.format('YYYY-MM-DD') : 'Not set');
    console.log('Half Day:', form.halfDay ? 'Yes' : 'No');
    console.log('Reason:', form.reason);
    console.log('Total Days:', form.startDate && form.endDate ? 
      form.endDate.diff(form.startDate, 'day') + 1 : 'Not calculated');
    console.log('==============================================');
    
    // Submit logic here (e.g., send to API)
    setApplyOpen(false);
    showToast('Leave request submitted successfully!');
    // Optional: reset form
    setForm({ leaveType: '', startDate: null, endDate: null, reason: '', halfDay: false });
    setErrors({});
  };

  return (
    <Box sx={{ 
      p: { xs: 2, sm: 2.5, md: 3 }, 
      pl: { xs: 2, sm: 0, md: 3 },
      pr: { xs: 2, sm: 3.5, md: 3 },
      backgroundColor: '#f8fafc', 
      minHeight: '100vh' 
    }}>
      {/* Header Section */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: { xs: 'flex-start', sm: 'space-between' }, 
        alignItems: { xs: 'flex-start', sm: 'center' }, 
        mb: { xs: 3, sm: 3.5, md: 4 },
        gap: { xs: 2, sm: 0 }
      }}>
        <Box>
          <Typography variant="h4" sx={{ 
            fontWeight: 'bold', 
            color: '#374151', 
            mb: 1, 
            fontSize: { xs: '1.5rem', sm: '1.6rem', md: '2rem' }
          }}>
            My Leave Dashboard
          </Typography>
          <Typography variant="body1" sx={{ 
            color: '#6b7280', 
            fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1.1rem' }
          }}>
            Manage your leave requests and view history
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          size="small"
          sx={{
            backgroundColor: '#3b82f6',
            '&:hover': { backgroundColor: '#2563eb' },
            '&:focus': { outline: 'none', boxShadow: 'none' },
            '&.Mui-focusVisible': { outline: 'none', boxShadow: 'none' },
            px: { xs: 1.5, sm: 1.75, md: 2 },
            py: { xs: 0.75, sm: 0.875, md: 1 },
            borderRadius: 1.5,
            fontSize: { xs: '0.5rem', sm: '0.75rem', md: '0.875rem' }
          }}
          onClick={handleOpenApply}
        >
          Apply for Leave
        </Button>
      </Box>

      {/* Leave Balances Section */}
      <Box sx={{ mb: { xs: 3, sm: 3.5, md: 4 } }}>
        <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
          {leaveBalances.map((balance, index) => (
            <Grid item xs={12} sm={6} md={6} lg={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  backgroundColor: 'white',
                  minWidth: { xs: '300px', sm: '254px', md: '236px', lg: '380px', xl: '407px' },
                  borderRadius: 2,
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                  position: 'relative'
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 }, textAlign: 'left' }}>
                  <Box sx={{ 
                    position: 'absolute', 
                    top: { xs: 16, sm: 18, md: 20 }, 
                    right: { xs: 12, sm: 14, md: 16 }, 
                    color: '#9ca3af' 
                  }}>
                    {React.createElement(balance.icon)}
                  </Box>
                  <Typography variant="h6" sx={{ 
                    color: '#374151', 
                    mb: { xs: 2, sm: 1.5, md: 2 }, 
                    fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' }
                  }}>
                    {balance.type}
                  </Typography>
                  <Typography variant="h4" sx={{ 
                    fontWeight: 'bold', 
                    color: '#374151', 
                    mb: { xs: 1, sm: 0.75, md: 1 }, 
                    fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.7rem' }
                  }}>
                    {balance.days} days
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#6b7280', 
                    fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.7rem' }
                  }}>
                    Available
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Leave History Section */}
      <Paper sx={{ 
        p: { xs: 2, sm: 2.5, md: 3 }, 
        backgroundColor: 'white', 
        borderRadius: 2, 
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' 
      }}>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: { xs: 'flex-start', sm: 'space-between' }, 
          alignItems: { xs: 'flex-start', sm: 'center' }, 
          mb: { xs: 2, sm: 2.5, md: 3 },
          gap: { xs: 1.5, sm: 0 }
        }}>
          <Typography variant="h5" sx={{ 
            fontWeight: 'bold', 
            color: '#374151',
            fontSize: { xs: '1.25rem', sm: '1.35rem', md: '1.5rem' }
          }}>
            Leave History
          </Typography>
          <Paper
            elevation={1}
            sx={{
              backgroundColor: 'white',
              borderRadius: 2,
              p: 0.1,
              border: '1px solid #e5e7eb'
            }}
          >
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewChange}
              size="small"
              sx={{
                backgroundColor: '#f3f4f6',
                borderRadius: 2,
                padding: '2px',
                '& .MuiToggleButton-root': {
                  border: 'none',
                  borderRadius: 1.5,
                  px: { xs: 1, sm: 1.25, md: 1.5 },
                  py: { xs: 0.45, sm: 0.55, md: 0.65 },
                  minWidth: { xs: 50, sm: 58, md: 68 },
                  fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' },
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

         {/* Leave History Content */}
         {viewMode === 'list' ? (
           <MyLeaveList leaveHistory={paginatedLeaveHistory} />
         ) : (
           <MyLeaveCards leaveHistory={paginatedLeaveHistory} />
         )}
         
         {/* Pagination */}
         <Box sx={{ borderTop: '1px solid #e5e7eb', mt: 2 }}>
           <TablePagination
             component="div"
             count={leaveHistory.length}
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
       </Paper>

       {/* Apply for Leave Dialog */}
       <Dialog
         open={applyOpen}
         onClose={handleCloseApply}
         fullWidth
         maxWidth="sm"
         slotProps={{
           paper: { sx: { borderRadius: 2 } }
         }}
       >
         <DialogTitle sx={{ 
           fontWeight: 700, 
           color: '#111827', 
           pr: { xs: 4, sm: 6 },
           fontSize: { xs: '1.1rem', sm: '1.25rem' }
         }}>
           Apply for Leave
           <IconButton onClick={handleCloseApply} sx={{ 
             position: 'absolute', 
             right: { xs: 8, sm: 12 }, 
             top: { xs: 8, sm: 12 }, 
             '&:focus': { outline: 'none', boxShadow: 'none' }, 
             '&.Mui-focusVisible': { outline: 'none', boxShadow: 'none' } 
           }}>
             <CloseIcon />
           </IconButton>
         </DialogTitle>
         <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
           <Typography variant="body2" sx={{ 
             color: '#6b7280', 
             mb: { xs: 1.5, sm: 2 },
             fontSize: { xs: '0.875rem', sm: '1rem' }
           }}>
             Fill out the form below to submit your leave request.
           </Typography>

           <Box component="form" onSubmit={handleSubmit}>
             <Box sx={{ mb: { xs: 1.5, sm: 2 } }}>
               <Typography variant="subtitle2" sx={{ 
                 mb: { xs: 0.75, sm: 1 }, 
                 color: '#374151',
                 fontSize: { xs: '0.875rem', sm: '1rem' }
               }}>Leave Type</Typography>
               <TextField
                 select
                 variant="outlined"
                 size="medium"
                 fullWidth
                 value={form.leaveType}
                 onChange={(e) => {
                   setForm({ ...form, leaveType: e.target.value });
                   if (errors.leaveType) setErrors({ ...errors, leaveType: undefined });
                 }}
                 error={Boolean(errors.leaveType)}
                 helperText={errors.leaveType}
                 slotProps={{
                   select: {
                     displayEmpty: true,
                     renderValue: (selected) => selected || 'Select leave type'
                   }
                 }}
                 sx={{
                   '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
                   '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#cbd5e1' },
                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3b82f6' },
                   '& .MuiOutlinedInput-input': { 
                     color: (form.leaveType ? '#111827' : '#6b7280'),
                     fontSize: { xs: '0.875rem', sm: '1rem' }
                   }
                 }}
               >
                 <MenuItem value="" disabled>Select leave type</MenuItem>
                 {['Annual Leave', 'Sick Leave', 'Personal Leave','Maternity Leave','Paternity Leave','Emergency Leave'].map((type) => (
                   <MenuItem key={type} value={type}>{type}</MenuItem>
                 ))}
               </TextField>
             </Box>

             <LocalizationProvider dateAdapter={AdapterDayjs}>
               <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mb: { xs: 1.5, sm: 2 } }}>
                 <Grid item xs={12} sm={6}>
                   <Typography variant="subtitle2" sx={{ 
                     mb: { xs: 0.75, sm: 1 }, 
                     color: '#374151',
                     fontSize: { xs: '0.875rem', sm: '1rem' }
                   }}>Start Date</Typography>
                   <DatePicker
                     value={form.startDate}
                     onChange={(newValue) => {
                       setForm({ 
                         ...form, 
                         startDate: newValue,
                         // Automatically set end date to same date for convenience
                         // Most employees take leave for one day
                         endDate: newValue 
                       });
                       if (errors.startDate) setErrors({ ...errors, startDate: undefined });
                     }}
                     disableMaskedInput
                     disablePast
                     slotProps={{
                       textField: {
                         fullWidth: false,
                         error: Boolean(errors.startDate),
                         helperText: errors.startDate,
                         InputProps: {
                           startAdornment: (
                             <InputAdornment position="start">
                               <CalendarIcon sx={{ fontSize: { xs: 16, sm: 18 }, color: '#9ca3af' }} />
                             </InputAdornment>
                           )
                         },
                         placeholder: 'Pick a date',
                         inputProps: { placeholder: 'Pick a date' },
                         sx: {
                           width: { xs: '100%', sm: 265 },
                           '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
                           '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#cbd5e1' },
                           '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3b82f6' }
                         }
                       }
                     }}
                   />
                 </Grid>
                 <Grid item xs={12} sm={6}>
                   <Typography variant="subtitle2" sx={{ 
                     mb: { xs: 0.75, sm: 1 }, 
                     color: '#374151',
                     fontSize: { xs: '0.875rem', sm: '1rem' }
                   }}>End Date</Typography>
                   <DatePicker
                     value={form.endDate}
                     onChange={(newValue) => {
                       setForm({ ...form, endDate: newValue });
                       if (errors.endDate) setErrors({ ...errors, endDate: undefined });
                     }}
                     disableMaskedInput
                     disablePast
                     slotProps={{
                       textField: {
                         fullWidth: false,
                         error: Boolean(errors.endDate),
                         helperText: errors.endDate,
                         InputProps: {
                           startAdornment: (
                             <InputAdornment position="start">
                               <CalendarIcon sx={{ fontSize: { xs: 16, sm: 18 }, color: '#9ca3af' }} />
                             </InputAdornment>
                           )
                         },
                         placeholder: 'Pick a date',
                         inputProps: { placeholder: 'Pick a date' },
                         sx: {
                           width: { xs: '100%', sm: 265 },
                           '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
                           '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#cbd5e1' },
                           '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3b82f6' }
                         }
                       }
                     }}
                   />
                 </Grid>
               </Grid>
             </LocalizationProvider>

             <Box>
               <Typography variant="subtitle2" sx={{ 
                 mb: { xs: 0.75, sm: 1 }, 
                 color: '#374151',
                 fontSize: { xs: '0.875rem', sm: '1rem' }
               }}>Reason</Typography>
               <TextField
                 fullWidth
                 multiline
                 minRows={3}
                 value={form.reason}
                 onChange={(e) => {
                   setForm({ ...form, reason: e.target.value });
                   if (errors.reason) setErrors({ ...errors, reason: undefined });
                 }}
                 error={Boolean(errors.reason)}
                 helperText={errors.reason}
                 placeholder="Please provide a reason for your leave request..."
                 sx={{
                   '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
                   '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#cbd5e1' },
                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#3b82f6' },
                   '& .MuiOutlinedInput-input': {
                     fontSize: { xs: '0.875rem', sm: '1rem' }
                   }
                 }}
               />
             </Box>
           </Box>
         </DialogContent>
         <DialogActions sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 1.5, sm: 2 } }}>
           {form.startDate && form.endDate && form.startDate.isSame(form.endDate, 'day') && (
             <Box sx={{ display: 'flex', alignItems: 'center', mr: 'auto' }}>
               <FormControlLabel
                 control={
                   <Checkbox
                     checked={form.halfDay || false}
                     onChange={(e) => setForm({ ...form, halfDay: e.target.checked })}
                     sx={{
                       color: '#6b7280',
                       '&.Mui-checked': {
                         color: '#3b82f6',
                       },
                     }}
                   />
                 }
                 label={
                   <Typography variant="body2" sx={{ color: '#374151', fontSize: '0.875rem' }}>
                     Half Day
                   </Typography>
                 }
               />
             </Box>
           )}
           <Button variant="outlined" onClick={handleCloseApply}>Cancel</Button>
           <Button variant="contained" onClick={handleSubmit} sx={{ backgroundColor: '#3b82f6', '&:hover': { backgroundColor: '#2563eb' } }}>Submit Request</Button>
         </DialogActions>
       </Dialog>
       {toast && (
         <Box sx={{ 
           position: 'fixed', 
           right: { xs: 12, sm: 16 }, 
           bottom: { xs: 12, sm: 16 }, 
           backgroundColor: '#fff', 
           border: '1px solid #e5e7eb', 
           borderRadius: 2, 
           p: { xs: 1, sm: 1.5 }, 
           boxShadow: '0 2px 10px rgba(0,0,0,0.08)' 
         }}>
           <Typography variant="body2" sx={{ 
             color: '#111827',
             fontSize: { xs: '0.8rem', sm: '0.875rem' }
           }}>{toast.message}</Typography>
         </Box>
       )}
     </Box>
  );
};

export default MyLeaveDashboard;
