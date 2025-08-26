// src/components/AutoFocusInput.jsx
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function AutoFocusInput() {
    const containerRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        // Animasi muncul
        gsap.from(containerRef.current, {
            opacity: 1,
            y: 2,
            duration: 0.8,
            ease: 'power3.out',
        });

        // Fokus otomatis
        inputRef.current?.focus();
    }, []);

    return (
        <div ref={containerRef} className="card">
            <h3 className="card-title">Auto Focus Input</h3>
            <input
                ref={inputRef}
                type="text"
                placeholder="Kursor fokus otomatis 🎯"
                style={{
                    padding: '0.8rem',
                    width: '100%',
                    border: '2px solid #ddd',
                    borderRadius: '8px',
                    margin: '1.5rem 0', // ⚠️ Jarak lebih besar
                    fontSize: '1rem',
                    color: '#2c3e50',
                    transition: 'all 0.3s ease',
                }}
            />
        </div>
    );
}