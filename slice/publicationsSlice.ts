import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Publication } from '@/types';

interface PublicationsState {
    publications: Publication[];
    loading: boolean;
    error: string | null;
    searchQuery: string;
}

const initialState: PublicationsState = {
    publications: [],
    loading: false,
    error: null,
    searchQuery: '',
};

const publicationsSlice = createSlice({
    name: 'publications',
    initialState,
    reducers: {
        setPublications: (state, action: PayloadAction<Publication[]>) => {
            state.publications = action.payload;
            state.loading = false;
            state.error = null;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
            state.loading = false;
        },
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
        },
    },
});

export const {
    setPublications,
    setLoading,
    setError,
    setSearchQuery,
} = publicationsSlice.actions;

export default publicationsSlice.reducer;