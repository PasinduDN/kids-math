import React from 'react'
import { Box, Button, Container, Grid, Typography, Card, CardContent } from '@mui/material'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import KidCard from '../components/KidCard'

export default function Home(){
  return (
    <Container sx={{ py: 4 }}>
      <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
           sx={{ textAlign:'center', mb: 4 }}>
        <Typography variant="h2" gutterBottom>Let’s Make Math Fun! 🎉</Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Play games, win badges, and master numbers.
        </Typography>
        <Button component={Link} to="/games" variant="contained" size="large">Start Playing</Button>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <KidCard title="Space Sum Shooter" to="/games/space-sum" description="Blast the asteroid with the correct answer!"/>
        </Grid>
        <Grid item xs={12} md={6}>
          <KidCard title="More Games Soon" to="/games" description="Subtraction Dash, Times Table Tower…"/>
        </Grid>
      </Grid>
    </Container>
  )
}