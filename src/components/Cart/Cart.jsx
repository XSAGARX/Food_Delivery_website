import React from 'react'
import './Cart.css'
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteIcon from '@mui/icons-material/Delete';
import Navbar from '../Navbar/Navbar';

function Cart({ cartItems, increaseQty, decreaseQty, removeItem }) {
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };
  return (
    <>
      <div className="cart">
        <Navbar />
        <div className='cart-container'>
          <h2>Your Cart Items: </h2>
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is Empty!</p>
          ) : (
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p>Price : ₹{item.price}</p>
                    <div className="quantity-controls">
                      <RemoveIcon onClick={() => decreaseQty(item.id)} />
                      <span>{item.quantity}</span>
                      <AddIcon onClick={() => increaseQty(item.id)} />
                      <DeleteIcon onClick={() => removeItem(item.id)} className="delete-icon" />
                    </div>
                    <p>Subtotal:  ₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
              <hr />
              <div className="cart-total">
                <h3>Total: ₹{getTotalPrice()}</h3>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Cart

