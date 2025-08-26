// src/components/CustomInput.jsx
import React, { forwardRef, useRef, useImperativeHandle, useEffect } from 'react';
import { gsap } from 'gsap';

const CustomInput = forwardRef((props, ref) => {
    const inputRef = useRef();

    useImperativeHandle(ref, () => ({
        focus: () => {
            inputRef.current?.focus();
            gsap.to(inputRef.current, { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 });
        },
        getValue: () => inputRef.current?.value,
    }));

    useEffect(() => {
        gsap.from(inputRef.current, {
            opacity: 1,
            x: -20,
            duration: 0.6,
            ease: 'power2.out'
        });
    }, []);

    return (
        <input
            ref={inputRef}
            type="text"
            placeholder="Masukkan teks..."
            style={{
                padding: '0.8rem',
                width: '100%',
                border: '2px solid #3498db',
                borderRadius: '8px',
                margin: '1rem 0',
                fontSize: '1rem',
                color: '#2c3e50',
            }}
        />
    );
});

export default function ParentComponent() {
    const inputRef = useRef();

    const triggerFocus = () => {
        inputRef.current?.focus();
    };

    const logValue = () => {
        alert('Nilai: ' + inputRef.current?.getValue());
    };

    return (
        <div className="card">
            <h3 className="card-title">Custom Input</h3>
            <CustomInput ref={inputRef} />
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button
                    onClick={triggerFocus}
                    style={{
                        background: '#9b59b6',
                        color: 'white',
                        border: 'none',
                        padding: '0.6rem 1.2rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                    }}
                >
                    Fokuskan
                </button>
                <button
                    onClick={logValue}
                    style={{
                        background: '#2ecc71',
                        color: 'white',
                        border: 'none',
                        padding: '0.6rem 1.2rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                    }}
                >
                    Ambil Nilai
                </button>
            </div>
        </div>
    );
}