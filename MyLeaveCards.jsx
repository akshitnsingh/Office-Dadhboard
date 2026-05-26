import React from 'react';
import { Grid, Paper, Box, Typography, Chip } from '@mui/material';
import { CalendarToday as CalendarIcon } from '@mui/icons-material';

const MyLeaveCards = ({ leaveHistory }) => (
  <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
    {leaveHistory.map((leave, index) => (
      <Grid item xs={12} md={6} key={index}>
        <Paper
          sx={{
            p: { xs: 2, sm: 2.5, md: 3 },
            backgroundColor: 'white',
            borderRadius: 2,
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            height: '100%',
            minHeight: { xs: 120, sm: 130, md: 140 },
            minWidth: { xs: '100%', sm: '500px', md: '706px', lg: '560px', xl: '600px' }
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' }, 
            gap: { xs: 1.5, sm: 1.75, md: 2 } 
          }}>
            <Box sx={{ 
              color: leave.statusColor === 'success' ? '#10b981' : '#f59e0b', 
              mt: { xs: 0, sm: -6, md: -8 }, 
              mr: { xs: 0, sm: -0.5, md: -1 },
              alignSelf: { xs: 'flex-start', sm: 'center' }
            }}>
              {React.createElement(leave.icon, { 
                sx: { fontSize: { xs: 20, sm: 22, md: 24 } } 
              })}
            </Box>
            <Box sx={{ flexGrow: 1, width: '100%' }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' }, 
                justifyContent: { xs: 'flex-start', sm: 'space-between' }, 
                mb: { xs: 1, sm: 1.25, md: 1 },
                gap: { xs: 1, sm: 0.5, md: 0 }
              }}>
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'flex-start', sm: 'center' }, 
                  gap: { xs: 1, sm: 1.5, md: 2 },
                  width: '100%'
                }}>
                  <Typography variant="h6" sx={{ 
                    fontWeight: 'bold', 
                    color: '#374151', 
                    fontSize: { xs: '1rem', sm: '1.05rem', md: '1.1rem' }
                  }}>
                    {leave.type}
                  </Typography>
                  <Chip 
                    label={leave.status} 
                    color={leave.statusColor} 
                    size="small" 
                    sx={{ 
                      fontWeight: 'bold', 
                      transition: 'background-color 0.2s ease', 
                      '&:hover': { filter: 'brightness(0.9)' },
                      fontSize: { xs: '0.7rem', sm: '0.72rem', md: '0.75rem' },
                      height: { xs: 20, sm: 22, md: 24 }
                    }} 
                  />
                </Box>
                <Typography variant="body2" sx={{ 
                  color: '#6b7280',
                  fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                  alignSelf: { xs: 'flex-start', sm: 'flex-end' }
                }}>
                  Applied: {leave.appliedDate}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ 
                color: '#6b7280', 
                mb: { xs: 1, sm: 1.25, md: 1 },
                fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.875rem' },
                lineHeight: { xs: 1.3, sm: 1.4, md: 1.5 }
              }}>
                {leave.description}
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: { xs: 1, sm: 1.25, md: 1 },
                flexWrap: 'wrap'
              }}>
                <CalendarIcon sx={{ 
                  fontSize: { xs: 14, sm: 15, md: 16 }, 
                  color: '#6b7280' 
                }} />
                <Typography variant="body2" sx={{ 
                  color: '#6b7280',
                  fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                  lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 }
                }}>
                  {leave.dateRange}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Grid>
    ))}
  </Grid>
);

export default MyLeaveCards;


