import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { 
  ThemeProvider, createTheme, CssBaseline, Box, Typography, Button, 
  Paper, Container, TextField, List, ListItem, ListItemText, IconButton, Divider 
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon, Send as SendIcon, Settings as SettingsIcon, Home as HomeIcon } from '@mui/icons-material';


import { store, RootState, addItem, updateItem, deleteItem, setIpcStatus } from './store';

const darkTheme = createTheme({
  palette: { mode: 'dark', primary: { main: '#00e676' }, background: { default: '#0a1929', paper: '#132f4c' } },
});


const DataManager = () => {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const { items, ipcStatus } = useSelector((state: RootState) => state.data);

 
  useEffect(() => {
    // @ts-ignore
    const unsubscribe = window.electronAPI.onReply((_event, arg) => {
      dispatch(setIpcStatus(`Main says: ${arg}`));
    });
    return () => unsubscribe();
  }, [dispatch]);

  const handleAdd = () => {
    if (!input) return;
    dispatch(addItem(input));
    window.electronAPI.sendMessage(`Added item: ${input}`); 
    setInput('');
  };

  return (
    <Paper sx={{ p: 3, width: '100%', borderRadius: 2 }}>
      <Typography variant="h6" color="primary" gutterBottom>CRUD & IPC Control</Typography>
      
      <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
        <TextField 
          fullWidth size="small" label="New Item" 
          value={input} onChange={(e) => setInput(e.target.value)} 
        />
        <Button variant="contained" onClick={handleAdd} startIcon={<SendIcon />}>Add</Button>
      </Box>

      <Typography variant="caption" sx={{ display: 'block', mb: 2, opacity: 0.7 }}>
        IPC Status: {ipcStatus}
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <List sx={{ maxHeight: 200, overflow: 'auto' }}>
        {items.map((item) => (
          <ListItem 
            key={item.id}
            secondaryAction={
              <Box>
                <IconButton onClick={() => dispatch(updateItem({ id: item.id, newText: item.text + ' (Upd)' }))} color="info">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => dispatch(deleteItem(item.id))} color="error">
                  <DeleteIcon />
                </IconButton>
              </Box>
            }
          >
            <ListItemText primary={item.text} secondary={`ID: ${item.id}`} />
          </ListItem>
        ))}
      </List>
      
      <Button component={RouterLink} to="/settings" startIcon={<SettingsIcon />} sx={{ mt: 2 }}>Settings</Button>
    </Paper>
  );
};


const Settings = () => (
  <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
    <Typography variant="h5" gutterBottom>Settings Page</Typography>
    <Typography variant="body2" sx={{ mb: 3 }}>Data is preserved in Redux while you navigate!</Typography>
    <Button component={RouterLink} to="/" variant="outlined" startIcon={<HomeIcon />}>Back Home</Button>
  </Paper>
);


export const App = () => (
  <Provider store={store}>
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Router>
        <Container maxWidth="sm" sx={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2 }}>
          <Typography variant="h4" fontWeight="bold">
            Redux <span style={{ color: '#00e676' }}>IPC</span> Lab
          </Typography>
          
          <Routes>
            <Route path="/" element={<DataManager />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  </Provider>
);