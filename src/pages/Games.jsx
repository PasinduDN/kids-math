import React from 'react'
import { Container, Grid } from '@mui/material'
import KidCard from '../components/KidCard'

export default function Games(){
  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={4}><KidCard title="Space Sum Shooter" to="/games/space-sum" description="Addition practice in space"/></Grid>
        {/* Add more games here */}
      </Grid>
    </Container>
  )
}