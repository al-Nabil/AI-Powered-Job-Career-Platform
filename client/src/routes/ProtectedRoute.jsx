import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

    if (loading) {
        return (
            <div className='flex h-screen w-full items-center justify-center bg-background'>
                <div className='h-10 w-10 animate-spin rounded-full border-4 border-primary-600 border-t-transparent'></div>
            </div>
        );
    }
    
    // Check Authentication 
    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute; 