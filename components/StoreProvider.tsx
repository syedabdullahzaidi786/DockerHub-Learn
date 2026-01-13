'use client';

import { Provider, useSelector } from 'react-redux';
import { store, RootState } from '@/store/store';
import { ReactNode, useEffect } from 'react';

function ThemeWrapper({ children }: { children: ReactNode }) {
    const theme = useSelector((state: RootState) => state.docker.theme);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    return <>{children}</>;
}

export default function StoreProvider({ children }: { children: ReactNode }) {
    return (
        <Provider store={store}>
            <ThemeWrapper>{children}</ThemeWrapper>
        </Provider>
    );
}
