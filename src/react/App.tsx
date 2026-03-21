import React, { useState, useEffect } from 'react';

export const App = () => {
  const [status, setStatus] = useState('Ожидаю нажатия...');

  useEffect(() => {

    const unsubscribe = window.electronAPI.onReply((event, arg) => {
      console.log('Ответ получен:', arg);
      setStatus(arg);
    });


    return () => unsubscribe();
  }, []);

  const handleClick = () => {
    setStatus('Отправка...');
    window.electronAPI.sendMessage('Привет из React!');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Electron + React + TS</h1>
      <div style={styles.card}>
        <p>Статус IPC: <strong>{status}</strong></p>
        <button style={styles.button} onClick={handleClick}>
          Проверить связь с Main
        </button>
      </div>
    </div>
  );
};


const styles = {
  container: { height: '100vh', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2c3e50', color: 'white', fontFamily: 'sans-serif' },
  card: { backgroundColor: '#34495e', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' as const },
  title: { marginBottom: '1rem' },
  button: { padding: '10px 20px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px' }
};

