// src/App.jsx
import React from 'react';
import Counter from './components/Counter';
import UserList from './components/UserList';
import AutoFocusInput from './components/AutoFocusInput';
import FactorialCalculator from './components/FactorialCalculator';
import ItemList from './components/ItemList';
import TodoReducer from './components/TodoReducer';
import ThemeProvider from './components/ThemeProvider';
import ScrollPosition from './components/ScrollPosition';
import CustomInput from './components/CustomInput';
import useLocalStorage from './components/useLocalStorage';

function App() {
  const [name] = useLocalStorage('userName', 'User');

  return (
    <div className="container">
      <h1>React Hooks Mastery</h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
        Halo, <strong>{name}</strong>! Selamat belajar React 🚀
      </p>

      <Counter />
      <UserList />
      <AutoFocusInput />
      <FactorialCalculator />
      <ItemList />
      <TodoReducer />
      <ThemeProvider />
      <ScrollPosition />
      <CustomInput />
    </div>
  );
}

export default App;