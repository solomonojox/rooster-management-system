import { Shift } from '@/src/features/roster/types'
import api from '@/src/services/api'
import { create } from 'zustand'

interface ShiftState {
    shifts: Shift[]
    loading: boolean
    error: string | null

    fetchShifts: (date?: string, room?: string) => Promise<void>
    createShift: (data: Partial<Shift>) => Promise<any>
}

export const useShiftStore = create<ShiftState>((set) => ({
    shifts: [],
    loading: false,
    error: null,

    fetchShifts: async (date, room) => {
        try {
            set({ loading: true, error: null })

            const params: any = {}
            if (date) params.date = date
            if (room) params.room = room

            const response = await api.get(`/apiv2/shift/get-all`, { params })
            console.log('Test',response.data.data)

            set({
                shifts: response.data.data,
                loading: false,
            })
        } catch (error: any) {
            set({
                error: error.message,
                loading: false,
            })
        }
    },

    createShift: async (data) => {
        try {
            await api.post(`/apiv2/shift/create`, data)
        } catch (error: any) {
            set({ error: error.message })
        }
    },
}))