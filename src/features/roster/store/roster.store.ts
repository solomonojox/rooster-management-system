import { create } from 'zustand'

interface RosterState {
    selectedDate: string
    setSelectedDate: (date: string) => void
}

export const useRosterStore = create<RosterState>((set) => ({
    selectedDate: '',
    setSelectedDate: (date) => set({ selectedDate: date }),
}))
