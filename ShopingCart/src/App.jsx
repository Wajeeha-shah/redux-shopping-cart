import { useState } from 'react'
import React from 'react'
import Navbar from './components/navbar.jsx'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Cart from './pages/Cart.jsx'
import { Provider } from 'react-redux'
import store from './store/store.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Provider store={store}>
    <Navbar/>
   <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
   </Routes></Provider>
    </>
  )
}

export default App
