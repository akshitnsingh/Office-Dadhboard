import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Box,
  IconButton,
  Divider
} from '@mui/material';
import {
  Business as BusinessIcon,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
  Lock as LockIcon,
  KeyboardArrowDown as ArrowDownIcon,
  Menu as MenuIcon
} from '@mui/icons-material';

/**
 * Header Component
 * Displays the top navigation bar with company logo, user info, and dropdown menu
 * @param {Object} data - Dashboard data containing user and company information
 * @param {Function} handleDrawerToggle - Function to toggle mobile sidebar
 */
const Header = ({ data, handleDrawerToggle }) => {
  // State to control user dropdown menu anchor element
  const [anchorEl, setAnchorEl] = useState(null);
  // Boolean to determine if dropdown menu is open
  const open = Boolean(anchorEl);

  /**
   * Handles avatar click to open user dropdown menu
   * @param {Event} event - Click event object
   */
  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  /**
   * Closes the user dropdown menu
   */
  const handleClose = () => {
    setAnchorEl(null);
  };

  /**
   * Handles logout action
   * Currently logs to console, would typically handle authentication logout
   */
  const handleLogout = () => {
    console.log('Logout clicked');
    handleClose();
  };

  /**
   * Handles settings action
   * Currently logs to console, would typically navigate to settings page
   */
  const handleSettings = () => {
    console.log('Settings clicked');
    handleClose();
  };

  /**
   * Handles change password action
   * Currently logs to console, would typically open password change dialog
   */
  const handleChangePassword = () => {
    console.log('Change password clicked');
    handleClose();
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: 'rgb(77, 46, 131)', height: '100%', width: '100%' }}>
        <Toolbar>
          {/* Left side - Logo and Company Name */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <BusinessIcon sx={{ fontSize: { xs: 32, sm: 32 }, marginRight: 1, color: 'white' }} />
            <Typography variant="h6" component="div" sx={{ 
              fontWeight: 'bold',
              display: { xs: 'none', sm: 'block' }
            }}>
              {data.companyInfo.name}
            </Typography>
          </Box>

          {/* Right side - Avatar with Dropdown */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ marginRight: 1, color: 'white' }}>
              {data.userInfo.name}
            </Typography>
            <IconButton
              onClick={handleAvatarClick}
              sx={{ 
                padding: 0,
                outline: 'none',
                '&:focus': {
                  outline: 'none'
                },
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              <Avatar 
                sx={{ 
                  width: { xs: 32, sm: 40 }, 
                  height: { xs: 32, sm: 40 },
                  backgroundColor: data.userInfo.avatarColor
                }}
              >
                {data.userInfo.avatar}
              </Avatar>
              <ArrowDownIcon 
                sx={{ 
                  color: 'white', 
                  marginLeft: 0.5,
                  fontSize: { xs: 14, sm: 18 },
                  transition: 'transform 0.2s ease-in-out',
                  transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                  filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))'
                }} 
              />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Avatar Dropdown Menu */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          mt: 1,
          minWidth: 200,
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          borderRadius: 2
        }}
      >
        <MenuItem onClick={handleSettings} sx={{ py: 1.5 }}>
          <SettingsIcon sx={{ marginRight: 2, fontSize: { xs: 18, sm: 20 } }} />
          <Typography variant="body2">Settings</Typography>
        </MenuItem>
        
        <MenuItem onClick={handleChangePassword} sx={{ py: 1.5 }}>
          <LockIcon sx={{ marginRight: 2, fontSize: { xs: 18, sm: 20 } }} />
          <Typography variant="body2">Change Password</Typography>
        </MenuItem>
        
        <Divider sx={{ my: 0.5 }} />
        
        <MenuItem onClick={handleLogout} sx={{ py: 1.5, color: '#d32f2f' }}>
          <LogoutIcon sx={{ marginRight: 2, fontSize: { xs: 18, sm: 20 } }} />
          <Typography variant="body2">Logout</Typography>
        </MenuItem>
      </Menu>
    </>
  );
};

export default Header;
