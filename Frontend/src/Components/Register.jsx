import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = ({setShowLogin, setShowRegister}) => {
 
  const navigate = useNavigate()

  const [currState, setCurrState] = useState("Sign Up");
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = async(e) => {
     e.preventDefault()

    
     try{

      const response = await axios.post("http://localhost:3000/api/auth/register", {
        name: name,
        email:email,
        password: password
      });

      if(response.status === 201) {
        setName('')
        setEmail('')
        setPassword('')
        toast.success("registered successfully");
        navigate('/login')
      }
     } catch(error) {
      toast.error("register unsuccessfully");
     }
  }

    return (
      <div className='h-100 w-100 bg-white text-black border-2 border-white rounded-2xl text-center justify-between p-5 absolute z-50 top-20 left-1/2 -translate-x-1/2 shadow-2xl'>
          <form onSubmit={submitHandler}>
            
              <div className='flex flex-row text-center justify-between'>
                  <h2 className='text-2xl font-bold'>{currState}</h2>
                  <h3
                  onClick={() => setShowRegister(false)}
                  ><i className="text-2xl font-semibold ri-close-large-line"></i></h3>
              </div>
  
              <div className='flex flex-col mt-5 gap-4'>

                <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                }}
                className='border-2 p-1 rounded border-cyan-100 text-cyan-900' type='text' required placeholder='Your name'/>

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

                  <button
                  
                  className=' py-1 font-bold bg-amber-700 rounded active:scale-95'>Create Account</button>
  
              </div>
  
              <div className='flex flex-row mt-4'>
                  <input type='checkbox' required/>
                  <p className='text-sm mt-2 text-red-500'>By Continuingly i agree to the terms of use & privacy policy</p>
              </div>
  
              <div className='mt-9 flex flex-row items-center justify-center'>
                  <h2>ALready have an account?</h2>
                  <button 
                  onClick={() => {
                    setShowLogin(true)
                    setShowRegister(false)
                  }}
                  className='text-red-500'>Login here</button>
              </div>
          </form>
      </div>
    )
  }
  

export default Register
