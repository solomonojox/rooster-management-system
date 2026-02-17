import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Shift } from '@/types';

interface ShiftsState {
    shifts: Shift[];
    selectedDate: string; // ISO date string
    selectedRoom: string;
    loading: boolean;
    error: string | null;
}

const initialState: ShiftsState = {
    shifts: [],
    selectedDate: new Date(2024, 0, 18).toISOString(), // January 18, 2024
    selectedRoom: 'Room1',
    loading: false,
    error: null,
};

const shiftsSlice = createSlice({
    name: 'shifts',
    initialState,
    reducers: {
        setShifts: (state, action: PayloadAction<Shift[]>) => {
            state.shifts = action.payload;
            state.loading = false;
            state.error = null;
        },
        setSelectedDate: (state, action: PayloadAction<string>) => {
            state.selectedDate = action.payload;
        },
        setSelectedRoom: (state, action: PayloadAction<string>) => {
            state.selectedRoom = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
            state.loading = false;
        },
    },
});

export const {
    setShifts,
    setSelectedDate,
    setSelectedRoom,
    setLoading,
    setError,
} = shiftsSlice.actions;

export default shiftsSlice.reducer;