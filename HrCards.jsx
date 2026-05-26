import React from 'react';
import { Grid, Paper, Box, Typography, Chip } from '@mui/material';
import { CalendarMonthOutlined as CalendarIcon, ApartmentOutlined as ApartmentIcon, PersonOutline as PersonIcon } from '@mui/icons-material';

const HrCards = ({ rows, chipByStatus, typeChipSx }) => (
  <Grid container spacing={{ xs: 2, sm: 2.5 }}>
    {rows.map((r) => (
      <Grid item xs={12} sm={6} md={4} key={r.id}>
        <Paper elevation={0} sx={{ 
          p: { xs: 2, sm: 2.5 }, 
          borderRadius: 2, 
          border: '1px solid #e5e7eb', 
          height: '100%', 
          minWidth: { xs: '100%', sm: '510px', md: '346px', lg: '370px', xl: '395px' },
          minHeight: { xs: '140px', sm: '160px' }
        }}>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateRows: 'auto auto auto auto auto', 
            rowGap: { xs: 0.75, sm: 0.75 } 
          }}>
            {/* Employee Name, ID, and Status */}
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' }, 
              justifyContent: { xs: 'flex-start', sm: 'space-between' },
              gap: { xs: 0.75, sm: 1 } 
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' }, 
                gap: { xs: 0.5, sm: 1 }, 
                width: '100%' 
              }}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: { xs: 0.5, sm: 0.75 } 
                }}>
                  <PersonIcon sx={{ 
                    fontSize: { xs: 16, sm: 18 }, 
                    color: '#9ca3af' 
                  }} />
                  <Typography sx={{ 
                    fontWeight: 700, 
                    color: '#111827',
                    fontSize: { xs: '0.9rem', sm: '0.9rem' } 
                  }}>
                    {r.name}
                  </Typography>
                </Box>
                <Chip 
                  size="small" 
                  label={r.id} 
                  sx={{ 
                    backgroundColor: '#f3f4f6', 
                    color: '#374151',
                    fontSize: { xs: '0.6rem', sm: '0.65rem' },
                    height: { xs: 18, sm: 22 } 
                  }} 
                />
              </Box>
              <Chip 
                size="small" 
                label={chipByStatus(r.status).label} 
                sx={{ 
                  fontWeight: 700, 
                  fontSize: { xs: '0.6rem', sm: '0.65rem' },
                  height: { xs: 18, sm: 22 }, 
                  ...chipByStatus(r.status).sx 
                }} 
              />
            </Box>

            {/* Department and Type */}
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' }, 
              gap: { xs: 0.5, sm: 0.75 }, 
              flexWrap: 'wrap' 
            }}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: { xs: 0.5, sm: 0.75 } 
              }}>
                <ApartmentIcon sx={{ 
                  fontSize: { xs: 14, sm: 16 }, 
                  color: '#9ca3af' 
                }} />
                <Chip 
                  size="small" 
                  label={r.department} 
                  sx={{ 
                    backgroundColor: '#f3f4f6', 
                    color: '#374151',
                    fontSize: { xs: '0.6rem', sm: '0.65rem' },
                    height: { xs: 18, sm: 22 } 
                  }} 
                />
              </Box>
              <Chip 
                size="small" 
                label={r.type} 
                sx={{ 
                  ...typeChipSx,
                  fontSize: { xs: '0.6rem', sm: '0.65rem' },
                  height: { xs: 18, sm: 22 } 
                }} 
              />
            </Box>

            {/* Dates and Duration */}
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' }, 
              gap: { xs: 0.5, sm: 0.75 } 
            }}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: { xs: 0.5, sm: 0.75 } 
              }}>
                <CalendarIcon sx={{ 
                  fontSize: { xs: 14, sm: 16 }, 
                  color: '#9ca3af' 
                }} />
                <Typography variant="body2" sx={{ 
                  color: '#111827',
                  fontSize: { xs: '0.7rem', sm: '0.8rem' } 
                }}>
                  {r.dates}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '0.6rem', sm: '0.65rem' },
                backgroundColor: { xs: '#f3f4f6', sm: 'transparent' },
                px: { xs: 0.25, sm: 0 }, 
                py: { xs: 0.1, sm: 0 }, 
                borderRadius: { xs: 0.5, sm: 0 }, 
                display: 'inline-block' 
              }}>
                ({r.days})
              </Typography>
            </Box>

            {/* Reason */}
            <Typography variant="body2" sx={{ 
              color: '#111827',
              fontSize: { xs: '0.7rem', sm: '0.8rem' }, 
              lineHeight: 1.3 
            }}>
              {r.reason}
            </Typography>

            {/* Applied Date and Approved By */}
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'baseline' }, 
              justifyContent: { xs: 'flex-start', sm: 'space-between' },
              gap: { xs: 0.5, sm: 0.75 } 
            }}>
              <Typography variant="caption" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '0.6rem', sm: '0.65rem' } 
              }}>
                Applied: {r.applied}
              </Typography>
              {r.approvedBy && (
                <Typography variant="caption" sx={{ 
                  color: '#6b7280',
                  fontSize: { xs: '0.6rem', sm: '0.65rem' } 
                }}>
                  Approved by: {r.approvedBy}
                </Typography>
              )}
            </Box>
          </Box>
        </Paper>
      </Grid>
    ))}
  </Grid>
);

export default HrCards;


