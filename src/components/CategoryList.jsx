import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Nightwear', slug: 'nightwear' },
  { name: 'Formal Clothing', slug: 'formal' },
  { name: 'Sportswear', slug: 'sportswear' },
];

const CategoryList = () => {
  return (
    <nav style={{ backgroundColor: '#F5F5F5', padding: '10px' }}>
      <ul style={{ listStyle: 'none', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link to={`/category/${cat.slug}`}>{cat.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default CategoryList;