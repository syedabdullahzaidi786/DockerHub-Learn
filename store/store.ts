import { configureStore } from '@reduxjs/toolkit';
import dockerReducer from './dockerSlice';

export const store = configureStore({
    reducer: {
        docker: dockerReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
