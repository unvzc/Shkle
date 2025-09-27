
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/Login';
import HomePage from './pages/Home';
import StorePage from './pages/Store';
import GameRoom from './pages/GameRoom';
import PurchasePage from './pages/Purchase';
import PurchaseConfirmationPage from './pages/PurchaseConfirmation';

// A wrapper for routes that require authentication
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return <div className="flex items-center justify-center h-screen bg-primary"><div className="text-white text-2xl">Loading...</div></div>;
  }
  return user ? <>{children}</> : <Navigate to="/" />;
};

function App() {
  return (
    <AuthProvider>
      <div className="bg-primary min-h-screen text-white" style={{ backgroundColor: '#E0B15E' }}>
        <HashRouter>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
            <Route path="/store" element={<ProtectedRoute><StorePage /></ProtectedRoute>} />
            <Route path="/gameroom/:id" element={<ProtectedRoute><GameRoom /></ProtectedRoute>} />
            <Route path="/purchase" element={<ProtectedRoute><PurchasePage /></ProtectedRoute>} />
            <Route path="/purchase/confirm/:packageId" element={<ProtectedRoute><PurchaseConfirmationPage /></ProtectedRoute>} />
          </Routes>
        </HashRouter>
      </div>
    </AuthProvider>
  );
}
/*
================================================================
روابط صفحات الشراء السرية
================================================================
لإضافة 1000 كوينز: /#/purchase/confirm/1000
لإضافة 5000 كوينز: /#/purchase/confirm/5000
لإضافة 15000 كوينز: /#/purchase/confirm/15000
لإضافة 30000 كوينز: /#/purchase/confirm/30000
لإضافة 50000 كوينز: /#/purchase/confirm/50000
================================================================
*/

export default App;
