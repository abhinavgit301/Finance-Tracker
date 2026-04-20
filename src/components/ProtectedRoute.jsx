import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  console.log('ProtectedRoute', { currentUser: !!currentUser });

  if (!currentUser) {
    return <Navigate to="/" />;
  }

  return children;
}
