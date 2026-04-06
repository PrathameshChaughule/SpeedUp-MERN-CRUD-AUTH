import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './signup'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'
import Dashboard from './Dashboard'
import Form from './form'
import Unauthorized from './Unauthorized'
import { useState } from 'react'

function App() {
  const [user, setUser] = useState({})
  const [loading, setLoading] = useState(false)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />

        <Route path='/admin' element={<ProtectedRoute user={user} loading={loading} allowedRoles={["admin"]} />}>
          <Route index element={<Dashboard />} />
          <Route path='editForm/:id' element={<Form />} />
        </Route>

        <Route path='/unauth' element={<Unauthorized />} />
      </Routes>
    </BrowserRouter>
  )
}



export default App
