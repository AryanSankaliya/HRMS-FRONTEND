import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { EmployeeProvider } from './contexts/EmployeeContext';
import { ThemeProvider as CustomThemeProvider } from './contexts/ThemeContext';
import theme from './styles/theme';
import AppRoutes from './routes';
import './styles/global.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <EmployeeProvider>
          <CustomThemeProvider>
            <AppRoutes />
          </CustomThemeProvider>
        </EmployeeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

