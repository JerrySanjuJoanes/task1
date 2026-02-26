'use client';
import React from 'react'
import { AppBar, Button, IconButton, Toolbar, Typography } from '@mui/material'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import {  useRouter } from 'next/navigation';

export const NavBar = () => {
  const router = useRouter();
   const logout = () => {
    sessionStorage.removeItem("token");
    router.replace("/login");
  };
  return (
     <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - 240px)`,
          ml: `240px`,
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Project Dashboard
          </Typography>

          <IconButton color="inherit">
            <AccountCircleIcon />
          </IconButton>
          <Button color="inherit"  onClick={logout}>Logout</Button>
        </Toolbar>
      </AppBar>
  )
}


