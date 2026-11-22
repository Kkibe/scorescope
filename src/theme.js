import { createTheme } from '@mui/material/styles';
const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#00c853',
            light: '#5efc82',
            dark: '#009624',
            contrastText: '#000000',
        },
        secondary: {
            main: '#ff9100',
            light: '#ffc246',
            dark: '#c56200',
            contrastText: '#000000',
        },
        background: {
            default: '#080c14',
            paper: '#0f1923',
        },
        text: {
            primary: '#f0f4f8',
            secondary: '#8a9bb0',
        },
        divider: 'rgba(255, 255, 255, 0.08)',
        error: { main: '#f44336' },
        success: { main: '#00c853' },
        warning: { main: '#ff9100' },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontWeight: 800, letterSpacing: '-0.02em' },
        h2: { fontWeight: 700, letterSpacing: '-0.01em' },
        h3: { fontWeight: 700 },
        h4: { fontWeight: 700 },
        h5: { fontWeight: 600 },
        h6: { fontWeight: 600 },
        subtitle1: { fontWeight: 500 },
        button: { fontWeight: 600, textTransform: 'none' },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#1e2d3d #080c14',
                    '&::-webkit-scrollbar': { width: 6 },
                    '&::-webkit-scrollbar-track': { background: '#080c14' },
                    '&::-webkit-scrollbar-thumb': { background: '#1e2d3d', borderRadius: 3 },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    border: '1px solid rgba(255,255,255,0.06)',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { fontWeight: 600 },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: { borderRadius: 8, textTransform: 'none', fontWeight: 600 },
                containedPrimary: { color: '#000000' },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: { backgroundImage: 'none' },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: { backgroundImage: 'none' },
            },
        },
        MuiTab: {
            styleOverrides: {
                root: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem' },
            },
        },
    },
});
export default theme;
