

import { HashRouter as Router, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { Delete as DeleteIcon, Edit as EditIcon, Send as SendIcon, Settings as SettingsIcon, Home as HomeIcon } from '@mui/icons-material';
import {
    ThemeProvider, createTheme, CssBaseline, Box, Typography, Button,
    Paper, Container, TextField, List, ListItem, ListItemText, IconButton, Divider
} from '@mui/material';


export const ListPage = () => (

    <Container maxWidth="sm" sx={{ m: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2 }}>


        <Typography variant="h6" color="primary" gutterBottom> ListPage</Typography>


        <Typography variant="body2" sx={{ mb: 3 }}>
            Lorem ipsum dolor sit amet.
        </Typography>
    </Container>
);