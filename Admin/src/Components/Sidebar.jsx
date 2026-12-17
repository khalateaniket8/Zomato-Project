import React from 'react'
import { Link } from 'react-router-dom'
import 'remixicon/fonts/remixicon.css'

const Sidebar = () => {
  return (
    <div className=' w-[21%] top-0 h-[100vh] border border-black border-l'>

      <Link to='/add' className='flex flex-row mt-9 ml-8 gap-3 border active:bg-cyan-100 active:border-2 cursor-pointer  '>
        <h2><i className="text-3xl ri-add-circle-line"></i></h2>
        <h1 className='flex flex-row gap-2 mt-1'> Add <span> Items </span></h1>
       </Link>

      <Link to='/list' className='flex flex-row mt-9 ml-8 gap-3 border active:bg-cyan-100 active:border-2 cursor-pointer '>
        <h2><i className="text-3xl ri-task-line"></i></h2>
        <h1  className='flex flex-row gap-2 mt-1'>List <span>Items</span></h1>
      </Link>

      <Link to='/order' className='flex flex-row mt-9 ml-8 gap-3 border active:bg-cyan-100 active:border-2 cursor-pointer '>
      <h2><i className="text-3xl ri-task-line"></i></h2>
      <h1  className='flex flex-row gap-2 mt-1'>Orders</h1>
      </Link>

    </div>
  )
}

export default Sidebar
