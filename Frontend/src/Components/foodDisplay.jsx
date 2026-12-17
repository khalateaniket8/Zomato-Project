
import React, { useContext, useState } from 'react'
import { FoodContext } from '../Context/StrorageFoodContext'

const FoodDisplay = ({ category, setCartItems }) => {

  const { FoodList } = useContext(FoodContext)

  const [quantity, setQuantity] = useState({})

  const increaseQuantity = (id) => {
    setQuantity({
      ...quantity,
      [id]: (quantity[id] || 0) + 1
    })

    const selectedFood = FoodList.find((item) => (item.id || item._id) === id)

    setCartItems((cartItems) => {
      const existingItem = cartItems.find((item) => (item.id || item._id) === id)

      if (existingItem) {
        return cartItems.map((item) =>
          (item.id || item._id) === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...cartItems, { ...selectedFood, id, quantity: 1 }]
    })
  }

  const decreaseQuantity = (id) => {
    if ((quantity[id] || 0) > 0) {
      setQuantity({
        ...quantity,
        [id]: quantity[id] - 1
      })

      setCartItems((cartItems) =>
        cartItems
          .map((item) =>
            (item.id || item._id) === id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      )
    }
  }

  const filteredFood = FoodList.filter(
    (item) => category === 'All' || category === item.category
  )

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5'>

      {filteredFood.map((item) => {
        const id = item.id || item._id
        const itemQuantity = quantity[id] || 0
        const totalPrice = item.price * itemQuantity

        return (
          <div key={id} className='bg-white rounded-xl shadow-md overflow-hidden'>

            <img
              src={
                item.image?.startsWith('http')
                  ? item.image
                  : `http://localhost:3000/uploads/${item.image}`
              }
              alt={item.name}
              className='w-full h-48 object-cover'
            />

            <div className='p-4'>
              <h2 className='text-xl font-semibold'>{item.name}</h2>

              <p className='text-gray-600 mt-2'>
                {item.description}
              </p>

              <p className='text-lg font-bold mt-3'>
                ₹{item.price}
              </p>

              <div className='flex items-center gap-3 mt-4'>
                <button
                  onClick={() => decreaseQuantity(id)}
                  className='bg-red-500 text-white px-3 py-1 rounded'
                >
                  -
                </button>

                <span>{itemQuantity}</span>

                <button
                  onClick={() => increaseQuantity(id)}
                  className='bg-green-500 text-white px-3 py-1 rounded'
                >
                  +
                </button>
              </div>

              {itemQuantity > 0 && (
                <p className='font-semibold mt-3'>
                  Total: ₹{totalPrice}
                </p>
              )}
            </div>

          </div>
        )
      })}

    </div>
  )
}

export default FoodDisplay