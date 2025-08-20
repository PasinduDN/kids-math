import React from 'react'
import { Box, Button, Container, Typography } from '@mui/material'
import GoogleIcon from '@mui/icons-material/Google'
import { useAuth } from '../providers/AuthProvider'

export default function Login(){
  const { loginWithGoogle } = useAuth()
  return (
    <Container sx={{ display:'grid', placeItems:'center', height:'60vh' }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>Welcome Back!</Typography>
        <Button onClick={loginWithGoogle} startIcon={<GoogleIcon />} variant="contained">Sign in with Google</Button>
      </Box>
    </Container>
  )
}