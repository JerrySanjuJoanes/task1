import {  Box, Drawer,  List,  ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home';
import GridViewIcon from '@mui/icons-material/GridView';
import ListIcon from '@mui/icons-material/List';
import TimelineIcon from '@mui/icons-material/Timeline';
import SearchIcon from '@mui/icons-material/Search';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import FolderIcon from '@mui/icons-material/Folder';
import React from 'react'



const menuItems = [
  { label: "Overview", icon: HomeIcon },
  { label: "Boards", icon: GridViewIcon },
  { label: "Backlog", icon: ListIcon },
  { label: "Sprints", icon: TimelineIcon },
  { label: "Queries", icon: SearchIcon },
  { label: "Delivery Plans", icon: TrendingUpIcon },
  { label: "Analytic view", icon: TrendingUpIcon },
  { label: "Portfolio", icon: FolderIcon },
  
];

export const SidePanel = () => {
  return (
    <Box>
       
        <Drawer variant='permanent' anchor='left' sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },
        }}>
            <List>
                {menuItems.map((item) => (
                    <ListItemButton key={item.label}>
                        <ListItemIcon>
                            <item.icon />
                        </ListItemIcon>
                        <ListItemText primary={item.label} />
                    </ListItemButton>
                    ))}
            </List>

        </Drawer>
      
    </Box>
  )
}

