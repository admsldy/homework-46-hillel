import { createSlice } from '@reduxjs/toolkit';
 
const initialState = {
    theme: 'темна',
    language: 'англійська',
};
const exampleSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme(state, action) {
            state.theme = action.payload;
        },
        setLanguage(state, action) {
            state.language = action.payload;
        },
        toggleTheme(state) {
            state.theme = state.theme === 'темна' ? 'світла' : 'темна';
        },
    },
});

export const { setTheme, setLanguage, toggleTheme } = exampleSlice.actions;

export default exampleSlice.reducer;
