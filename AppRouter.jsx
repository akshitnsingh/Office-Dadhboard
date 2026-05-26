import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import DashboardTime from '../components/Dashboard';
import Dashboard from '../../../../DashboardUI/dashboard/src/UI';
import AttendanceManagement from '../pages/attendance-management/AttendanceManagement';
import DashboardView from '../components/DashboardView';
import MyLeaveDashboard from '../pages/leave-management/MyLeaveDashboard';
import ManagerDashboard from '../pages/leave-management/ManagerDashboard';
import HRView from '../pages/leave-management/HRView';
import TimeReports from '../pages/reports/TimeReports';
import NotFound from '../components/NotFound';
import Portal from '../pages/HrPortal/portal';

/**
 * AppRouter Component
 * Handles all routing configuration for the application
 */
const AppRouter = () => {
  return (
    <Router>
      <Routes>
        {/* Main App Routes - with Layout (Sidebar + Header) */}
        <Route path="/" element={<Layout><Dashboard /></Layout>} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/timesheet" element={<Layout><DashboardTime /></Layout>} />
        <Route path="/attendance" element={<Layout><AttendanceManagement /></Layout>} />
        <Route path="/attendance/*" element={<Layout><AttendanceManagement /></Layout>} />
        <Route path="/leave/my-leave" element={<Layout><MyLeaveDashboard /></Layout>} />
        <Route path="/leave/manager" element={<Layout><ManagerDashboard /></Layout>} />
        <Route path="/leave/hr-view" element={<Layout><HRView /></Layout>} />
        <Route path="/reports/time" element={<Layout><TimeReports /></Layout>} />
        <Route path="/status" element={<Layout><DashboardView /></Layout>} />
        <Route path="/gallery" element={<Layout><Portal /></Layout>} />
        <Route path="/gallery/*" element={<Layout><Portal /></Layout>} />
        {/* 404 Route - without Layout (no Sidebar + Header) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default AppRouter; 