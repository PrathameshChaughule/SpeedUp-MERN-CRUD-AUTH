import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = ({ loading, user, allowedRoles }) => {
    if (loading) {
        return <h1>loading....</h1>
    }

    if (!user) {
        return <Navigate to="/" />
    }

    return (allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/unauth" />)

}

export default ProtectedRoute