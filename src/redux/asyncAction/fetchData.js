import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchData = createAsyncThunk (
    'data/fetchAll',
    async (_, {rejectWithValue}) => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            if (!response.ok) {
                return rejectWithValue(`HTTP ${response.status}`);
            }
            const data = await response.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
);