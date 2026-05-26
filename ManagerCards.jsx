import React from 'react';
import { Box, Button, Chip, Grid, Paper, Typography } from '@mui/material';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';

const ManagerCards = ({ requests, handleAction, chipStyleByType }) => (
  <Grid container spacing={{ xs: 2, sm: 3 }}>
    {requests.map((r) => (
      <Grid item xs={12} sm={6} md={6} lg={4} key={r.id}>
        <Paper
          sx={{
            p: { xs: 2, sm: 3 },
            borderRadius: 2,
            border: '1px solid #e5e7eb',
            position: 'relative',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: { xs: 2, sm: 3 },
            minHeight: { xs: '120px', sm: '140px' },
            minWidth: { md: '710px',lg: '1140px',xl: '1219px' },
            width: '100%',
            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '4px',
              backgroundColor: '#f59e0b',
              borderTopLeftRadius: '8px',
              borderBottomLeftRadius: '8px'
            }
          }}
        >
          <Box sx={{ pl: 1, flex: 1, width: '100%' }}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' }, 
              gap: { xs: 1, sm: 1.5 }, 
              mb: { xs: 1, sm: 1.5 } 
            }}>
              <Typography sx={{ 
                fontWeight: 700, 
                color: '#111827', 
                fontSize: { xs: '1rem', sm: '1.1rem' }
              }}>
                {r.name}
              </Typography>
              <Chip 
                size="small" 
                label={r.id} 
                sx={{ 
                  backgroundColor: '#f3f4f6', 
                  color: '#374151', 
                  fontWeight: 600,
                  fontSize: { xs: '0.65rem', sm: '0.75rem' }
                }} 
              />
            </Box>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' }, 
              gap: { xs: 1, sm: 2 }, 
              mb: { xs: 1, sm: 1.5 }, 
              flexWrap: 'wrap' 
            }}>
              <Chip 
                size="small" 
                label={r.type} 
                sx={{ 
                  fontWeight: 700, 
                  ...chipStyleByType(r.type),
                  fontSize: { xs: '0.65rem', sm: '0.75rem' }
                }} 
              />
              <Typography variant="body1" sx={{ 
                color: '#111827', 
                fontWeight: 500,
                fontSize: { xs: '0.8rem', sm: '0.875rem' }
              }}>
                {r.dates}
              </Typography>
              <Typography variant="body2" sx={{ 
                color: '#6b7280', 
                fontWeight: 500,
                fontSize: { xs: '0.7rem', sm: '0.75rem' }
              }}>
                ({r.days})
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ 
              color: '#6b7280', 
              mb: { xs: 1, sm: 1.5 }, 
              fontWeight: 500,
              fontSize: { xs: '0.8rem', sm: '0.875rem' }
            }}>
              {r.reason}
            </Typography>
            <Typography variant="body2" sx={{ 
              color: '#6b7280', 
              fontWeight: 500,
              fontSize: { xs: '0.7rem', sm: '0.75rem' }
            }}>
              Applied on: {r.applied}
            </Typography>
          </Box>
          <Box sx={{ 
            display: 'flex', 
            gap: { xs: 0.75, sm: 1 }, 
            alignSelf: { xs: 'stretch', sm: 'flex-start' }, 
            pt: { xs: 0, sm: 1 },
            width: { xs: '100%', sm: 'auto' }
          }}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<CancelOutlinedIcon sx={{ fontSize: { xs: 14, sm: 13, md: 16 } }} />}
              sx={{
                border: '1px solid #ef4444',
                color: '#ef4444',
                backgroundColor: '#fff',
                fontWeight: 600,
                px: { xs: 1, sm: 1, md: 1.25 },
                py: { xs: 0.5, sm: 0.45, md: 0.5 },
                fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.875rem' },
                minWidth: { xs: 'auto', sm: 'auto' },
                flex: { xs: 1, sm: 'none' },
                '&:hover': { borderColor: '#dc2626', backgroundColor: '#fff' }
              }}
              onClick={() => handleAction(r.id, 'rejected')}
            >
              Reject
            </Button>
            <Button
              size="small"
              variant="contained"
              startIcon={<CheckCircleOutlinedIcon sx={{ fontSize: { xs: 14, sm: 13, md: 16 } }} />}
              sx={{ 
                backgroundColor: '#22c55e', 
                fontWeight: 600, 
                px: { xs: 1, sm: 1, md: 1.25 }, 
                py: { xs: 0.5, sm: 0.45, md: 0.5 },
                fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.875rem' },
                minWidth: { xs: 'auto', sm: 'auto' },
                flex: { xs: 1, sm: 'none' },
                '&:hover': { backgroundColor: '#16a34a' } 
              }}
              onClick={() => handleAction(r.id, 'approved')}
            >
              Approve
            </Button>
          </Box>
        </Paper>
      </Grid>
    ))}
  </Grid>
);

export default ManagerCards;


