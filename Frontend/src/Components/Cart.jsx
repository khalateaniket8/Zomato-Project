import React from 'react'
import 'remixicon/fonts/remixicon.css'

const Cart = ({
  cartItems,
  setCartItems,
  setShowCart,
  setShowOrder
}) => {

  const removeItem = (id) => {
    setCartItems(
      cartItems.filter((item) => item.id !== id)
    )
  }

  const increaseQuantity = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  const deliveryFee =
    cartItems.length > 0 ? 40 : 0

  const total = subtotal + deliveryFee

  return (
    <div className='fixed inset-0 bg-black/40 z-[100] flex justify-end'>

      <div className='bg-white w-full max-w-md h-full shadow-2xl flex flex-col'>

        {/* Header */}
        <div className='flex justify-between items-center p-5 border-b'>

          <div>
            <h2 className='text-2xl font-bold'>
              Your Cart
            </h2>

            <p className='text-sm text-gray-500'>
              {cartItems.length} item(s)
            </p>
          </div>

          <button
            type='button'
            onClick={() => setShowCart(false)}
            className='text-2xl hover:text-red-600'
          >
            <i className='ri-close-line'></i>
          </button>

        </div>

        {/* Cart Items */}
        <div className='flex-1 overflow-y-auto p-5'>

          {cartItems.length === 0 ? (

            <div className='h-full flex flex-col items-center justify-center text-center'>

              <i className='ri-shopping-basket-line text-7xl text-gray-300'></i>

              <h2 className='text-xl font-semibold mt-4'>
                Your cart is empty
              </h2>

              <p className='text-gray-500 mt-2'>
                Add some delicious food from the menu.
              </p>

            </div>

          ) : (

            <div className='flex flex-col gap-5'>

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className='border rounded-2xl p-3 shadow-sm'
                >

                  <div className='flex gap-3'>

                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-20 h-20 object-cover rounded-xl'
                    />

                    <div className='flex-1'>

                      <div className='flex justify-between gap-2'>

                        <h3 className='font-semibold'>
                          {item.name}
                        </h3>

                        <button
                          type='button'
                          onClick={() => removeItem(item.id)}
                          className='text-red-500 hover:text-red-700'
                        >
                          <i className='ri-delete-bin-6-line'></i>
                        </button>

                      </div>

                      <p className='text-gray-500 text-sm'>
                        ₹{item.price} each
                      </p>

                      <div className='flex justify-between items-center mt-3'>

                        {/* Quantity */}
                        <div className='flex items-center border rounded-full'>

                          <button
                            type='button'
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                            className='px-3 py-1 text-lg hover:bg-gray-100 rounded-l-full'
                          >
                            -
                          </button>

                          <span className='px-3 font-semibold'>
                            {item.quantity}
                          </span>

                          <button
                            type='button'
                            onClick={() =>
                              increaseQuantity(item.id)
                            }
                            className='px-3 py-1 text-lg hover:bg-gray-100 rounded-r-full'
                          >
                            +
                          </button>

                        </div>

                        {/* Item Total */}
                        <p className='font-bold'>
                          ₹{item.price * item.quantity}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Bottom Summary */}
        {cartItems.length > 0 && (

          <div className='border-t p-5'>

            <div className='flex justify-between mb-2'>
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className='flex justify-between mb-3'>
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>

            <div className='flex justify-between text-xl font-bold border-t pt-3'>
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button
              type='button'
              onClick={() => {
                setShowCart(false)
                setShowOrder(true)
              }}
              className='w-full mt-5 bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 active:scale-95'
            >
              Proceed to Order
            </button>

          </div>

        )}

      </div>

    </div>
  )
}

export default Cart