import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CasualShoes = () => {
  const [search, setSearch] = useState('');
  const [savedShoes, setSavedShoes] = useState(() => {
    // Load saved shoes from localStorage on initial load
    const saved = localStorage.getItem('savedShoes');
    return saved ? JSON.parse(saved) : [];
  });

  // Daftar sepatu casual
  const products = [
    { id: 1, img: 'images/sneakers.jpg', title: 'Adidas Originals SL 72 OG', name: 'Sneakers', price: '149.00' },
    { id: 2, img: 'images/slipon.jpg', title: 'Slip-On', name: 'Vans Slip-On', price: '139.00' },
    { id: 3, img: 'images/boat.jpg', title: 'Boat Shoes', name: 'Timberland Classic', price: '159.00' },
    { id: 4, img: 'images/sneakers1.jpg', title: 'Sneakers', name: 'Nike Air Force 1', price: '120.00' },
    { id: 5, img: 'images/slipon1.jpg', title: 'Slip-On', name: 'Converse Chuck Taylor', price: '95.00' },
    { id: 6, img: 'images/boat1.jpg', title: 'Boat Shoes', name: 'Sperry Top-Sider', price: '130.00' },
    { id: 8, img: 'images/moccasins.jpg', title: 'Moccasins', name: 'Minnetonka', price: '75.00' },
  ];

  // Filter produk berdasarkan pencarian
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  // Handle saving and removing products
  const handleSaveProduct = (product) => {
    const isSaved = savedShoes.some(item => item.id === product.id);

    let updatedSavedShoes;
    if (isSaved) {
      // Remove from saved
      updatedSavedShoes = savedShoes.filter(item => item.id !== product.id);
    } else {
      // Add to saved
      updatedSavedShoes = [...savedShoes, product];
    }

    setSavedShoes(updatedSavedShoes);
    localStorage.setItem('savedShoes', JSON.stringify(updatedSavedShoes));
  };

  return (
    <div
      style={{
        fontFamily: "'Poppins', sans-serif",
        backgroundColor: '#F8F4EE',
        padding: '30px',
        minHeight: '100vh',
      }}
    >
      {/* Tombol Back */}
      <div style={{ marginBottom: '30px' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <button
            style={{
              backgroundColor: '#826A5B',
              color: '#FFFFFF',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '50px',
              fontSize: '16px',
              cursor: 'pointer',
              boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2)',
              fontWeight: 'bold',
              transition: 'all 0.3s ease-in-out',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#4B3D33')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#826A5B')}
          >
            ← Back to Homepage
          </button>
        </Link>
      </div>

      <h2
        style={{
          fontSize: '36px',
          fontWeight: 'bold',
          marginBottom: '30px',
          color: '#4B3D33',
          textAlign: 'center',
        }}
      >
        Explore Our Casual Shoes Recommendation
      </h2>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <input
          type="text"
          placeholder="Search for your favorite shoes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: '15px 20px',
            width: '100%',
            maxWidth: '500px',
            border: '1px solid #D9C5AC',
            borderRadius: '50px',
            backgroundColor: '#FFFFFF',
            fontSize: '16px',
            color: '#4B3D33',
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease-in-out',
          }}
          onFocus={(e) => (e.target.style.borderColor = '#826A5B')}
          onBlur={(e) => (e.target.style.borderColor = '#D9C5AC')}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        {filteredProducts.map((product) => {
          const isSaved = savedShoes.some(item => item.id === product.id);
          return (
            <div
              key={product.id}
              style={{
                width: '260px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #D9C5AC',
                borderRadius: '15px',
                padding: '20px',
                boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.1)',
                textAlign: 'center',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              <img
                src={product.img}
                alt={product.title}
                style={{
                  width: '100%',
                  borderRadius: '10px',
                  marginBottom: '20px',
                }}
              />
              <h3 style={{ fontSize: '20px', color: '#4B3D33', marginBottom: '10px' }}>{product.title}</h3>
              <p style={{ fontSize: '14px', color: '#826A5B', marginBottom: '5px' }}>
                <strong>Name:</strong> {product.name}
              </p>
              <p style={{ fontSize: '18px', color: '#4B3D33', fontWeight: 'bold' }}>Price: ${product.price}</p>

              {/* Love Button */}
              <button
                onClick={() => handleSaveProduct(product)} // Toggle saved status on heart button click
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '24px',
                  color: isSaved ? '#FF4081' : '#D9C5AC',
                  transition: 'color 0.3s ease-in-out',
                }}
              >
                {isSaved ? '❤' : '🤍'}
              </button>
            </div>
          );
        })}
        {filteredProducts.length === 0 && (
          <p
            style={{
              color: '#B23A3A',
              fontStyle: 'italic',
              fontSize: '16px',
              textAlign: 'center',
              marginTop: '20px',
            }}
          >
            No shoes found for "<strong>{search}</strong>".
          </p>
        )}
      </div>
    </div>
  );
};

export default CasualShoes;