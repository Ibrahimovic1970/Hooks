// src/components/TodoReducer.jsx
import React, { useReducer, useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const todoReducer = (state, action) => {
    switch (action.type) {
        case 'ADD':
            return [...state, { id: Date.now(), text: action.text, completed: false }];
        case 'TOGGLE':
            return state.map(todo =>
                todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
            );
        case 'DELETE':
            return state.filter(todo => todo.id !== action.id);
        default:
            return state;
    }
};

export default function TodoReducer() {
    const [todos, dispatch] = useReducer(todoReducer, []);
    const [text, setText] = useState('');
    const listRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        dispatch({ type: 'ADD', text });
        setText('');
    };

    useEffect(() => {
        if (todos.length > 0) {
            const lastItem = listRef.current?.lastChild;
            gsap.from(lastItem, {
                opacity: 0,
                y: 20,
                duration: 0.4,
                ease: 'power2.out'
            });
        }
    }, [todos]);

    const removeTodo = (id) => {
        const item = document.getElementById(`todo-${id}`);
        gsap.to(item, {
            opacity: 0,
            height: 0,
            margin: 0,
            duration: 0.4,
            ease: 'power2.in',
            onComplete: () => dispatch({ type: 'DELETE', id })
        });
    };

    return (
        <div className="card">
            <h2 className="card-title">Todo List</h2>
            <form onSubmit={handleSubmit}>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Tambah todo..."
                    style={{ width: '70%' }}
                />
                <button type="submit" className="success">Tambah</button>
            </form>
            <ul ref={listRef}>
                {todos.map(todo => (
                    <li
                        key={todo.id}
                        id={`todo-${todo.id}`}
                        className={todo.completed ? 'completed' : ''}
                        style={{ display: 'flex', alignItems: 'center' }}
                    >
                        <span style={{ flex: 1 }}>{todo.text}</span>
                        <button
                            onClick={() => dispatch({ type: 'TOGGLE', id: todo.id })}
                            style={{ fontSize: '0.9rem' }}
                        >
                            {todo.completed ? '↩' : '✓'}
                        </button>
                        <button
                            onClick={() => removeTodo(todo.id)}
                            className="danger"
                            style={{ marginLeft: '5px', padding: '2px 6px', fontSize: '0.8rem' }}
                        >
                            ×
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}