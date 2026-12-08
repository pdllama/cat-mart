import { createTheme } from "@mui/material";


export default createTheme({
    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            tablet: 768,
            md: 900,
            lg: 1200,
            xl: 1536
        }
    },
    palette: {
        primary: { main: "#B87748", contrastText: "#fff" },
        secondary: { main: "#6E655C", contrastText: "#fff" },
    },
    shape: { borderRadius: 10 },
    typography: {
        fontFamily: '"Krub", sans-serif',
        button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: true },
        },
        MuiTextField: {
            defaultProps: { size: "small", fullWidth: true },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: { backgroundColor: "#fff" },
            },
        },
        MuiSnackbarContent: {
            styleOverrides: {
                root: { backgroundColor: "#6E655C", borderRadius: 10, fontFamily: '"Krub", sans-serif' },
            },
        },
    },
})
