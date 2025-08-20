import React from 'react'
import { Container, Typography, List, ListItem, ListItemText } from '@mui/material'

export default function Learn(){
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Learning Paths</Typography>
      <List>
        <ListItem><ListItemText primary="Addition" secondary="Start with numbers up to 10, then 20, 50, 100" /></ListItem>
        <ListItem><ListItemText primary="Subtraction" secondary="Borrowing made easy with visuals" /></ListItem>
        <ListItem><ListItemText primary="Multiplication" secondary="Arrays and groups with 3D blocks" /></ListItem>
      </List>
    </Container>
  )
}