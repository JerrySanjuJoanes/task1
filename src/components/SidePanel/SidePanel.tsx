'use client';
import {  Box, Drawer,  List,  ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home';
import GridViewIcon from '@mui/icons-material/GridView';
import ListIcon from '@mui/icons-material/List';
import TimelineIcon from '@mui/icons-material/Timeline';
import SearchIcon from '@mui/icons-material/Search';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import FolderIcon from '@mui/icons-material/Folder';
import React, { use, useState } from 'react'
import path from 'path';
import { useRouter , usePathname} from 'next/navigation';



const menuItems = [
  { label: "Overview", icon: HomeIcon,path: '/overview' },
  { label: "Boards", icon: GridViewIcon ,path: '/boards'},
  { label: "Backlog", icon: ListIcon,path: '/work-item'},
  { label: "Sprints", icon: TimelineIcon,path: '/sprints'},
  { label: "Queries", icon: SearchIcon,path: '/queries'},
  { label: "Delivery Plans", icon: TrendingUpIcon,path: '/delivery-plans'},
  { label: "Analytic view", icon: TrendingUpIcon,path: '/analytic-view'},
  { label: "Portfolio", icon: FolderIcon, path: '/portfolio' },
  
];

export const SidePanel = () => {
   const router = useRouter(); 
   const pathname = usePathname();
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
                {menuItems.map((item) => {
                  const isSelected = pathname === item.path;
                  return (
                    <ListItemButton
              key={item.label}
             
              onClick={() => router.push(item.path)}
              selected={isSelected}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: 'rgba(77, 171, 245, 0.08)',
                  color: '#4dabf5',
                  borderLeft: '4px solid #4dabf5',
                  '& .MuiListItemIcon-root': {
                    color: '#4dabf5',
                  },
                },
              }}
            >
                        <ListItemIcon>
                            <item.icon />
                        </ListItemIcon>
                        <ListItemText primary={item.label} />
                    </ListItemButton>
                  );
                })}
            </List>

        </Drawer>
      
    </Box>
  )
}

