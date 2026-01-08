import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { createAuthRoutes } from './routes/AuthRoutes';
import { createAppRoutes } from './routes/AppRoutes';
import { ROUTES } from './routes/constants';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Set to true for development

  const authRoutes = createAuthRoutes(isAuthenticated, () => setIsAuthenticated(true));
  const appRoutes = createAppRoutes(isAuthenticated);

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          {/* Authentication Routes */}
          {authRoutes}

          {/* Protected Application Routes */}
          {appRoutes}

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;