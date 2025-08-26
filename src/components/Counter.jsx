// src/components/Counter.jsx
import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function Counter() {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);

    useEffect(() => {
        // Animasi angka saat berubah
        gsap.to(countRef.current, {
            innerText: count,
            duration: 0.5,
            snap: { innerText: 1 },
            ease: 'power1.out',
        });
    }, [count]);

    const handleIncrement = () => {
        setCount(prev => prev + 1);
        gsap.from(countRef.current, { scale: 1.2, duration: 0.3, ease: 'back.out(1.7)' });
    };

    const handleDecrement = () => {
        setCount(prev => prev - 1);
        gsap.from(countRef.current, { scale: 0.8, duration: 0.3, ease: 'back.out(1.7)' });
    };

    return (
        <div className="card">
            <h2 className="card-title">Counter</h2>
            <div ref={countRef} style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: '#3498db',
                margin: '1rem 0'
            }}>
                {count}
            </div>
            <div>
                <button onClick={handleDecrement}>−</button>
                <button onClick={handleIncrement}>+</button>
            </div>
        </div>
    );
}