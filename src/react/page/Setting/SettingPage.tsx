import React, { useState, useEffect } from 'react';
import {
    Container, TextField, Button, Box, Typography,
    InputAdornment, IconButton, Snackbar, Alert
} from '@mui/material';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import SaveIcon from '@mui/icons-material/Save';



export const SettingPage = () => {
    const [path, setPath] = useState('');
    const [openSnackbar, setOpenSnackbar] = useState(false);

    useEffect(() => {
        window.dbConfig.getPath().then((savedPath) => {
            if (savedPath) setPath(savedPath);
        });
    }, []);

    const SelectFile = async () => {
        const selectedPath = await window.dbConfig.selectFile();
        if (selectedPath) setPath(selectedPath)
    };

    const Save = () => {
        window.dbConfig.savePath(path);
        setOpenSnackbar(true); 
    };

    const CloseSnackbar = (event?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') return;
        setOpenSnackbar(false);
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom>
                Настройки базы данных
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
                <TextField
                    fullWidth
                    label="Путь к таблице"
                    value={path}
                    variant="outlined"
                    slotProps={{
                        input: {
                            readOnly: true,
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={SelectFile} edge="end" color="primary">
                                        <FolderOpenIcon />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={Save}
                    disabled={!path}
                    size="large"
                >
                    Сохранить настройки
                </Button>
            </Box>

            <Snackbar
                open={openSnackbar}
                autoHideDuration={3000}
                onClose={CloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert onClose={CloseSnackbar} severity="success" sx={{ width: '100%' }}>
                    Путь успешно сохранен!
                </Alert>
            </Snackbar>
        </Container>
    );
};