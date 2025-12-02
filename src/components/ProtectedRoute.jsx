import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { createPageUrl } from '@/utils';

export default function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        // Show loading state while checking authentication
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D]">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-[#4F46E5] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-[#A1A1A1]">Carregando...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        // Redirect to login page but save the attempted location
        return <Navigate to={createPageUrl("Login")} state={{ from: location }} replace />;
    }

    return children;
}
