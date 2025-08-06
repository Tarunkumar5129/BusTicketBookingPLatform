import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import PaymentPage from './components/PaymentPage'; 
import SearchPage from './components/SearchPage';
import BookingPage from './components/BookingPage';
import MyTicketsPage from './components/MyTicketsPage';
import SignupPage from './components/SignupPage';

function ProtectedRoute({ children }) {
  const user = useSelector((state) => state.user.currentUser);
  return user ? children : <Navigate to="/" />;
}

function App() {
  return (
          <Routes>
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search" 
          element={
            <ProtectedRoute>
              <SearchPage />
            </ProtectedRoute>
          }     
        />
        <Route
          path="/booking/:id"
          element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-tickets"
          element={
            <ProtectedRoute>
              <MyTicketsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    
  );
}

export default App;
