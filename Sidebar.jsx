import React, { useState } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore
} from '@mui/icons-material';

const Sidebar = ({ data, mobileOpen, handleDrawerToggle, getIconComponent, onNavigate, currentPath }) => {
  const [openModulesLocal, setOpenModulesLocal] = useState({});

  // Initialize openModules state based on data
  React.useEffect(() => {
    const initialOpenModules = {};
    data.modules.forEach(module => {
      if (module.hasSubItems) {
        initialOpenModules[module.id] = false;
      }
    });
    setOpenModulesLocal(initialOpenModules);
  }, [data.modules]);

  const handleModuleToggleLocal = (moduleId) => {
    setOpenModulesLocal(prev => {
      const newState = {};
      
      // Initialize all modules as closed
      data.modules.forEach(module => {
        if (module.hasSubItems) {
          newState[module.id] = false;
        }
      });
      
      // If clicking the same module that's already open, close it
      if (prev[moduleId]) {
        return newState;
      }
      
      // If clicking a different module, close all others and open this one
      newState[moduleId] = true;
      return newState;
    });
  };

  const handleItemClick = (item) => {
    if (item.path && onNavigate) {
      onNavigate(item.path);
      // Close mobile sidebar after navigation
      if (mobileOpen) {
        handleDrawerToggle();
      }
    }
  };

  const isActiveItem = (item) => {
    return item.path && currentPath === item.path;
  };

  return (
    <Box sx={{ 
      width: { xs: '280px', sm: '180px', md: '220px', lg: '200px' },
      backgroundColor: 'rgb(77, 46, 131)',
      borderRight: '2px solid rgba(255, 255, 255, 0.2)',
      overflow: 'auto',
      padding: 0,
      margin: 0,
      display: { xs: mobileOpen ? 'block' : 'none', sm: 'block' },
      position: { xs: 'fixed', sm: 'static' },
      top: { xs: '64px', sm: 'auto' },
      left: { xs: 0, sm: 'auto' },
      height: 'calc(100vh - 64px)',
      minHeight: 'calc(100vh - 64px)',
      zIndex: { xs: 1200, sm: 'auto' },
      boxShadow: { xs: mobileOpen ? '2px 0 10px rgba(0,0,0,0.3)' : 'none', sm: 'none' },
      transform: { xs: mobileOpen ? 'translateX(0)' : 'translateX(-100%)', sm: 'none' },
      transition: { xs: 'transform 0.3s ease-in-out', sm: 'none' },
      '& *': {
        margin: 0,
        padding: 0
      },
      '& .MuiList-root': {
        margin: 0,
        padding: 0
      },
      '& .MuiCollapse-root': {
        margin: 0,
        padding: 0
      }
    }}>

      {/* Navigation List */}
      <List
        sx={{ 
          width: '100%', 
          bgcolor: 'transparent',
          margin: 0,
          padding: 0,
          '& .MuiListItem-root': {
            margin: 0,
            padding: 0
          },
          '& .MuiListItemButton-root': {
            margin: 0,
            padding: 0,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)'
            }
          },
          '& .MuiListItemIcon-root': {
            color: 'white'
          },
          '& .MuiListItemText-root': {
            color: 'white'
          }
        }}
        component="nav"
        aria-labelledby="nested-list-subheader"
      >
        {data.modules.map((module) => {
          const IconComponent = getIconComponent(module.icon);
          const isActive = isActiveItem(module);
          return (
            <React.Fragment key={module.id}>
              <ListItem disablePadding sx={{ margin: 0, padding: 0 }}>
                <ListItemButton 
                  onClick={() => {
                    if (module.hasSubItems) {
                      handleModuleToggleLocal(module.id);
                    } else {
                      handleItemClick(module);
                    }
                  }}
                  sx={{ 
                    pl: 2, 
                    pr: 0, 
                    margin: 0, 
                    padding: 0,
                    minHeight: '48px',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    '&:hover': {
                      backgroundColor: isActive ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                >
                 <ListItemIcon sx={{ minWidth: '40px', margin: 0, padding: 0, pl: 1 }}>
                   <IconComponent />
                 </ListItemIcon>
                 <ListItemText primary={module.name} />
                 {module.hasSubItems && (
                    openModulesLocal[module.id] ? 
                      <ExpandLess sx={{ 
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontSize: 20,
                        transition: 'all 0.2s ease-in-out',
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))'
                      }} /> : 
                      <ExpandMore sx={{ 
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontSize: 20,
                        transition: 'all 0.2s ease-in-out',
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))'
                      }} />
                  )}
               </ListItemButton>
             </ListItem>
             
             {module.hasSubItems && (
               <Collapse in={openModulesLocal[module.id]} timeout="auto" unmountOnExit>
                 <List component="div" disablePadding sx={{ 
                   margin: 0, 
                   padding: 0,
                   marginLeft: 3,
                   '& .MuiListItem-root': {
                     margin: 0,
                     padding: 0
                   },
                   '& .MuiListItemButton-root': {
                     margin: 0,
                     padding: 0,
                     paddingLeft: '24px !important'
                   }
                 }}>
                   {module.subItems.map((subItem) => {
                     const SubIconComponent = getIconComponent(subItem.icon);
                     const isSubActive = isActiveItem(subItem);
                     return (
                       <ListItem key={subItem.id} disablePadding sx={{ margin: 0, padding: 0, marginLeft: 4 }}>
                         <ListItemButton 
                           onClick={() => handleItemClick(subItem)}
                           sx={{ 
                             pl: 12, 
                             pr: 0, 
                             margin: 0, 
                             padding: 0,
                             minHeight: '40px',
                             borderLeft: '3px solid rgba(255, 255, 255, 0.3)',
                             marginLeft: 3,
                             backgroundColor: isSubActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                             '&:hover': {
                               backgroundColor: isSubActive ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.1)'
                             }
                           }}>
                           <ListItemIcon sx={{ minWidth: '32px', margin: 0, padding: 0, pl: 1 }}>
                             <SubIconComponent />
                           </ListItemIcon>
                           <ListItemText primary={subItem.name} />
                         </ListItemButton>
                       </ListItem>
                     );
                   })}
                 </List>
               </Collapse>
             )}
           </React.Fragment>
          );
        })}
      </List>
    </Box>
  );
};

export default Sidebar;
