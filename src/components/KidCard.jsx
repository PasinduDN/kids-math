import React from 'react'
import { Card, CardContent, CardActions, Button, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function KidCard({ title, description, to }){
  return (
    <Card elevation={6} sx={{ ':hover': { transform:'scale(1.02)' }, transition:'transform .2s' }}>
      <CardContent>
        <Typography variant="h5" fontWeight={800}>{title}</Typography>
        <Typography color="text.secondary">{description}</Typography>
      </CardContent>
      <CardActions>
        <Button component={Link} to={to} variant="contained">Play</Button>
      </CardActions>
    </Card>
  )
}