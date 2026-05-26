import React, { useState, useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import IconComponent from './IconComponent';
import { dashboardData } from '../data/dashboardData';

const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const mainContentRef = useRef(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Function to get icon component by name
  const getIconComponent = (iconName) => {
    return (props) => <IconComponent iconName={iconName} {...props} />;
  };

  // Handle navigation
  const handleNavigation = (path) => {
    navigate(path);
  };

  // Reset scroll position when route changes
  useEffect(() => {
    const resetScroll = () => {
      // Method 1: Reset main content scroll position using ref
      if (mainContentRef.current) {
        mainContentRef.current.scrollTop = 0;
      }
      
      // Method 2: Reset using querySelector as fallback
      const mainContent = document.querySelector('[data-main-content]');
      if (mainContent) {
        mainContent.scrollTop = 0;
      }
      
      // Method 3: Reset window scroll position as final fallback
      window.scrollTo(0, 0);
      
      // Method 4: Force scroll reset on body and html elements
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    };

    // Immediate reset
    resetScroll();
    
    // Delayed reset to handle any async rendering
    const timer = setTimeout(resetScroll, 100);
    
    // Additional reset after a longer delay to catch any late updates
    const timer2 = setTimeout(resetScroll, 300);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, [location.pathname]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 1300,
        height: '64px'
      }}>
        <Header 
          data={dashboardData} 
          handleDrawerToggle={handleDrawerToggle}
          onNavigate={handleNavigation}
        />
      </Box>

      {/* Sidebar */}
      <Box sx={{ 
        position: 'fixed',
        top: '64px',
        left: 0,
        zIndex: 1200,
        display: { xs: 'none', sm: 'block' }
      }}>
        <Sidebar
          data={dashboardData}
          mobileOpen={mobileOpen}
          handleDrawerToggle={handleDrawerToggle}
          getIconComponent={getIconComponent}
          onNavigate={handleNavigation}
          currentPath={location.pathname}
        />
      </Box>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1100,
            display: { xs: 'block', sm: 'none' }
          }}
          onClick={handleDrawerToggle}
        />
      )}

      {/* Mobile Sidebar */}
      <Box sx={{ 
        display: { xs: 'block', sm: 'none' },
        zIndex: 1250
      }}>
        <Sidebar
          data={dashboardData}
          mobileOpen={mobileOpen}
          handleDrawerToggle={handleDrawerToggle}
          getIconComponent={getIconComponent}
          onNavigate={handleNavigation}
          currentPath={location.pathname}
        />
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        data-main-content
        ref={mainContentRef}
        sx={{
          position: 'fixed',
          top: '64px',
          right: 0,
          bottom: 0,
          left: { xs: 0, sm: '180px',md: '220px', lg: '200px' },
          backgroundColor: '#f8fafc',
          transition: 'left 0.3s ease-in-out',
          overflow: 'auto'
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout; 