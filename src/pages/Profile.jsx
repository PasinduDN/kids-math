import React from 'react'
import { Container, Typography, Chip, Stack, Paper } from '@mui/material'
import { useAuth } from '../providers/AuthProvider'
import { useProgress } from '../store/useProgress'

export default function Profile(){
  const { user } = useAuth()
  const { level, xp, streak, badges, coins } = useProgress()

  return (
    <Container sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4">Hello {user?.displayName || 'Explorer'} 👋</Typography>
        <Typography mt={2}>Level: {level} • XP: {xp} • 🔥 Streak: {streak} • 🪙 Coins: {coins}</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          {badges.map(b => <Chip key={b} label={b} color="secondary"/>) }
        </Stack>
      </Paper>
    </Container>
  )
}