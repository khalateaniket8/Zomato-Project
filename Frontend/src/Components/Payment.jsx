import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'

const Payment = ({
  cartItems,
  setShowPayment,
  setCartItems
}) => {

  const [paymentMethod, setPaymentMethod] = useState('UPI')

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const deliveryFee = cartItems.length > 0 ? 40 : 0

  const total = subtotal + deliveryFee

  const placeOrder = () => {

    if (cartItems.length === 0) {
      alert('Your cart is empty')
      return
    }

    alert(
      `Order placed successfully!\nPayment Method: ${paymentMethod}\nTotal: ₹${total}`
    )

    setCartItems([])
    setShowPayment(false)
  }

  return (
    <div className='fixed inset-0 bg-black/40 z-[120] flex items-center justify-center p-5'>

      <div className='bg-white w-full max-w-lg rounded-2xl shadow-2xl'>

        {/* Header */}
        <div className='flex justify-between items-center p-5 border-b'>

          <div>
            <h2 className='text-2xl font-bold'>
              Payment
            </h2>

            <p className='text-gray-500 text-sm mt-1'>
              Select your payment method
            </p>
          </div>

          <button
            type='button'
            onClick={() => setShowPayment(false)}
            className='text-2xl hover:text-red-600'
          >
            <i className='ri-close-line'></i>
          </button>

        </div>

        {/* Payment Section */}
        <div className='p-5'>

          <div className='flex flex-col gap-3'>

            {/* UPI */}
            <button
              type='button'
              onClick={() => setPaymentMethod('UPI')}
              className={`border rounded-xl p-4 flex items-center gap-4 text-left ${
                paymentMethod === 'UPI'
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200'
              }`}
            >

              <i className='ri-smartphone-line text-2xl text-red-600'></i>

              <div>
                <h3 className='font-semibold'>
                  UPI
                </h3>

                <p className='text-sm text-gray-500'>
                  Google Pay, PhonePe, Paytm
                </p>
              </div>

            </button>

            {/* Card */}
            <button
              type='button'
              onClick={() => setPaymentMethod('Card')}
              className={`border rounded-xl p-4 flex items-center gap-4 text-left ${
                paymentMethod === 'Card'
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200'
              }`}
            >

              <i className='ri-bank-card-line text-2xl text-red-600'></i>

              <div>
                <h3 className='font-semibold'>
                  Credit / Debit Card
                </h3>

                <p className='text-sm text-gray-500'>
                  Visa, Mastercard, RuPay
                </p>
              </div>

            </button>

            {/* Cash on Delivery */}
            <button
              type='button'
              onClick={() => setPaymentMethod('Cash on Delivery')}
              className={`border rounded-xl p-4 flex items-center gap-4 text-left ${
                paymentMethod === 'Cash on Delivery'
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200'
              }`}
            >

              <i className='ri-hand-coin-line text-2xl text-red-600'></i>

              <div>
                <h3 className='font-semibold'>
                  Cash on Delivery
                </h3>

                <p className='text-sm text-gray-500'>
                  Pay when your order arrives
                </p>
              </div>

            </button>

          </div>

          {/* Order Total */}
          <div className='bg-gray-50 rounded-xl p-4 mt-5'>

            <div className='flex justify-between'>
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className='flex justify-between mt-2'>
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>

            <div className='flex justify-between text-xl font-bold border-t mt-3 pt-3'>
              <span>Total Payable</span>
              <span>₹{total}</span>
            </div>

          </div>

          {/* Place Order */}
          <button
            type='button'
            onClick={placeOrder}
            className='w-full bg-red-600 text-white py-3 rounded-xl font-bold mt-5 hover:bg-red-700 active:scale-95'
          >
            Place Order · ₹{total}
          </button>

        </div>

      </div>

    </div>
  )
}

export default Payment