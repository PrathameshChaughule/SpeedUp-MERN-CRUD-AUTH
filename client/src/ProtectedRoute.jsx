import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { jwtDecode } from "jwt-decode";

const ProtectedRoute = () => {
    const isAuth = localStorage.getItem("token");

    if (!isAuth) return <Navigate to='/' />

    const decoded = jwtDecode(isAuth)

    return (
        decoded.role === "admin" ? <Outlet /> : <Navigate to='/' />
    )
}

export default ProtectedRoute