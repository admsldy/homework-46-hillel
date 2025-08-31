import { createSlice } from '@reduxjs/toolkit';
import { fetchData } from '../asyncAction/fetchData';

const dataSlice = createSlice({
    name: 'data',
    initialState: {
        items: [],
        status: 'idle', // idle | loading | succeeded | failed
        error: null
    },
    reducers: {
        clearError(state) { state.error = null; },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchData.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchData.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchData.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export default dataSlice.reducer;
