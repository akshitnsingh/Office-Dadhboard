import React, { useState } from 'react';
import { dashboardData, IconComponent } from './data.jsx';
import { 
  workAnniversariesData, 
  birthdaysData, 
  todayAbsentData, 
  leavesBalanceData, 
  attendanceData,
  getUpcomingBirthdays,
  getUpcomingAnniversaries,
  getTodayAbsentCount,
  getAttendancePercentage,
  getLeavesSummary
} from './data/dashboardData.js';
import Timer from './components/Timer';
import Announcements from './components/Announcements';
import AttendanceChart from './components/AttendanceChart';
import DataSlider from './components/DataSlider';
import Greeting from './components/Greeting';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import WorkAnniversaries from './components/WorkAnniversaries';
import Birthdays from './components/Birthdays';
import TodaysAbsent from './components/TodaysAbsent';
import LeaveBalance from './components/LeaveBalance';
import AttendanceSummary from './components/AttendanceSummary';
import { styled } from '@mui/material/styles';
import {
  Box,
  Grid,
  Paper,
  Card,
  CardContent,
  Button
} from '@mui/material';


const DashboardItem = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'left',
  color: theme.palette.text.secondary,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
}));

/**
 * Main Dashboard Component
 * Renders the complete dashboard layout with header, sidebar, and main content
 * @param {Object} data - Dashboard data object containing user info, company info, and various data arrays
 * @param {Object} data.userInfo - User information (name, avatar, etc.)
 * @param {Object} data.companyInfo - Company information (name, logo, etc.)
 * @param {Array} data.menuItems - Sidebar menu items
 * @param {Object} dashboardData - Default dashboard data if no data prop is provided
 */
const Dashboard = ({ data = dashboardData }) => {
  // State to control mobile sidebar visibility
  const [mobileOpen, setMobileOpen] = useState(false);

  /**
   * Creates an icon component based on the provided icon name
   * @param {string} iconName - Name of the icon to render
   * @returns {Function} React component function that renders the specified icon
   */
  const getIconComponent = (iconName) => {
    return (props) => <IconComponent iconName={iconName} {...props} />;
  };

  /**
   * Toggles the mobile sidebar open/closed state
   * Called when hamburger menu is clicked on mobile devices
   */
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box className="dashboard-container" sx={{ 
      width: '100vw', 
      height: '100vh', 
      margin: 0, 
      padding: 0, 
      overflowY: 'auto',
      overflowX: 'hidden',
      position: 'fixed',
      top: 0,
      left: 0
    }}>
      {/* Header Container - Full Width */}
      <Grid container spacing={0} sx={{ width: '100vw', maxWidth: '100vw', margin: 0, padding: 0 }}>
        <Grid item xs={12} sx={{ height: '64px', zIndex: 1200, width: '100%' }}>
          <Header data={data} handleDrawerToggle={handleDrawerToggle} />
        </Grid>
      </Grid>

      {/* Main Content Grid Layout */}
      <Grid container spacing={0} sx={{ height: 'calc(100vh - 64px)', width: '100vw', maxWidth: '100vw', flex: 1, margin: 0, padding: 0 }}>



        {/* Content Area - Sidebar and Main Content */}
        <Grid item xs={12} sx={{ display: 'flex', height: '100%', width: '100%', overflow: 'hidden', margin: 0, padding: 0 }}>
          {/* Mobile Backdrop Overlay */}
          {mobileOpen && (
            <Box
              sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                zIndex: 1100,
                display: { xs: 'block', sm: 'none' }
              }}
              onClick={handleDrawerToggle}
            />
          )}
          
          {/* Sidebar Component */}
          <Sidebar 
            data={data}
            mobileOpen={mobileOpen}
            handleDrawerToggle={handleDrawerToggle}
            getIconComponent={getIconComponent}
          />

        {/* Main Dashboard Content */}
        <Box sx={{ 
          flex: 1,
          background: 'linear-gradient(135deg, #f8f9ff 0%, #e8eaff 100%)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          overflowX: 'hidden',
          minWidth: 0,
          height: '100%',
          width: { xs: '100%', sm: 'auto', md: 'auto', lg: 'auto', xl: 'auto' },
          pl: { xs: 1, sm: 2, md: 2.5, lg: 3, xl: 3 },
          pr: { xs: 1, sm: 0, md: 0, lg: 0, xl: 0 },
          pb: { xs: 2, sm: 2, md: 3, lg: 3, xl: 3 },
          boxShadow: 'inset 4px 0 8px rgba(77, 46, 131, 0.1)'
        }}>
          {/* Greeting Card - Above All Cards */}
          {/* Greeting Component */}
          <Greeting userInfo={data.userInfo} />

          {/* Announcements Component - Below Greeting */}
          <Card sx={{ 
            boxShadow: '0 8px 25px rgba(77, 46, 131, 0.15)',
            borderRadius: 3,
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
            border: '1px solid rgba(77, 46, 131, 0.1)',
            borderLeft: '4px solid rgb(77, 46, 131)',
            borderRight: '4px solid rgb(77, 46, 131)',
            p: 1.5,
            mb: 2,
            minHeight: { xs: '180px', sm: '220px', md: '260px', lg: '300px' }
          }}>
            <Announcements />
          </Card>
          
          {/* Main Grid Layout */}
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: {
              xs: '1fr',
              sm: '1fr 1fr',
              md: '1fr 1fr',
              lg: '4.5fr 4.5fr 3fr',
              xl: '4.5fr 4.5fr 3fr'
            },
            gridTemplateRows: {
              xs: 'auto auto auto auto auto',
              sm: 'auto auto auto auto',
              md: 'auto auto auto auto auto',
              lg: '260px 240px',
              xl: '260px 240px'
            },
            gap: { xs: 2, sm: 2, md: 3, lg: 1, xl: 1 },
            minHeight: {
              xs: 'auto',
              sm: 'auto',
              md: 'auto',
              lg: '760px',
              xl: '760px'
            }
          }}>
            {/* Work Anniversaries Component */}
            <WorkAnniversaries workAnniversariesData={workAnniversariesData} />

            {/* Birthdays Component */}
            <Birthdays birthdaysData={birthdaysData} />

            {/* Today's Absent Component */}
            <TodaysAbsent todayAbsentData={todayAbsentData} />

            {/* Leave Balance Component */}
            <LeaveBalance leavesBalanceData={leavesBalanceData} />

            {/* Attendance Summary Component */}
            <AttendanceSummary attendanceData={attendanceData} />
          </Box>
        </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
