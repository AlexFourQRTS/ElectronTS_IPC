
import { HashRouter as Router, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import {
  ThemeProvider, createTheme, CssBaseline, Box, Typography, Button,
  Paper, Container, TextField, List, ListItem, ListItemText, IconButton, Divider
} from '@mui/material';

import { store, RootState, addItem, updateItem, deleteItem, setIpcStatus } from './store/store';

// Page
import { SettingPage } from './page/Setting/SettingPage';
import { ListPage } from './page/List/ListPage';
import { HomePage } from './page/Home/HomePage';
import { Navbar } from './common/Navbar';
import React, { useState, useEffect } from 'react';


export const AppContent = () => {

  const dispatch = useDispatch();
  const { ipcStatus, count } = useSelector((state: RootState) => state.data);

  useEffect(() => {
    const unsubscribe = window.electronAPI.onReply((_event, arg) => {
      dispatch(setIpcStatus(`IPC Toast : ${arg}`));
    });

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <Router>
      <Container maxWidth="sm" sx={{
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        gap: 2
      }}>
        <Paper sx={{ m: 5, p: 4, textAlign: 'center', borderRadius: 2 }}>
          
          <Typography variant="h4" fontWeight="bold">
            <Navbar />
           
          </Typography>

           

          <Typography sx={{ m: 5, p: 4, textAlign: 'center', }} color="primary" gutterBottom>
            {ipcStatus} : {count}
          </Typography>

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/settings" element={<SettingPage />} />
            <Route path="/list" element={<ListPage />} />
          </Routes>
        </Paper>
        
      </Container>
    </Router>
  )
}










export const App = () => {
  const darkTheme = createTheme({ palette: { mode: 'dark', primary: { main: '#00e676' }, background: { default: '#0a1929', paper: '#132f4c' } }, });
  return (
    <Provider store={store}>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
}