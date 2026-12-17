
import React, { useRef, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';

const Add = () => {
 
  const [image, setImage] = useState('');
  const fileInputImage = useRef(null)
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');

  const submitHandler = async(e) => {
        e.preventDefault()

        const formData = new FormData()

        formData.append('image', image)
        formData.append('name',name)
        formData.append('description',description)
        formData.append('category',category)
        formData.append('price',price)

        try{
         const response = await axios.post("http://localhost:3000/api/auth/add", formData)

        setImage('')
        fileInputImage.current.value = ''
        setName('')
        setDescription('')
        setPrice('')
        setCategory('')

        toast.success("Food Added Successfully");
        
  } catch(error){
    toast.error(error.response?.data?.message || "food add failed")
  }
}



  return (
    <div className='min-h-screen bg-gray-50 p-9 flex items-start justify-center'>
      <form
      onSubmit={(e) => {
              submitHandler(e)
          }}
      className='mx-auto w-full max-w-lg bg-white p-8 my-4 rounded-2xl shadow-xl border border-gray-100'>

        <div className='mb-6'>
          <h1
           className='text-xl font-bold text-gray-800 mb-3'>Upload Image</h1>
          <input
          ref={fileInputImage}
          onChange={(e) => {
           setImage(e.target.files[0])
          }}
          className='border border-gray-300 rounded-lg w-full p-3 text-sm bg-gray-50 cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-orange-500 file:text-white file:font-semibold hover:file:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400' type='file' placeholder='Upload' required />
        </div>

        <div className='mb-6'>
          <h1 className='text-sm font-semibold text-gray-700 mb-2'>Product Name</h1>
          <input
          value={name}
          onChange={(e) => {
             setName(e.target.value)
          }}
          className='w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 placeholder:text-gray-400' type='text' placeholder='Type here' required />
        </div>

        <div className='mb-6'>
          <h1 className='text-sm font-semibold text-gray-700 mb-2'>Product description</h1>
          <textarea
          value={description}
          onChange={(e) => {
           setDescription(e.target.value)
          }}
          className='w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 placeholder:text-gray-400 resize-y' name='description' rows='6' placeholder='Write Content here' />
        </div>

        <div className='mb-6'>
          <h1 className='text-sm font-semibold text-gray-700 mb-2'>Product Category</h1>
          <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value)
          }}
          className='w-full border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white text-gray-700 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100'>
            <option>Pizza</option>
            <option>Burger</option>
            <option>Cake</option>
            <option>Sandwich</option>
            <option>Biryani</option>
            <option>PaniPuri</option>
            <option>Samosa</option>
            <option>Idli</option>
          </select>
        </div>

        <div className='mb-8'>
          <h1 className='text-sm font-semibold text-gray-700 mb-2'>Product price</h1>
          <input
          value={price}
          onChange={(e) => {
            setPrice(e.target.value)
          }}
          
          className='w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 placeholder:text-gray-400' type='number' required placeholder='$20' />
        </div>

        <div>
          <button
          className='w-full bg-orange-500 text-white font-semibold py-3 rounded-lg shadow-md transition duration-200 hover:bg-orange-600 hover:shadow-lg active:scale-[0.98]'>ADD</button>
        </div>

      </form>
    </div>
  )
}

export default Add

