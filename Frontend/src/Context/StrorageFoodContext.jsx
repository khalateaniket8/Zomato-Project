import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'

export const FoodContext = createContext()
const StrorageFoodContext = ({children}) => {

    const [FoodList, setFoodList] = useState([]);
    const [defaultFoodList, setDefaultFoodList] = useState([]);

    const fetchFoodList = async () => {
       const response = axios.get("http://localhost:3000/api/auth/list");
      setFoodList(response.data.data)
    }

    useEffect(() => {
     fetchFoodList()
    }, [])
  return (
    <div>
      <FoodContext.Provider value={{FoodList}}>
        {children}
      </FoodContext.Provider>
    </div>
  )
}

export default StrorageFoodContext
