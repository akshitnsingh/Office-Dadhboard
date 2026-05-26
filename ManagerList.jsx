import React from 'react';
import { Box, Chip, IconButton, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { ViewList as ViewListIcon, Close as CloseIcon, Check as CheckIcon } from '@mui/icons-material';

const ManagerList = ({ requests, handleAction, typeColor }) => (
  <Box sx={{ overflowX: 'auto', width: '100%' }}>
    <Table size="small" sx={{ minWidth: { xs: '580px', sm: '100%' } }}>
      <TableHead>
        <TableRow>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '80px', sm: '100px' }
          }}>
            Employee
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '70px', sm: '90px' }
          }}>
            Type
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '90px', sm: '110px' }
          }}>
            Dates
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '60px', sm: '90px' }
          }}>
            Reason
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '60px', sm: '70px' }
          }}>
            Applied
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '70px', sm: '90px' }
          }}>
            Actions
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {requests.map((r) => (
          <TableRow key={r.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '80px', sm: '100px' }
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' }, 
                gap: { xs: 0.25, sm: 1.5 } 
              }}>
                <Typography sx={{ 
                  fontWeight: 700, 
                  color: '#111827',
                  fontSize: { xs: '0.7rem', sm: '0.8rem' },
                  lineHeight: 1.2
                }}>
                  {r.name}
                </Typography>
                <Chip 
                  size="small" 
                  label={r.id} 
                  sx={{ 
                    backgroundColor: '#f3f4f6', 
                    color: '#374151',
                    fontSize: { xs: '0.55rem', sm: '0.7rem' },
                    height: { xs: 16, sm: 22 },
                    '& .MuiChip-label': { px: { xs: 0.25, sm: 0.5 } }
                  }} 
                />
              </Box>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '70px', sm: '90px' }
            }}>
              <Chip 
                size="small" 
                label={r.type} 
                color={typeColor(r.type)} 
                sx={{ 
                  fontWeight: 700, 
                  transition: 'background-color 0.2s ease', 
                  '&:hover': { backgroundColor: '#1d4ed8', color: '#fff' },
                  fontSize: { xs: '0.55rem', sm: '0.7rem' },
                  height: { xs: 16, sm: 22 },
                  '& .MuiChip-label': { px: { xs: 0.25, sm: 0.5 } }
                }} 
              />
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '90px', sm: '110px' }
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' }, 
                gap: { xs: 0.2, sm: 0.5 } 
              }}>
                <Typography variant="body2" sx={{ 
                  color: '#111827',
                  fontSize: { xs: '0.6rem', sm: '0.8rem' },
                  fontWeight: { xs: 500, sm: 400 },
                  lineHeight: 1.2
                }}>
                  {r.dates}
                </Typography>
                <Typography variant="caption" sx={{ 
                  color: '#6b7280',
                  fontSize: { xs: '0.5rem', sm: '0.7rem' },
                  backgroundColor: { xs: '#f3f4f6', sm: 'transparent' },
                  px: { xs: 0.2, sm: 0 },
                  py: { xs: 0.1, sm: 0 },
                  borderRadius: { xs: 0.5, sm: 0 },
                  display: 'inline-block',
                  lineHeight: 1.2
                }}>
                  ({r.days})
                </Typography>
              </Box>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '60px', sm: '90px' }
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '0.6rem', sm: '0.8rem' },
                maxWidth: { xs: '50px', sm: '140px' },
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: { xs: 'nowrap', sm: 'normal' },
                lineHeight: 1.2
              }}>
                {r.reason}
              </Typography>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '60px', sm: '70px' }
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '0.6rem', sm: '0.8rem' },
                lineHeight: 1.2
              }}>
                {r.applied}
              </Typography>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 1.5, xl: 1.75 },
              minWidth: { xs: '70px', sm: '90px' }
            }}>
              <Box sx={{ 
                display: 'flex', 
                gap: { xs: 0.25, sm: 0.75 },
                flexDirection: { xs: 'column', sm: 'row' }
              }}>
                <IconButton 
                  size="small" 
                  sx={{ 
                    border: '1px solid #e5e7eb', 
                    color: '#ef4444',
                    width: { xs: 24, sm: 28 },
                    height: { xs: 24, sm: 28 }
                  }} 
                  onClick={() => handleAction(r.id, 'rejected')}
                >
                  <CloseIcon sx={{ fontSize: { xs: 12, sm: 14 } }} />
                </IconButton>
                <IconButton 
                  size="small" 
                  sx={{ 
                    backgroundColor: '#22c55e', 
                    color: '#fff', 
                    '&:hover': { backgroundColor: '#16a34a' },
                    width: { xs: 24, sm: 28 },
                    height: { xs: 24, sm: 28 }
                  }} 
                  onClick={() => handleAction(r.id, 'approved')}
                >
                  <CheckIcon sx={{ fontSize: { xs: 12, sm: 14 } }} />
                </IconButton>
              </Box>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Box>
);

export default ManagerList;


