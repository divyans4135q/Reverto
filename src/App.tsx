import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { store } from './store';
import { theme } from './theme';
import Layout from './components/layout/Layout';
import OverviewPage from './pages/OverviewPage';
import ReturnsPage from './pages/ReturnsPage';
import RidersPage from './pages/RidersPage';
import SellersPage from './pages/SellersPage';
import HubsPage from './pages/HubsPage';
import FinancePage from './pages/FinancePage';
import SupportPage from './pages/SupportPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';

const queryClient = new QueryClient();

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<OverviewPage />} />
                <Route path="returns" element={<ReturnsPage />} />
                <Route path="riders" element={<RidersPage />} />
                <Route path="sellers" element={<SellersPage />} />
                <Route path="hubs" element={<HubsPage />} />
                <Route path="finance" element={<FinancePage />} />
                <Route path="support" element={<SupportPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<div>Not Found</div>} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;

