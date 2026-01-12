import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { LoginPage } from './pages/LoginPage';
import { RoleBasedDashboard } from './components/RoleBasedDashboard';
function AppContent() {
  const {
    isAuthenticated
  } = useAuth();
  if (!isAuthenticated) {
    return <LoginPage />;
  }
  return <RoleBasedDashboard />;
}
export function App() {
  return <AuthProvider>
      <CurrencyProvider>
        <DataProvider>
          <AppContent />
        </DataProvider>
      </CurrencyProvider>
    </AuthProvider>;
}