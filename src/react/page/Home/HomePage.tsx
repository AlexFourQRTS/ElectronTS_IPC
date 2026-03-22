

// Store
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, addItem, updateItem, deleteItem, setIpcStatus } from '../../store/store';
// 
import React, { useState, useEffect } from 'react';
import {
    ThemeProvider, createTheme, CssBaseline, Box, Typography, Button,
    Paper, Container, TextField, List, ListItem, ListItemText, IconButton, Divider
} from '@mui/material';
import {
    Delete as DeleteIcon,
    Edit as EditIcon,
    Send as SendIcon,
    Settings as SettingsIcon,
    Home as HomeIcon,
    List as ListIcon
} from '@mui/icons-material';
import { HashRouter as Router, Routes, Route, Link as RouterLink } from 'react-router-dom';


export const HomePage = () => {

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
        <Container maxWidth="sm" sx={{m:5, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2 }}>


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

        </Container>
    );
};