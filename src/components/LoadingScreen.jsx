import React from 'react'
import { Box, CircularProgress, Typography } from '@mui/material'
export default function LoadingScreen(){
  return (
    <Box sx={{ display:'grid', placeItems:'center', height:'50vh' }}>
      <CircularProgress />
      <Typography mt={2}>Loading…</Typography>
    </Box>
  )
}