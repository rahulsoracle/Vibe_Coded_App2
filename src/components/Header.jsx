import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount }) => {
  return (
    <header style={{ backgroundColor: '#FFE600', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Link to="/">
        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>E-Shop</div>
      </Link>
      <input type="search" placeholder="Search products..." style={{ width: '50%', padding: '8px' }} />
      <Link to="/cart">
        <div>Cart ({cartCount})</div>
      </Link>
    </header>
  );
};

export default Header;