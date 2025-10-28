import React from 'react'
import { useSelector } from 'react-redux' 
import { useDispatch } from 'react-redux'
import {remove} from '../store/cartSlice.jsx';
const Cart = () => {
  const dispatch=useDispatch();
  const products=useSelector((state)=>state.cart)
const removeProduct=(id)=>{
dispatch(remove(id))
}
  return (

    <div>Cart
      <h2>Cart Items</h2>
      <div>
      {products.map((product) => (
  <div key={product.id}>
    <h2>{product.title}</h2>
    <img src={product.image} alt={product.title} style={{ width: "100px" }} />
    <h3>${product.price}</h3>
    <button onClick={()=>{removeProduct(product.id)}}>Remove</button>
  </div>
))}

      </div>
   </div>
  )
}

export default Cart