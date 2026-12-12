import React from 'react'
import useAuth from '../hooks/useAuth.jsx'
import { Navigate, Outlet } from 'react-router-dom'
import AuthLoading from './AuthLoading.jsx';

export default function ProtectRoutes() {
    const { isAuthenticated, user, loading } = useAuth();
   
    if (loading) {
        return <AuthLoading />
    }


    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    if (user.role != "admin") {
        return <Navigate to="/login" replace />
    }


    return <Outlet />
}
