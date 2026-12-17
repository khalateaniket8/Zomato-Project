import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import MobileApp from './Pages/MobileApp'
import Menu from './Pages/Menu'
import Home from './Pages/home'
import ContactUs from './Pages/ContactUs'
import LoginPopUp from './Components/LoginPopUp'
import Register from './Components/Register'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/menu' element={<Menu/>} />
        <Route path='/mobile' element={<MobileApp/>} />
        <Route path='/contact' element={<ContactUs/>} />
        <Route path='/login' element={<LoginPopUp/>} />
        <Route path='/register' element={<Register/>} />
      </Routes>
    </div>
  )
}

export default App
