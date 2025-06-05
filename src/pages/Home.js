import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ fontFamily: '', backgroundColor: '#E3FCEC', padding: '20px' }}>
      {/* Header Section */}
      <header
        style={{
          backgroundColor: '#9EDF9C',
          padding: '40px',
          borderRadius: '15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '50px',
        }}
      >
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '15px', color: '#4B3D33' }}>
            Are you ready to <span style={{ color: '#826A5B' }}>lead the way</span>
          </h1>
          <p style={{ fontSize: '18px', marginBottom: '20px', color: '#4B3D33' }}>
            Experience the perfect blend of comfort and elegance.
          </p>
          <button
            style={{
              backgroundColor: '#4B3D33',
              color: '#fff',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '25px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#6B5A4E')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#4B3D33')}
          >
            Discover Now
          </button>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <img
            src="/images/shoebanner.jpg"
            alt="Shoe Banner"
            style={{ maxWidth: '80%', borderRadius: '10px', boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)' }}
          />
        </div>
      </header>

      {/* Categories Section */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ marginBottom: '30px', fontSize: '28px', fontWeight: 'bold', color: '#4B3D33' }}>Explore Categories</h2>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            flexWrap: 'wrap',
          }}
        >
          {[
            { title: 'Sport Shoes', img: '/images/sport.jpeg', link: '/sport-shoes' },
            { title: 'Formal Shoes', img: '/images/formal.jpg', link: '/formal-shoes' },
            { title: 'Casual Shoes', img: '/images/casual.jpg', link: '/casual-shoes' },
            { title: 'Flip Flops', img: '/images/flipflops.jpg', link: '/flip-flops' },
          ].map((category, index) => (
            <Link to={category.link} key={index} style={{ textDecoration: 'none', color: 'black' }}>
              <div
                style={{
                  textAlign: 'center',
                  border: '1px solid #D9C5AC',
                  padding: '20px',
                  borderRadius: '15px',
                  width: '180px',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0px 8px 16px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0px 6px 12px rgba(0, 0, 0, 0.1)';
                }}
              >
                <img src={category.img} alt={category.title} style={{ width: '100%', borderRadius: '10px' }} />
                <h3 style={{ marginTop: '15px', fontSize: '18px', color: '#4B3D33' }}>{category.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px', color: '#4B3D33' }}>Best Sellers</h2>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            flexWrap: 'wrap',
          }}
        >
          {[
            { name: 'Nike Air', price: '$180.00', discount: '$289.00', img: '/images/nike-air.jpg' },
            { name: 'Air Jordan', price: '$199.00', discount: '$289.00', img: '/images/air-jordan.jpg' },
            { name: 'Nike Netro', price: '$135.00', discount: '$230.00', img: '/images/nike-netro.jpg' },
            { name: 'Air Spain', price: '$149.00', discount: '$199.00', img: '/images/air-spain.jpg' },
          ].map((product, index) => (
            <div
              key={index}
              style={{
                textAlign: 'center',
                border: '1px solid #D9C5AC',
                padding: '20px',
                borderRadius: '15px',
                width: '220px',
                backgroundColor: '#FFFFFF',
                boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0px 8px 16px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0px 6px 12px rgba(0, 0, 0, 0.1)';
              }}
            >
              <img src={product.img} alt={product.name} style={{ width: '100%', borderRadius: '10px' }} />
              <h3 style={{ marginTop: '15px', fontSize: '20px', color: '#4B3D33' }}>{product.name}</h3>
              <p style={{ color: '#826A5B', fontWeight: 'bold', fontSize: '18px', margin: '5px 0' }}>{product.price}</p>
              <p style={{ textDecoration: 'line-through', color: '#9F8F80', fontSize: '14px' }}>{product.discount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;