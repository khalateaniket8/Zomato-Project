import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify';


const LoginPopUp = ({setShowLogin, setShowRegister}) => {

     const navigate = useNavigate() 
     
    const [currState, setCurrState] = useState("Login");
    const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  

  const submitHandler = async(e) => {
    e.preventDefault()

    try {

    const response = await axios.post("http://localhost:3000/api/auth/login", {
        email,
        password
    });
    
    if(response.status === 201) {
     setEmail('')
    setPassword('')
    toast.success("Login Successfully");
    navigate('/home');
}
} catch (error) {
  toast.error("Login failed");
}
};
    
 return (
   <div className='h-100 w-100 bg-white text-black border-2 border-white rounded-2xl text-center justify-between p-5 absolute z-50 top-20 left-1/2 -translate-x-1/2 shadow-2xl'>
        <form
        onSubmit={
        submitHandler
        }
        >
            <div className='flex flex-row text-center justify-between'>
                <h2 className='text-2xl font-bold'>{currState}</h2>
                <h3
                onClick={() => setShowLogin(false)}
                ><i className="text-2xl font-semibold ri-close-large-line"></i></h3>
            </div>

            <div className='flex flex-col mt-5 gap-4'>
                <input
                value={email}
                onChange={(e) => {
                    setEmail(e.target.value)
                }}
                className='border-2 p-1 rounded border-cyan-100 text-cyan-900' type='email' required placeholder='Your email'/>
                
                
                <input
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value)
                }}
                className='border-2 p-1 rounded border-cyan-100 text-cyan-900' type='password' required placeholder='Password'/>
                
                <button className=' py-1 font-bold bg-amber-700 rounded active:scale-95'>Login</button>

            </div>

            <div className='flex flex-row mt-4'>
                <input type='checkbox' required/>
                <p className='text-sm mt-2 text-red-500'>By Continuingly i agree to the terms of use & privacy policy</p>
            </div>

            <div className='mt-9 flex flex-row items-center justify-center'>
                <h2>Create a new account?</h2>
                <button
                type='button'
                onClick={() => {
                    setShowLogin(false)
                    setShowRegister(true)
                }}
                className='text-red-500'>Click here</button>
            </div>
        </form>
    </div>
  )
}

export default LoginPopUp
