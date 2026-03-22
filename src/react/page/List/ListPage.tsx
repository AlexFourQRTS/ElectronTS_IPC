

import { Typography, Button, Container, } from '@mui/material';

// REDUX
import { Provider, useDispatch, useSelector } from 'react-redux';
import { RootState, setCount } from '../../store/store';
// Hooks
import { useState } from 'react';

type TableButton = {
    id: number;
    variant: "contained" | "outlined" | "text";
    label: string;

    action?: (val: number) => void;
    value: number;
};

export const ListPage = () => {
    const { count } = useSelector((state: RootState) => state.data);
    const dispatch = useDispatch();

    const [countUI, setCountUI] = useState<number>(count)

    const CountRedux = (value: number) => {
        setCountUI(value);
        dispatch(setCount(value));
    }

    const DTables: TableButton[] = [
        { id: 1, variant: "contained", label: "Set to 1", value: 1, action: CountRedux },
        { id: 2, variant: "outlined", label: "Set to 10", value: 10, action: CountRedux },
        { id: 3, variant: "text", label: "Set to 99", value: 99, action: CountRedux },
        { id: 4, variant: "outlined", label: "Set to 4", value: 4, action: CountRedux },
        { id: 5, variant: "contained", label: "No Action", value: 5 },
    ];

    const RenderButton = DTables.map((item) => (
        <Button key={item.id}
            variant={item.variant}
            onClick={() => item.action?.(item.value)}
        >
            {item.label}
        </Button>
    ));

    return (

        <Container maxWidth="sm" sx={{ m: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2 }}>

            <Typography variant="h6" color="primary" gutterBottom> ListPage</Typography>
            <span>{countUI}</span>
            {RenderButton}

        </Container>
    )
}