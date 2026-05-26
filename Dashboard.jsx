
import React, { useState } from 'react';

import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid
} from '@mui/material';


import AccordionView from './AccordionView';
import TableView from './TableView';
import CardView from './CardView';
import KanbanView from './KanbanView';
import DashboardView from './DashboardView';


import { viewOptions } from '../data/viewOptions';

/**
 * DashboardTime Component
 * Main component that provides navigation between different timesheet view modes
 * Includes view selection buttons and renders the appropriate view component
 */
const DashboardTime = () => {
  // State to track which timesheet view is currently active (accordion, card, table, kanban)
  const [activeTimesheetView, setActiveTimesheetView] = useState('accordion');

  return (
    <Box sx={{
      width: { 
        xs: '100%', 
        sm: '100%', 
        md: '100%', 
        lg: '1200px', 
        xl: '1321px' 
      }, 
      marginLeft: { 
        xs: '-10px', 
        sm: '-10px', 
        md: '-10px', 
        lg: '-20px', 
        xl: '-5px' 
      },
      overflow: 'hidden'
    }}>
      {/* Header Section */}
      <Box sx={{ textAlign: 'left', mb: 6, px: 3, pt: 4 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700, 
            color: '#1e293b',
            mb: 2,
            fontSize: { xs: '1.5rem', sm: '2.125rem' }
          }}
        >
          Timesheet Management
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            color: '#64748b',
            fontWeight: 400,
            mb: 4,
            fontSize: { xs: '1rem', sm: '1.25rem' }
          }}
        >
          Track and manage employee timesheet submissions with various view options
        </Typography>
      </Box>

      {/* Design Approaches Section */}
      <Box sx={{ px: 3, mb: 6 }}>
        <Card 
          sx={{ 
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden'
          }}
        >
          <CardContent sx={{ p: 3 }}>
            {/* Header */}
            <Box sx={{ mb: 2 }}>
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 600,
                  color: '#374151',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  fontSize: '1.3rem'
                }}
              >
                📋 Design Approaches for Better Organization
              </Typography>
            </Box>

            {/* View Options Grid - Responsive Layout */}
            <Grid container spacing={2} sx={{ mb: 2 }}>
              {viewOptions.map((option) => (
                <Grid 
                  item 
                  xs={12}
                  sm={12}
                  md={6} 
                  key={option.id}
                >
                  <Box 
                    sx={{ 
                      textAlign: 'center',
                      p: 1.5,
                      backgroundColor: '#ffffff',
                      border: '1px solid #e5e7eb',
                      height: '100%',
                      minHeight: '120px',
                      minWidth: { 
                        xs: '220px', 
                        sm: '480px', 
                        md: '340px', 
                        lg: '270px',
                        xl: '293px'
                      },
                      maxWidth: { 
                        xs: '220px', 
                        sm: '100%', 
                        md: '400px', 
                        lg: '350px',
                        xl: '400px'
                      },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderRadius: 2
                    }}
                  >
                    <Box>
                      <Box 
                        sx={{ 
                          width: 50,
                          height: 50,
                          mx: 'auto',
                          mb: 1.5,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#eff6ff',
                          borderRadius: '50%'
                        }}
                      >
                        {React.createElement(option.icon, { 
                          sx: { fontSize: 24, color: '#3b82f6' }
                        })}
                      </Box>
                      
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          fontWeight: 600,
                          color: '#374151',
                          mb: 1,
                          fontSize: '0.9rem'
                        }}
                      >
                        {option.name}
                      </Typography>
                    </Box>
                    
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: '#6b7280',
                        lineHeight: 1.4,
                        fontSize: '0.8rem'
                      }}
                    >
                      {option.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Box>

      {/* Timesheet View Navigation Buttons */}
      <Box sx={{ px: 3, mb: 4 }}>
        <Card 
          sx={{ 
            backgroundColor: '#f5f5f5',
            border: '1px solid #e2e8f0',
            borderRadius: 3,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            '& .MuiCardContent-root:last-child': { pb: 0 }
          }}
        >
          <CardContent sx={{ px: 0.5, pt: 0.5, pb: 1.5 }}>
            <Grid 
              container 
              spacing={0.5}
              sx={{
                width: '100%',
                mt: 0,
                mb: 0.5
              }}
            >
              {viewOptions.map((option) => {
                const isActive = activeTimesheetView === option.id;
                const IconComponent = option.icon;
                return (
                  <Grid item xs={6} sm={6} md={3} lg={3} key={option.id}>
                    <Button
                      fullWidth
                      variant={isActive ? 'contained' : 'outlined'}
                      startIcon={<IconComponent />}
                      onClick={() => setActiveTimesheetView(option.id)}
                      sx={{
                        borderRadius: 0,
                        py: 0.5,
                        textTransform: 'none',
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        minWidth: { xs: '128px', sm: '124px', md: '183px', lg: '291px', xl: '312px' },
                        maxWidth: { xs: '100%', sm: '100%', md: '100%', lg: '100%', xl: '100%' },
                        backgroundColor: isActive ? '#ffffff' : '#f5f5f5',
                        borderColor: '#e5e7eb',
                        color: isActive ? '#000000' : '#6b7280',
                        border: '1px solid #e5e7eb',
                        minHeight: '32px',
                        '&:hover': {
                          backgroundColor: isActive ? '#ffffff' : '#e5e5e5',
                          borderColor: '#d1d5db'
                        },
                        '&:focus': {
                          outline: 'none',
                          boxShadow: 'none'
                        },
                        '&:focus-visible': {
                          outline: 'none',
                          boxShadow: 'none'
                        }
                      }}
                    >
                      {option.name}
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </CardContent>
        </Card>
      </Box>

      {/* Content Display Area */}
      <Box sx={{ px: 3, pb: 4 }}>
        {activeTimesheetView === 'accordion' ? (
          <AccordionView />
        ) : activeTimesheetView === 'table' ? (
          <TableView />
        ) : activeTimesheetView === 'card' ? (
          <CardView />
        ) : activeTimesheetView === 'kanban' ? (
          <KanbanView />
        ) : (
          <Card sx={{ p: 6, textAlign: 'center', backgroundColor: '#fafafa', borderRadius: 3 }}>
            <Typography variant="h6" sx={{ color: '#64748b', mb: 2 }}>
              Select a view above
            </Typography>
            <Typography variant="body1" sx={{ color: '#94a3b8' }}>
              Click on any view button to see the corresponding timesheet content
            </Typography>
          </Card>
        )}
      </Box>
    </Box>
  );
};

export default DashboardTime;
