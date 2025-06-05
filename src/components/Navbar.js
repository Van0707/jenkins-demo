import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation(); // Mengambil lokasi saat ini

  // Fungsi untuk menangani perubahan input pencarian
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Fungsi untuk menangani pencarian
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    alert(`Searching for: ${searchTerm}`);
    // Tambahkan logika pencarian lebih lanjut jika diperlukan
  };

  // Jangan render Navbar jika di halaman login
  if (location.pathname === '/login') {
    return null;
  }

  return (
    <nav
      style={{
        padding: '10px',
        backgroundColor: '#1F4529',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '20px' }}>
          <storng>SNEAKERS SOCIETY</storng>
        </Link>
      </div>
      

      <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search shoes..."
          value={searchTerm}
          onChange={handleSearchChange}
          style={{
            padding: '5px',
            fontSize: '16px',
            borderRadius: '4px',
            border: 'none',
            marginRight: '10px',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '6px 12px',
            backgroundColor: '#f0ad4e',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          Search
        </button>
      </form>
    </nav>
  );
};

export default Navbar;
