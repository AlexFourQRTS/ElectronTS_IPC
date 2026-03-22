

// Store
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, addItem, updateItem, deleteItem, setIpcStatus } from '../../store/store';
// 
import React, { useState, useEffect } from 'react';
import {
    ThemeProvider, createTheme, CssBaseline, Box, Typography, Button,
    Paper, Container, TextField, List, ListItem, ListItemText, IconButton, Divider,
    patch
} from '@mui/material';
import {
    Delete as DeleteIcon,
    Edit as EditIcon,
    Send as SendIcon,
    Settings as SettingsIcon,
    Home as HomeIcon,
    List as ListIcon
} from '@mui/icons-material';



export const HomePage = () => {

    const [input, setInput] = useState('');
    const dispatch = useDispatch();
    const { items } = useSelector((state: RootState) => state.data);

    const Add = () => {
        if (!input) return;

        dispatch(addItem(input));

        // window.electronAPI.sendMessage(`Added item: ${input}`);
        // window.electronAPI.readFile('test.txt');


        // 001 F_IPC
        window.electronAPI.writeFile({ path: "./src/server/output", content: input })
        setInput('');
    };

    return (
        <Container maxWidth="sm" sx={{ m: 5, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2 }}>

            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                <TextField
                    fullWidth size="small" label="New Item"
                    value={input} onChange={(e) => setInput(e.target.value)}
                />
                <Button variant="contained" onClick={Add} startIcon={<SendIcon />}>Add</Button>
            </Box>

            <List sx={{ overflow: 'auto' }}>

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