import React, { useContext } from 'react'
import Login from './pages/Login'
import { ToastContainer } from 'react-toastify';
import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Navigate, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Admin/Dashboard';
import AllOrders from './pages/Admin/AllOrders';
import AddMango from './pages/Admin/AddMango';
import MangoesList from './pages/Admin/MangoesList';

const App = () => {

  const {aToken} = useContext(AdminContext)

  return aToken ? (
    <div  className='bg-[#F8F9FD]'>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <Routes>
          {/* Admin Routes */}
          <Route path='/' element={<Navigate to="/admin-dashboard" />} />
          <Route path='/admin-dashboard' element={<Dashboard />} />
          <Route path='/all-orders' element={<AllOrders />} />
          <Route path='/add-mango' element={<AddMango />} />
          <Route path='/mangoes-list' element={<MangoesList />} />
          <Route path='*' element={<Navigate to="/admin-dashboard" />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  )
}

export default App