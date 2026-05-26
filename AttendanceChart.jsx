import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Box, Typography } from '@mui/material';

/**
 * AttendanceChart Component
 * Displays attendance data as a pie chart with percentage in the center
 * @param {number} attendancePercentage - Percentage of present employees (0-100)
 */
const AttendanceChart = ({ attendancePercentage }) => {
  // Ensure attendancePercentage is a number and handle edge cases
  const percentage = Number(attendancePercentage) || 0;
  const present = Math.max(0, Math.min(100, percentage));
  const absent = 100 - present;
  
  const data = [
    { name: 'Present', value: present, color: '#4caf50' },
    { name: 'Absent', value: absent, color: '#e0e0e0' }
  ];

  return (
    <Box sx={{ 
      width: '100%', 
      height: { xs: 160, sm: 180, md: 200, lg: 220, xl: 220 }, 
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      mt: { xs: 3, sm: 4, md: 5, lg: 7, xl: 7 }
    }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={0}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      
      {/* Center percentage text */}
      <Box sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center'
      }}>
        <Typography variant="h4" sx={{ 
          fontWeight: 'bold', 
          color: '#4caf50',
          fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem', lg: '2rem', xl: '2rem' }
        }}>
          {present}%
        </Typography>
        <Typography variant="body2" sx={{ 
          color: '#666',
          fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.75rem', lg: '0.8rem', xl: '0.8rem' }
        }}>
          Attendance
        </Typography>
      </Box>
    </Box>
  );
};

export default AttendanceChart; 