
import { HashRouter as Router, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import {
  ThemeProvider, createTheme, CssBaseline, Box, Typography, Button,
  Paper, Container, TextField, List, ListItem, ListItemText, IconButton, Divider
} from '@mui/material';

import { store, RootState, addItem, updateItem, deleteItem, setIpcStatus } from './store/store';

// Page
import { SettingsPage } from './page/Setting/SettingPage';
import { ListPage } from './page/List/ListPage';
import { HomePage } from './page/Home/HomePage';
import { Navbar } from './common/Navbar';

const darkTheme = createTheme({ palette: { mode: 'dark', primary: { main: '#00e676' }, background: { default: '#0a1929', paper: '#132f4c' } }, });

export const App = () => (
  <Provider store={store}>
    <ThemeProvider theme={darkTheme}>

      <CssBaseline />
      <Router>
        <Container maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center',
          gap: 2 }}>

          <Paper sx={{ m: 5, p: 4, textAlign: 'center', borderRadius: 2 }}>
            <Typography variant="h4" fontWeight="bold">
              <Navbar />
            </Typography>

            <Routes>

              <Route path="/" element={<HomePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/list" element={<ListPage />} />

            </Routes>

          </Paper>

        </Container>
      </Router>
    </ThemeProvider>
  </Provider>
);