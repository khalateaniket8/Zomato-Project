import React from 'react'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <div className='h-screen flex flex-col overflow-hidden'>
  <Navbar />

  <div className='flex h-[calc(100vh-98px)] overflow-hidden'>
    <Sidebar />

    <div className='flex-1 min-h-0 overflow-y-auto'>
      <Routes>
        <Route path='/add' element={<Add />} />
        <Route path='/list' element={<List />} />
        <Route path='/order' element={<Orders />} />
      </Routes>
    </div>
  </div>
</div>
       </div>
    
  )
}

export default App
