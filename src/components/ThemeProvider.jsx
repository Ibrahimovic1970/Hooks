// src/components/ThemeSwitcher.jsx
import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export default function ThemeSwitcher() {
    const { darkMode, toggleTheme } = useContext(ThemeContext);

    return (
        <div className="card">
            <h3 className="card-title">Theme Switcher</h3>
            <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span>Saat ini:</span>
                <span style={{ fontWeight: 600, color: darkMode ? '#3498db' : '#e74c3c' }}>
                    {darkMode ? 'Dark' : 'Light'}
                </span>
                <button
                    onClick={toggleTheme}
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: '#3498db',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1rem',
                    }}
                >
                    {darkMode ? '☀️' : '🌙'}
                </button>
            </div>
        </div>
    );
}