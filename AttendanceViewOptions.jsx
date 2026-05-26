// import React from 'react';
// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   Grid
// } from '@mui/material';

// /**
//  * AttendanceViewOptions Component
//  * Displays the attendance view options as shown in the original layout
//  */
// const AttendanceViewOptions = () => {
//   const attendanceViewOptions = [
//     {
//       id: 'dashboard',
//       title: 'Dashboard',
//       description: 'Real-time overview with quick actions',
//       icon: '📊'
//     },
//     {
//       id: 'calendar',
//       title: 'Calendar',
//       description: 'Monthly view with status indicators',
//       icon: '📅'
//     },
//     {
//       id: 'table',
//       title: 'Table',
//       description: 'Detailed records with filtering',
//       icon: '📋'
//     },
//     {
//       id: 'team',
//       title: 'Team Cards',
//       description: 'Employee overview cards',
//       icon: '👥'
//     }
//   ];

//   return (
//     <Box sx={{ px: 3, mb: 6 }}>
//       <Card 
//         sx={{ 
//           backgroundColor: '#f8fafc',
//           border: '1px solid #e2e8f0',
//           borderRadius: 3,
//           boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
//           overflow: 'hidden'
//         }}
//       >
//         <CardContent sx={{ p: 3 }}>
//           {/* Header */}
//           <Box sx={{ mb: 2 }}>
//             <Typography 
//               variant="h5" 
//               sx={{ 
//                 fontWeight: 600,
//                 color: '#374151',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: 1,
//                 fontSize: '1.3rem'
//               }}
//             >
//               🕐 Attendance View Options
//             </Typography>
//           </Box>

//           {/* View Options Grid - Responsive Layout */}
//           <Grid container spacing={2} sx={{ mb: 2 }}>
//             {attendanceViewOptions.map((option) => (
//               <Grid 
//                 item 
//                 xs={12}
//                 sm={12}
//                 md={6} 
//                 key={option.id}
//               >
//                 <Box 
//                   sx={{ 
//                     textAlign: 'center',
//                     p: 1.5,
//                     backgroundColor: '#ffffff',
//                     border: '1px solid #e5e7eb',
//                     height: '100%',
//                     minHeight: '120px',
//                     minWidth: { 
//                       xs: '220px', 
//                       sm: '480px', 
//                       md: '340px', 
//                       lg: '270px',
//                       xl: '293px'
//                     },
//                     maxWidth: { 
//                       xs: '220px', 
//                       sm: '100%', 
//                       md: '400px', 
//                       lg: '350px',
//                       xl: '400px'
//                     },
//                     display: 'flex',
//                     flexDirection: 'column',
//                     justifyContent: 'space-between',
//                     borderRadius: 2
//                   }}
//                 >
//                   <Box>
//                     <Box 
//                       sx={{ 
//                         width: 50,
//                         height: 50,
//                         mx: 'auto',
//                         mb: 1.5,
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center',
//                         backgroundColor: '#eff6ff',
//                         borderRadius: '50%',
//                         fontSize: '24px'
//                       }}
//                     >
//                       {option.icon}
//                     </Box>
                    
//                     <Typography 
//                       variant="body1" 
//                       sx={{ 
//                         fontWeight: 600,
//                         color: '#374151',
//                         mb: 1,
//                         fontSize: '0.9rem'
//                       }}
//                     >
//                       {option.title}
//                     </Typography>
//                   </Box>
                  
//                   <Typography 
//                     variant="body2" 
//                     sx={{ 
//                       color: '#6b7280',
//                       lineHeight: 1.4,
//                       fontSize: '0.8rem'
//                     }}
//                   >
//                     {option.description}
//                   </Typography>
//                 </Box>
//               </Grid>
//             ))}
//           </Grid>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default AttendanceViewOptions; 