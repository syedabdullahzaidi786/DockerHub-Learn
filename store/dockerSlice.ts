import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type OS = 'windows' | 'linux' | 'mac';
export type Theme = 'light' | 'dark';

interface DockerState {
    selectedOS: OS;
    currentLesson: string;
    completedLessons: string[];
    theme: Theme;
    isSidebarOpen: boolean;
}

const initialState: DockerState = {
    selectedOS: 'windows',
    currentLesson: 'intro',
    completedLessons: [],
    theme: 'light',
    isSidebarOpen: false,
};

const dockerSlice = createSlice({
    name: 'docker',
    initialState,
    reducers: {
        setOS: (state, action: PayloadAction<OS>) => {
            state.selectedOS = action.payload;
        },
        setCurrentLesson: (state, action: PayloadAction<string>) => {
            state.currentLesson = action.payload;
        },
        completeLesson: (state, action: PayloadAction<string>) => {
            if (!state.completedLessons.includes(action.payload)) {
                state.completedLessons.push(action.payload);
            }
        },
        toggleTheme: (state) => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
        setTheme: (state, action: PayloadAction<Theme>) => {
            state.theme = action.payload;
        },
        toggleSidebar: (state) => {
            state.isSidebarOpen = !state.isSidebarOpen;
        },
        setSidebarOpen: (state, action: PayloadAction<boolean>) => {
            state.isSidebarOpen = action.payload;
        },
    },
});

export const { setOS, setCurrentLesson, completeLesson, toggleTheme, setTheme, toggleSidebar, setSidebarOpen } = dockerSlice.actions;
export default dockerSlice.reducer;
