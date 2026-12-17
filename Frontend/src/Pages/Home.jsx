import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import Header from '../Components/Header'
import Footer from '../Components/footer'
import LoginPopUp from '../Components/LoginPopUp'
import Register from '../Components/Register'
import Cart from '../Components/Cart'
import Order from '../Components/Order'
import Payment from '../Components/Payment'

const Home = () => {

  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)

  const [cartItems, setCartItems] = useState([])
  const [showCart, setShowCart] = useState(false)

  const [showOrder, setShowOrder] = useState(false)
  const [showPayment, setShowPayment] = useState(false)

  return (
    <div>

      {/* Login */}
      {showLogin && (
        <LoginPopUp
          setShowLogin={setShowLogin}
          setShowRegister={setShowRegister}
        />
      )}

      {/* Register */}
      {showRegister && (
        <Register
          setShowLogin={setShowLogin}
          setShowRegister={setShowRegister}
        />
      )}

      {/* Navbar */}
      <Navbar
        setShowLogin={setShowLogin}
        setShowCart={setShowCart}
      />

      {/* Cart */}
      {showCart && (
        <Cart
          cartItems={cartItems}
          setCartItems={setCartItems}
          setShowCart={setShowCart}
          setShowOrder={setShowOrder}
        />
      )}

      {/* Order */}
      {showOrder && (
        <Order
          cartItems={cartItems}
          setShowOrder={setShowOrder}
          setShowPayment={setShowPayment}
        />
      )}

      {/* Payment */}
      {showPayment && (
        <Payment
          cartItems={cartItems}
          setShowPayment={setShowPayment}
          setCartItems={setCartItems}
        />
      )}

      {/* Header + Food */}
      <Header
        setCartItems={setCartItems}
      />

      {/* Footer */}
      <Footer />

    </div>
  )
}

export default Home