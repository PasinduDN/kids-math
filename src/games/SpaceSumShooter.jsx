import React, { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Text3D } from '@react-three/drei'
import { Container, Box, Button, Paper, Typography, Stack } from '@mui/material'
import { useProgress } from '../store/useProgress'
import { useSound } from '../providers/SoundProvider'

function Asteroid({ value=0, x=0, z=-10, speed=0.05, target, onHit }){
  const ref = useRef()
  useFrame(() => {
    ref.current.position.z += speed
    if (ref.current.position.z > 2) onHit(false)
  })
  return (
    <group ref={ref} position={[x, 0, z]}>
      <mesh castShadow>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial color={value===target?'#00E676':'#FF7043'} />
      </mesh>
      <Text3D font="/fonts/helvetiker_regular.typeface.json" size={0.4} height={0.1} position={[-0.3, 0.9, 0]}>
        {String(value)}
        <meshStandardMaterial color="#000"/>
      </Text3D>
    </group>
  )
}

export default function SpaceSumShooter(){
  const { addXP, addCoins, addBadge, recordPlay } = useProgress()
  const { play } = useSound()
  const [a,b] = useMemo(() => [Math.floor(Math.random()*10), Math.floor(Math.random()*10)], [])
  const target = a+b
  const options = useMemo(() => {
    const set = new Set([target])
    while (set.size < 4) set.add(Math.floor(Math.random()*19))
    return Array.from(set).sort(() => Math.random()-0.5)
  }, [target])
  const [over, setOver] = useState(false)

  const handleHit = (correct) => {
    if (over) return
    if (correct) {
      play('correct'); addXP(20); addCoins(5); recordPlay()
      if (Math.random() < 0.2) addBadge('Sharp Shooter')
    } else {
      play('wrong')
    }
    setOver(true)
  }

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Paper sx={{ p:2, mb:2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h5">What is {a} + {b} ?</Typography>
          <Button onClick={()=>location.reload()} variant="outlined">New Round</Button>
        </Stack>
      </Paper>

      <Box sx={{ height: 500, borderRadius: 2, overflow:'hidden' }}>
        <Canvas camera={{ position: [0, 3, 6] }} shadows>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5,5,5]} intensity={1} castShadow />
          <Stars />
          <OrbitControls enablePan={false} />
          {options.map((val,i)=> (
            <Asteroid key={i} value={val} x={-3 + i*2} z={-12 - i*2} speed={0.05 + i*0.01}
                      target={target} onHit={(hitEnd)=> hitEnd && handleHit(false)} />
          ))}
        </Canvas>
      </Box>

      <Stack direction="row" spacing={2} mt={2}>
        {options.map((val,i)=> (
          <Button key={i} variant="contained" size="large" onClick={()=> handleHit(val===target)}>
            {val}
          </Button>
        ))}
      </Stack>

      {over && (
        <Typography mt={2} variant="h6">{`Round over! `} {`Answer: ${target}`}</Typography>
      )}
    </Container>
  )
}