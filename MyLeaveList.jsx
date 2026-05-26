import React from 'react';
import { Box, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { CalendarToday as CalendarIcon } from '@mui/icons-material';

const MyLeaveList = ({ leaveHistory }) => (
  <Box sx={{ overflowX: 'auto', width: '100%' }}>
    <Table sx={{ minWidth: { xs: '500px', sm: '100%', md: '100%' } }}>
      <TableHead>
        <TableRow>
          <TableCell sx={{ 
            fontWeight: 'bold', 
            backgroundColor: '#f8fafc', 
            color: '#374151',
            fontSize: { xs: '0.65rem', sm: '0.8rem', md: '0.875rem' },
            px: { xs: 0.75, sm: 1.5, md: 2 },
            py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
            minWidth: { xs: '60px', sm: '70px', md: '110px' }
          }}>
            Type
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 'bold', 
            backgroundColor: '#f8fafc', 
            color: '#374151',
            fontSize: { xs: '0.65rem', sm: '0.8rem', md: '0.875rem' },
            px: { xs: 0.75, sm: 1.5, md: 2 },
            py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
            minWidth: { xs: '60px', sm: '70px', md: '110px' }
          }}>
            Status
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 'bold', 
            backgroundColor: '#f8fafc', 
            color: '#374151',
            fontSize: { xs: '0.65rem', sm: '0.8rem', md: '0.875rem' },
            px: { xs: 0.75, sm: 1.5, md: 2 },
            py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
            minWidth: { xs: '90px', sm: '100px', md: '160px' }
          }}>
            Dates
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 'bold', 
            backgroundColor: '#f8fafc', 
            color: '#374151',
            fontSize: { xs: '0.65rem', sm: '0.8rem', md: '0.875rem' },
            px: { xs: 0.75, sm: 1.5, md: 2 },
            py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
            minWidth: { xs: '60px', sm: '80px', md: '180px' }
          }}>
            Reason
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 'bold', 
            backgroundColor: '#f8fafc', 
            color: '#374151',
            fontSize: { xs: '0.65rem', sm: '0.8rem', md: '0.875rem' },
            px: { xs: 0.75, sm: 1.5, md: 2 },
            py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
            minWidth: { xs: '60px', sm: '70px', md: '110px' }
          }}>
            Applied
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {leaveHistory.map((leave, index) => (
          <TableRow key={index} sx={{ backgroundColor: 'white' }}>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1.5, md: 2 },
              py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
              minWidth: { xs: '60px', sm: '70px', md: '110px' }
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body1" sx={{ 
                  fontWeight: 'bold', 
                  color: '#374151',
                  fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem' },
                  lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 }
                }}>
                  {leave.type}
                </Typography>
              </Box>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1.5, md: 2 },
              py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
              minWidth: { xs: '60px', sm: '70px', md: '110px' }
            }}>
              <Chip 
                label={leave.status} 
                color={leave.statusColor} 
                size="small" 
                sx={{ 
                  fontWeight: 'bold', 
                  transition: 'background-color 0.2s ease', 
                  '&:hover': { filter: 'brightness(0.9)' },
                  fontSize: { xs: '0.55rem', sm: '0.65rem', md: '0.75rem' },
                  height: { xs: 18, sm: 20, md: 24 },
                  '& .MuiChip-label': {
                    px: { xs: 0.25, sm: 0.5, md: 1 }
                  }
                }} 
              />
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1.5, md: 2 },
              py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
              minWidth: { xs: '90px', sm: '100px', md: '160px' }
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'column', md: 'row' },
                alignItems: { xs: 'flex-start', sm: 'flex-start', md: 'center' }, 
                gap: { xs: 0.2, sm: 0.3, md: 0.5 } 
              }}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: { xs: 0.5, sm: 0.75, md: 0.5 } 
                }}>
                  <CalendarIcon sx={{ 
                    fontSize: { xs: 10, sm: 12, md: 14 }, 
                    color: '#6b7280' 
                  }} />
                  <Typography variant="body2" sx={{ 
                    color: '#6b7280',
                    fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.875rem' },
                    fontWeight: { xs: 500, sm: 500, md: 400 },
                    lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 }
                  }}>
                    {leave.dateRange}
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ 
                  color: '#6b7280',
                  fontSize: { xs: '0.5rem', sm: '0.6rem', md: '0.75rem' },
                  backgroundColor: { xs: '#f3f4f6', sm: '#f3f4f6', md: 'transparent' },
                  px: { xs: 0.2, sm: 0.3, md: 0 },
                  py: { xs: 0.1, sm: 0.15, md: 0 },
                  borderRadius: { xs: 0.5, sm: 0.5, md: 0 },
                  display: 'inline-block',
                  lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 }
                }}>
                  {leave.days}
                </Typography>
              </Box>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1.5, md: 2 },
              py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
              minWidth: { xs: '60px', sm: '80px', md: '180px' }
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.875rem' },
                maxWidth: { xs: '50px', sm: '80px', md: 'none' },
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 }
              }}>
                {leave.description}
              </Typography>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1.5, md: 2 },
              py: { xs: 0.5, sm: 1, md: 1.75, lg: 2.25, xl: 2.75 },
              minWidth: { xs: '60px', sm: '70px', md: '110px' }
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.875rem' },
                lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 }
              }}>
                {leave.appliedDate}
              </Typography>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Box>
);

export default MyLeaveList;


