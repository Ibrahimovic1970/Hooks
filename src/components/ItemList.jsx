// src/components/ItemList.jsx
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function ItemList() {
    const [items, setItems] = useState(['Item 1', 'Item 2']);
    const listRef = useRef(null);

    const addItem = useCallback(() => {
        const newItem = `Item ${items.length + 1}`;
        setItems(prev => [...prev, newItem]);

        const newItemElement = listRef.current?.lastChild;
        if (newItemElement) {
            gsap.from(newItemElement, {
                opacity: 0,
                y: 20,
                scale: 0.95,
                duration: 0.5,
                ease: 'back.out(1.3)',
            });
        }
    }, [items.length]);

    const removeItem = (index) => {
        const item = document.getElementById(`item-${index}`);
        if (item) {
            gsap.to(item, {
                opacity: 0,
                height: 0,
                margin: 0,
                duration: 0.4,
                ease: 'power2.in',
                onComplete: () => {
                    setItems(prev => prev.filter((_, i) => i !== index));
                }
            });
        }
    };

    useEffect(() => {
        gsap.from(listRef.current, {
            opacity: 1,
            y: 30,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.2,
        });
    }, []);

    return (
        <div className="card">
            <h3 className="card-title">Item List</h3>
            <button onClick={addItem} className="success">
                ➕ Tambah Item
            </button>

            <ul ref={listRef} style={{ marginTop: '1rem', padding: 0, listStyle: 'none' }}>
                {items.map((item, index) => (
                    <li
                        key={index}
                        id={`item-${index}`}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.8rem',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '8px',
                            marginBottom: '0.5rem',
                            transition: 'all 0.3s ease',
                            border: '1px solid #ddd',
                            color: '#2c3e50',
                        }}
                        onMouseEnter={(e) => {
                            gsap.to(e.currentTarget, { background: '#e0e7ff', transform: 'translateX(4px)', duration: 0.3 });
                        }}
                        onMouseLeave={(e) => {
                            gsap.to(e.currentTarget, { background: '', transform: '', duration: 0.3 });
                        }}
                    >
                        <span style={{ fontWeight: 500 }}>{item}</span>
                        <button
                            onClick={() => removeItem(index)}
                            style={{
                                fontSize: '0.8rem',
                                padding: '0.2rem 0.5rem',
                                border: 'none',
                                borderRadius: '4px',
                                background: '#e74c3c',
                                color: 'white',
                                cursor: 'pointer',
                            }}
                        >
                            ×
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}