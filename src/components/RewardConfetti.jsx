import React, { useEffect } from 'react'
import confetti from 'canvas-confetti'

export default function RewardConfetti({ fire=false }){
  useEffect(()=>{ if(fire) confetti({ particleCount: 120, spread: 70 }) }, [fire])
  return null
}