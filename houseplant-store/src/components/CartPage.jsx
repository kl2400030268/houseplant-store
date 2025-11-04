import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, deleteItem } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Shopping Cart</h2>
      {cart.length === 0 ? <p>No items yet.</p> : (
        <>
          {cart.map(item => (
            <div key={item.id}>
              <img src={item.img} alt={item.name} width="50" />
              <strong>{item.name}</strong> - ${item.price} × {item.quantity}
              <div>
                <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                <button onClick={() => dispatch(deleteItem(item.id))}>Delete</button>
              </div>
            </div>
          ))}
          <h3>Total: ${total}</h3>
          <button onClick={() => alert('Coming Soon!')}>Checkout</button>
          <Link to="/products"><button>Continue Shopping</button></Link>
        </>
      )}
    </div>
  );
}
