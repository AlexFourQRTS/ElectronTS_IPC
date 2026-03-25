

import { HashRouter as Router, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { Button, Container, } from '@mui/material';

import {
    Delete as DeleteIcon,
    Edit as EditIcon,
    Send as SendIcon,
    Settings as SettingsIcon,
    Home as HomeIcon,
    List as ListIcon
} from '@mui/icons-material';


export const Navbar = () => (


    <Container maxWidth="sm" sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 2
    }}>

        <Button component={RouterLink} to="/" variant="outlined" startIcon={<HomeIcon />}>
            Home
        </Button>

        <Button component={RouterLink} to="/list" variant="outlined" startIcon={<ListIcon />}>
            List
        </Button>

        <Button component={RouterLink} to="/settings" variant="outlined" startIcon={<SettingsIcon />}>
            Setting
        </Button>

    </Container>

);