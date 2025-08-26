// src/components/UserList.jsx
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const listRef = useRef(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const res = await fetch('https://jsonplaceholder.typicode.com/users'); // ✅ URL diperbaiki (spasi dihapus)
                if (!res.ok) throw new Error('Failed to fetch users');
                const data = await res.json();
                setTimeout(() => {
                    setUsers(data);
                    setLoading(false);
                }, 800);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    useEffect(() => {
        if (!loading && users.length > 0) {
            gsap.from(listRef.current.children, {
                opacity: 1,
                y: 20,
                stagger: 0.1,
                duration: 0.6,
                ease: 'power2.out',
            });
        }
    }, [loading, users]);

    if (loading) {
        return (
            <div className="card">
                <h3 className="card-title">User List</h3>
                <div style={{ padding: '1rem', textAlign: 'center' }}>
                    <div
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            border: '4px solid #3498db',
                            borderTop: '4px solid transparent',
                            animation: 'spin 1s linear infinite',
                            margin: '1rem auto',
                        }}
                    ></div>
                    <p>Loading users...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <h3 className="card-title">User List</h3>
            <ul ref={listRef} style={{ margin: 0, padding: '1rem 0' }}>
                {users.map(user => (
                    <li
                        key={user.id}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.8rem',
                            borderBottom: '1px solid #eee',
                            transition: 'all 0.3s ease',
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            backgroundColor: '#f8f9fa',
                            color: '#2c3e50',
                        }}
                        onMouseEnter={(e) => {
                            gsap.to(e.currentTarget, { background: '#e0e7ff', transform: 'translateX(2px)', duration: 0.3 });
                        }}
                        onMouseLeave={(e) => {
                            gsap.to(e.currentTarget, { background: '', transform: '', duration: 0.3 });
                        }}
                    >
                        <span style={{ fontWeight: 500 }}>{user.name}</span>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}