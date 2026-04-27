import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <div>Product not found</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <img src={product.image} alt={product.name} style={{ width: '300px', float: 'left', marginRight: '20px' }} />
      <h1>{product.name}</h1>
      <p>${product.price.toFixed(2)}</p>
      <p>{product.description}</p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
      <h2>Reviews</h2>
      {product.reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <ul>
          {product.reviews.map((review, index) => (
            <li key={index}>{review}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductDetail;