import React from 'react'
import { AppBar, Toolbar, IconButton, Typography, Button, Box } from '@mui/material'
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'
import AccountCircle from '@mui/icons-material/AccountCircle'
import { Link } from 'react-router-dom'
import { useAuth } from '../providers/AuthProvider'

export default function NavBar(){
  const { user, logout } = useAuth()
  return (
    <AppBar position="sticky" color="primary">
      <Toolbar>
        <IconButton size="large" edge="start" color="inherit" component={Link} to="/">
          <SportsEsportsIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 800 }}>Kids Math</Typography>
        <Button component={Link} to="/learn" color="inherit">Learn</Button>
        <Button component={Link} to="/games" color="inherit">Games</Button>
        {user ? (
          <>
            <Button component={Link} to="/profile" color="inherit">Profile</Button>
            <IconButton color="inherit" onClick={logout}><AccountCircle /></IconButton>
          </>
        ) : (
          <Button component={Link} to="/login" variant="contained" color="secondary">Login</Button>
        )}
      </Toolbar>
    </AppBar>
  )
}