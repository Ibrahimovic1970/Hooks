// src/components/FactorialCalculator.jsx
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

function calculateFactorial(n) {
    if (n <= 1) return 1;
    return n * calculateFactorial(n - 1);
}

export default function FactorialCalculator() {
    const [number, setNumber] = useState(5);
    const resultRef = useRef(null);

    const factorial = useMemo(() => calculateFactorial(number), [number]);

    useEffect(() => {
        if (resultRef.current) {
            gsap.from(resultRef.current, {
                opacity: 1,
                y: 1,
                duration: 0.4,
                ease: 'power2.out',
            });
        }
    }, [factorial]);

    return (
        <div className="card">
            <h3 className="card-title">Factorial Calculator</h3>
            <input
                type="number"
                value={number}
                onChange={(e) => setNumber(Math.min(20, Math.max(0, Number(e.target.value))))}
                min="0"
                max="20"
                style={{
                    width: '60px',
                    padding: '0.6rem',
                    border: '2px solid #ddddddff',
                    borderRadius: '8px',
                    margin: '1rem 0',
                    fontSize: '1rem',
                }}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                <strong style={{ fontSize: '1.2rem' }}>{number}!</strong>
                <span style={{ color: '#e74c3c', fontWeight: 500 }}> = </span>
                <span ref={resultRef} style={{ color: '#e74c3c', fontWeight: 500, fontSize: '1.2rem' }}>
                    {factorial.toLocaleString()}
                </span>
            </div>
        </div>
    );
}