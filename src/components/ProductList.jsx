import React from 'react';
import { Link, useParams } from 'react-router-dom';
import products from '../data/products';

const ProductList = () => {
  const { category } = useParams();
  const filteredProducts = products.filter((p) => p.category === category);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', padding: '20px' }}>
      {filteredProducts.map((product) => (
        <div key={product.id} style={{ border: '1px solid #DDD', padding: '10px', textAlign: 'center' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
          <h3>{product.name}</h3>
          <p>${product.price.toFixed(2)}</p>
          <Link to={`/product/${product.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default ProductList;