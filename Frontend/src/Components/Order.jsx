import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'

const Order = ({
  cartItems,
  setShowOrder,
  setShowPayment
}) => {

  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const deliveryFee = cartItems.length > 0 ? 40 : 0

  const total = subtotal + deliveryFee

  const continueToPayment = (e) => {
    e.preventDefault()

    setShowOrder(false)
    setShowPayment(true)
  }

  return (
    <div className='fixed inset-0 bg-black/40 z-[110] flex items-center justify-center p-5'>

      <div className='bg-white w-full max-w-lg rounded-2xl shadow-2xl'>

        {/* Header */}
        <div className='flex justify-between items-center p-5 border-b'>

          <div>
            <h2 className='text-2xl font-bold'>
              Delivery Details
            </h2>

            <p className='text-gray-500 text-sm mt-1'>
              Enter your delivery information
            </p>
          </div>

          <button
            type='button'
            onClick={() => setShowOrder(false)}
            className='text-2xl hover:text-red-600'
          >
            <i className='ri-close-line'></i>
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={continueToPayment}
          className='p-5'
        >

          {/* Address */}
          <div className='flex flex-col gap-4'>

            <div>
              <label className='font-semibold'>
                Delivery Address
              </label>

              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder='Enter your complete address'
                className='w-full border rounded-xl p-3 mt-2 outline-none focus:border-red-500'
                rows='3'
              />
            </div>

            {/* Phone */}
            <div>
              <label className='font-semibold'>
                Mobile Number
              </label>

              <input
                required
                type='tel'
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder='Enter mobile number'
                className='w-full border rounded-xl p-3 mt-2 outline-none focus:border-red-500'
              />
            </div>

          </div>

          {/* Order Summary */}
          <div className='bg-gray-50 rounded-xl p-4 mt-5'>

            <div className='flex justify-between'>
              <span>Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className='flex justify-between mt-2'>
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className='flex justify-between mt-2'>
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>

            <div className='flex justify-between font-bold text-lg border-t mt-3 pt-3'>
              <span>Total</span>
              <span>₹{total}</span>
            </div>

          </div>

          {/* Continue Button */}
          <button
            type='submit'
            className='w-full bg-red-600 text-white py-3 rounded-xl font-bold mt-5 hover:bg-red-700 active:scale-95'
          >
            Continue to Payment
          </button>

        </form>

      </div>

    </div>
  )
}

export default Order