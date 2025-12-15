import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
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
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>;
}