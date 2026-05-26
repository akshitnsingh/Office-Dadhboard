import React from 'react';
import { Box, Chip, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

const HrList = ({ rows, chipByStatus, typeChipSx }) => (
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
            Department
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '60px', sm: '80px' }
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
            minWidth: { xs: '70px', sm: '90px' }
          }}>
            Status
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
            minWidth: { xs: '100px', sm: '130px' }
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
            minWidth: { xs: '80px', sm: '120px' }
          }}>
            Reason
          </TableCell>
          <TableCell sx={{ 
            fontWeight: 700, 
            color: '#111827', 
            backgroundColor: '#f8fafc',
            fontSize: { xs: '0.65rem', sm: '0.8rem' },
            px: { xs: 0.75, sm: 1 },
            py: { xs: 0.5, sm: 1, lg: 1.5, xl: 1.75 },
            minWidth: { xs: '90px', sm: '110px' }
          }}>
            Applied
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '80px', sm: '100px' }
            }}>
              <Typography sx={{ 
                fontWeight: 700, 
                color: '#111827',
                fontSize: { xs: '0.7rem', sm: '0.8rem' }
              }}>
                {r.name}
              </Typography>
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '70px', sm: '90px' }
            }}>
              <Chip 
                size="small" 
                label={r.department} 
                sx={{ 
                  backgroundColor: '#f3f4f6', 
                  color: '#374151',
                  fontSize: { xs: '0.55rem', sm: '0.7rem' },
                  height: { xs: 16, sm: 22 }
                }} 
              />
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '60px', sm: '80px' }
            }}>
              <Chip 
                size="small" 
                label={r.type} 
                sx={{ 
                  ...typeChipSx,
                  fontSize: { xs: '0.55rem', sm: '0.7rem' },
                  height: { xs: 16, sm: 22 }
                }} 
              />
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '70px', sm: '90px' }
            }}>
              <Chip 
                size="small" 
                label={chipByStatus(r.status).label} 
                sx={{ 
                  ...chipByStatus(r.status).sx,
                  fontSize: { xs: '0.55rem', sm: '0.7rem' },
                  height: { xs: 16, sm: 22 }
                }} 
              />
            </TableCell>
            <TableCell sx={{ 
              px: { xs: 0.75, sm: 1 },
              py: { xs: 0.5, sm: 1, lg: 2, xl: 2.5 },
              minWidth: { xs: '100px', sm: '130px' }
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
              minWidth: { xs: '80px', sm: '120px' }
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '0.6rem', sm: '0.8rem' },
                maxWidth: { xs: '70px', sm: '160px' },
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
              py: { xs: 0.5, sm: 1, lg: 1.5, xl: 1.75 },
              minWidth: { xs: '90px', sm: '110px' }
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' }, 
                gap: { xs: 0.25, sm: 0.5 } 
              }}>
                <Typography variant="body2" sx={{ 
                  color: '#6b7280',
                  fontSize: { xs: '0.6rem', sm: '0.8rem' },
                  lineHeight: 1.2
                }}>
                  {r.applied}
                </Typography>
                {r.approvedBy && (
                  <Typography variant="caption" sx={{ 
                    color: '#6b7280',
                    fontSize: { xs: '0.5rem', sm: '0.7rem' }
                  }}>
                    By: {r.approvedBy}
                  </Typography>
                )}
              </Box>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Box>
);

export default HrList;


