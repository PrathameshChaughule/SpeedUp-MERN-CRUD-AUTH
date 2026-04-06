import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { jwtDecode } from "jwt-decode";

const ProtectedRoute = ({ allowedRoles }) => {
    const isAuth = localStorage.getItem("token");

    if (!isAuth) return <Navigate to='/' />

    const decoded = jwtDecode(isAuth)

    return (
        allowedRoles.includes(decoded.role) ? <Outlet /> : <Navigate to='/unauth' />
    )
}

export default ProtectedRoute