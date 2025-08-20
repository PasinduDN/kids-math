import React, { createContext, useContext, useMemo, useState } from 'react'
import { Howl } from 'howler'

const SoundCtx = createContext()
export const useSound = () => useContext(SoundCtx)

export default function SoundProvider({ children }) {
  const [muted, setMuted] = useState(false)
  const sounds = useMemo(() => ({
    click: new Howl({ src: ['/sfx/click.mp3'] }),
    correct: new Howl({ src: ['/sfx/correct.mp3'] }),
    wrong: new Howl({ src: ['/sfx/wrong.mp3'] }),
    levelup: new Howl({ src: ['/sfx/levelup.mp3'] })
  }), [])

  const play = name => { if (!muted && sounds[name]) sounds[name].play() }

  return (
    <SoundCtx.Provider value={{ muted, setMuted, play }}>
      {children}
    </SoundCtx.Provider>
  )
}