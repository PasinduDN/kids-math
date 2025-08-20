import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: ['Poppins', 'Nunito', 'Comic Neue', 'sans-serif'].join(','),
    h1: { fontWeight: 800 },
    button: { textTransform: 'none', fontWeight: 700 }
  },
  palette: {
    mode: 'light',
    primary: { main: '#7C4DFF' }, // playful purple
    secondary: { main: '#FF6F61' },
    success: { main: '#00C853' },
    error: { main: '#D50000' },
    warning: { main: '#FFAB00' },
    background: { default: '#FFF9F0' }
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999, paddingInline: 20 } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 24 } } }
  }
})

export default theme