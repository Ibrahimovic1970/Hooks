// src/components/ScrollPosition.jsx
import React, { useState, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function ScrollPosition() {
    const [scrollY, setScrollY] = useState(0);
    const barRef = useRef(null);

    useLayoutEffect(() => {
        const updateScroll = () => {
            const value = window.scrollY;
            setScrollY(value);

            // Animasi bar progres
            gsap.to(barRef.current, {
                width: `${Math.min(100, (value / (document.body.scrollHeight - window.innerHeight)) * 100)}%`,
                backgroundColor: value > 300 ? '#3498db' : '#2ecc71',
                duration: 0.3,
            });
        };

        window.addEventListener('scroll', updateScroll);
        updateScroll();

        return () => window.removeEventListener('scroll', updateScroll);
    }, []);

    return (
        <div className="card" style={{ position: 'sticky', top: 20 }}>
            <h2 className="card-title">Scroll Position</h2>
            <p>Scroll: <strong>{Math.round(scrollY)}px</strong></p>
            <div style={{
                height: '6px',
                backgroundColor: '#ecf0f1',
                borderRadius: '3px',
                overflow: 'hidden',
                marginTop: '0.5rem'
            }}>
                <div
                    ref={barRef}
                    style={{
                        height: '100%',
                        backgroundColor: '#2ecc71',
                        width: '0%',
                        transition: 'background-color 0.3s'
                    }}
                />
            </div>
        </div>
    );
}