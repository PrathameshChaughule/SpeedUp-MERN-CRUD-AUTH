import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './signup'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'
import Dashboard from './Dashboard'
import Form from './form'
import Unauthorized from './Unauthorized'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [user, setUser] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setLoading(false);
        setUser(null);
        return;
      }

      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setUser(res.data.data);

      } catch (err) {
        localStorage.removeItem('token');
        setUser(null);
        console.log(err)
      } finally {
        setLoading(false);
      }
    };

    checkUser();

  }, []);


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
