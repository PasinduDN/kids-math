import React from 'react'
import AuthProvider from './providers/AuthProvider'
import SoundProvider from './providers/SoundProvider'
import NavBar from './components/NavBar'
import AppRoutes from './routes'

export default function App(){
  return (
    <AuthProvider>
      <SoundProvider>
        <NavBar />
        <AppRoutes />
      </SoundProvider>
    </AuthProvider>
  )
}