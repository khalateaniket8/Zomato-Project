import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const List = () => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try{
    const response = await axios.get("http://localhost:3000/api/auth/list")
    setList(response.data.data)

    toast.success("Food Upload succesfully")
    } catch(error) {
      toast.error(error.response?.data?.message || "Failed to fetch food")
    }
    
  }

  const removeFood = async (id) => {
      try{
        await axios.post("http://localhost:3000/api/auth/remove/", {id});
        toast.success("food deleted succesfully");
        fetchList();
      } catch(error) {
         toast.error(error.response?.data?.message || "Failed to fetch food")
      }
  };

  useEffect(() => {
    fetchList()
  },[])
  return (
  
      <div className=' p-6'>
        <h2 className='flex items-center text-center justify-center text-2xl font-bold text-cyan-700 mb-6'>Added Food Items</h2>

        <div className='flex justify-between ml-5 font-bold'>
          <h2>Image</h2>
          <h2>Name</h2>
          <h2> Category</h2>
          <h2>Price</h2>
          <h2>Remove</h2>
        </div>
        <hr className='mt-3'/>

        <div>
       {list.map((item) => (
        <div 
        className='flex flex-row justify-between mt-6'
        key={item._id}
        >
          <div className='h-10 w-10 overflow-hidden ml-6'>
          <img
          src={`http://localhost:3000/uploads/${item.image}`} alt={item.name} />
          </div>

          <h2>{item.name}</h2>

          <h2>{item.category}</h2>

          <h2 className='ml-3'>{item.price}</h2>

          <h1
          onClick={() => 
            removeFood(item._id)
          }
          >
            <i className="ml-5 ri-delete-bin-fill"></i>
          </h1>
         <hr/>
        </div>

       ))}
       <hr/>
      </div>
  </div>
  )
}

export default List
