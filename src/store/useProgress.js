import { create } from 'zustand'

export const useProgress = create((set, get) => ({
  xp: 0,
  level: 1,
  streak: 0,
  lastPlayed: null,
  badges: [],
  coins: 0,
  addXP: (amount) => {
    const xpTotal = get().xp + amount
    const level = 1 + Math.floor(xpTotal / 100) // 100 XP per level (tune)
    set({ xp: xpTotal, level })
  },
  addBadge: (id) => set({ badges: Array.from(new Set([...get().badges, id])) }),
  addCoins: (n) => set({ coins: get().coins + n }),
  recordPlay: () => {
    const today = new Date().toDateString()
    const last = get().lastPlayed
    let streak = get().streak
    if (last && new Date(last).toDateString() !== today) streak += 1
    if (!last) streak = 1
    set({ lastPlayed: Date.now(), streak })
  }
}))