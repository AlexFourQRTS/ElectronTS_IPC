import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Button, Container, Box, Menu, MenuItem, Fade, Divider, Typography } from '@mui/material';

import {
    Home as HomeIcon,
    Code as TsIcon,
    AccountTree as OopIcon,
    AutoAwesome as DecoIcon,
    Terminal as DevIcon,
    FactCheck as SolidIcon,
    Lightbulb as PrinciplesIcon,
    Layers as NestIcon,
    Storage as DbIcon,
    RocketLaunch as CiCdIcon,
    BugReport as TestIcon,
    Schema as PatternIcon,
    MilitaryTech as SeniorIcon,
    Security as SecurityIcon,
    KeyboardArrowDown as ArrowIcon
} from '@mui/icons-material';

import {
    TsToolsTable,
    ArchitectureTable,
    DeclarativeTable,
    NestJSTable,
    SeniorTable,
    PatternsTable,
    EngineeringTable,
    DevTable

} from './NavMok';


type NavItem  ={
    label: string;
    to: string;
    desc?: string;
    icon?: React.ReactNode;
}

type NavGroup = {
    subTitle?: string;
    items: NavItem[];
}

type  NavDropdownProps = {
    title: string;
    icon: React.ReactNode;
    groups: NavGroup[];
    color?: "primary" | "secondary" | "inherit" | "success" | "error" | "info" | "warning";
}


const NavDropdown = ({ title, groups, icon, color }: NavDropdownProps) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const Click = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
    const Close = () => setAnchorEl(null);

    return (
        <Box>
            <Button
                variant="outlined"
                onClick={Click}
                startIcon={icon}
                endIcon={<ArrowIcon />}
                color={color}
                sx={{ textTransform: 'none', fontWeight: 600, whiteSpace: 'nowrap' }}
            >
                {title}
            </Button>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={Close}

            >

                {

                    groups.map((group, idx) => (
                        <Box key={idx}>
                            {group.subTitle && (
                                <Typography variant="caption" sx={{ px: 2, py: 1, color: 'primary.main', display: 'block', fontWeight: 'bold', bgcolor: '#f0f4f8', textTransform: 'uppercase', fontSize: '0.7rem' }}>
                                    {group.subTitle} [cite: 107, 144]
                                </Typography>
                            )}
                            {
                                group.items.map((item) => (
                                    <MenuItem
                                        key={item.label}
                                        component={RouterLink}
                                        to={item.to}
                                        onClick={Close}
                                        sx={{ flexDirection: 'column', alignItems: 'flex-start', py: 1.5 }}
                                    >
                                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{item.label}</Typography>
                                        {item.desc && (
                                            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem', lineHeight: 1.2, mt: 0.5 }}>
                                                {item.desc}
                                            </Typography>
                                        )}
                                    </MenuItem>
                                ))}
                            {idx < groups.length - 1 && <Divider />}
                        </Box>
                    ))}
            </Menu>
        </Box>
    );
};


export const Navbar = () => {


    const NavbarTable = [
        { id: 1, title: "Home", icon: <DevIcon />, groups: DevTable },
        { id: 2, title: "TS Tools", icon: <TsIcon />, groups: TsToolsTable },
        { id: 3, title: "Declarative", icon: <DecoIcon />, groups: DeclarativeTable },
        { id: 4, title: "NestJS", icon: <NestIcon />, groups: NestJSTable },
        { id: 5, title: "Patterns", icon: <PatternIcon />, groups: PatternsTable },
        { id: 6, title: "Engineering", icon: <CiCdIcon />, groups: EngineeringTable },
        { id: 7, title: "OOP", icon: <OopIcon />, groups: ArchitectureTable },
        { id: 8, title: "Senior", icon: <SeniorIcon />, groups: SeniorTable },
    ]


    return (

        <Container maxWidth={false} sx={{ p: 3 }}>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>

                {NavbarTable.map(nav => (
                    <NavDropdown
                        key={nav.id}
                        title={nav.title}
                        icon={nav.icon}
                        groups={nav.groups.map(item => ({ items: item.items }))}
                    />
                ))}

            </Box>
        </Container>
    )
}

