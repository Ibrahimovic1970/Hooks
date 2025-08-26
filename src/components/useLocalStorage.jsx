// src/components/useLocalStorage.jsx
import { useState, useEffect, useDebugValue } from 'react';

export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        window.localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    // Tampilkan di React DevTools
    useDebugValue(`${key}: ${JSON.stringify(value)}`);

    return [value, setValue];
}