import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const products = [
  { id: 1, name: 'Snake Plant', price: 15, category: 'Air Purifying', img: 'https://placehold.co/100x100' },
  { id: 2, name: 'Aloe Vera', price: 10, category: 'Succulent', img: 'https://placehold.co/100x100' },
  { id: 3, name: 'Peace Lily', price: 18, category: 'Flowering', img: 'https://placehold.co/100x100' },
  { id: 4, name: 'ZZ Plant', price: 20, category: 'Air Purifying', img: 'https://placehold.co/100x100' },
  { id: 5, name: 'Jade Plant', price: 12, category: 'Succulent', img: 'https://placehold.co/100x100' },
  { id: 6, name: 'Spider Plant', price: 14, category: 'Air Purifying', img: 'https://placehold.co/100x100' },
];

export default function ProductListing() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Our Houseplants</h2>
      <div className="grid">
        {products.map(p => {
          const inCart = cart.find(i => i.id === p.id);
          return (
            <div key={p.id} className="card">
              <img src={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <p>${p.price}</p>
              <button disabled={inCart} onClick={() => dispatch(addToCart(p))}>
                {inCart ? 'Added' : 'Add to Cart'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
