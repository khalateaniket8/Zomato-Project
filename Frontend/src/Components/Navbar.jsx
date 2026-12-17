import axios from 'axios'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import 'remixicon/fonts/remixicon.css'

const Navbar = ({ setShowLogin, setShowCart }) => {

  const navigate = useNavigate()

  const logOutHandler = async() => {
    try{
     await axios.get("http://localhost:3000/api/auth/logOut", {
      withCredentials: true
     });

     localStorage.removeItem("token")
     toast.success("logOut Successfully");
     navigate("/login")

    } catch(error) {
     toast.error("logOut error");
    }
  }

  return (
    <div className='w-full bg-white text-black p-5'>

      <div className='flex flex-row justify-between items-center'>

        {/* Logo */}
        <div>
          <h1 className='text-4xl font-bold text-red-700'>
            Zomato.
          </h1>
        </div>

        {/* Navigation */}
        <div className='flex items-center font-semibold gap-9'>

          <div className='flex gap-5'>

            <Link to='/home'>
              Home
            </Link>

            <Link to='/menu'>
              Menu
            </Link>

            <Link to='/mobile'>
              Mobile-App
            </Link>

            <Link to='/contact'>
              Contact-Us
            </Link>

          </div>

          {/* Right Side */}
          <div className='flex items-center gap-5'>

            {/* Search */}
            <button
              type='button'
              className='cursor-pointer'
            >
              <i className='text-2xl ri-search-line'></i>
            </button>

            {/* Cart */}
            <button
              type='button'
              onClick={() => setShowCart(true)}
              className='cursor-pointer'
            >
              <i className='text-2xl ri-shopping-basket-2-fill'></i>
            </button>

            {/* Sign In */}
            <button
              type='button'
              onClick={() => setShowLogin(true)}
              className='border-2 border-red-500 px-5 py-2 rounded-full text-red-500 cursor-pointer hover:bg-red-500 hover:text-white'
            >
              Sign In
            </button>

            {/* LogOut */}
            <button
            onClick={logOutHandler}
            >
            <i className=" text-2xl ri-logout-box-r-line"></i>
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Navbar