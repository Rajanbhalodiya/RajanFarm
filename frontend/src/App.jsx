import React, { useEffect, useState } from 'react'
import { Routes,Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Mangoes from './pages/Mangoes';
import Login from './pages/Login';
import About from './pages/About';
import Contact from './pages/Contact';
import MyOrders from './pages/MyOrders';
import MyProfile from './pages/Myprofile';
import ProductDetails from './pages/ProductDetails';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ToastContainer, toast } from 'react-toastify';
import PreLoader from './components/PreLoader';


const App = () => {

  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className='mx-4 lg:mx-[10%]'> 
    {loading ? (
        <PreLoader />
      ) : (
        <> 
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/mangoes' element={<Mangoes />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/my-profile' element={<MyProfile />} />
        <Route path='/my-orders' element={<MyOrders />} />
        <Route path='/product/:mangoId' element={<ProductDetails />} />
      
      </Routes>
      <Footer />
      </>
      )}
    </div>
  )
}

export default App