import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './signup'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'
import Dashboard from './Dashboard'
import Form from './form'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path='/admin' element={<ProtectedRoute />}>
          <Route index element={<Dashboard />} />
          <Route path='editForm/:id' element={<Form />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}



export default App
