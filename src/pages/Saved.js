import React, { useState } from 'react';

const Saved = () => {
  const [wishlist, setWishlist] = useState([
    { 
      id: 1, 
      name: 'Adidas Ultraboost', 
      price: 'Rp. 2.390.000', 
      img: '/images/adidas-ultraboost.jpg',
      link: 'https://www.zalora.co.id/p/adidas-ultraboost-light-shoes-purple-4403987',
      store: 'Zalora'
    },
    { 
      id: 2, 
      name: 'Puma RS-X', 
      price: 'Rp. 1.750.500', 
      img: '/images/puma-rs-xx.jpg',
      link: 'https://blibli.onelink.me/GNtk/da1365tp',
      store: 'Blibli'
    },
    { 
      id: 3, 
      name: 'Nike Air Max 1', 
      price: 'Rp 1.900.000', 
      img: '/images/nike-air-max.jpg',
      link: 'https://www.nike.com/id/t/air-max-1-older-shoes-8Gj22m/DZ3307-115',
      store: 'Nike Store'
    },
  ]);

  const [youMayLike, setYouMayLike] = useState([
    { 
      id: 4, 
      name: 'New Balance 990', 
      price: 'Rp. 2.750.000', 
      img: '/images/new-balance-990.jpg',
      link: 'https://www.newbalance.co.id/new-balance-made-in-usa-990-v4-unisex-sneakers-shoes-beige-21.html?color=281',
      store: 'New Balance'
    },
    { 
      id: 5, 
      name: 'Air Jordan 1 Low', 
      price: 'Rp. 2.199.000', 
      img: '/images/air-jordann.jpg',
      link: 'https://www.brooksrunning.com/ghost',
      store: 'Brooks'
    },
    { 
      id: 6, 
      name: 'Hoka Clifton', 
      price: 'Rp. 2.600.000', 
      img: '/images/hoka-clifton.jpg',
      link: 'https://www.hoka.com/clifton',
      store: 'Hoka'
    },
    { 
      id: 7, 
      name: 'Asics Magic 4', 
      price: 'Rp. 2.500.000', 
      img: '/images/asics-magicc-4.jpg',
      link: 'https://tokopedia.link/KWyVxwHqHOb',
      store: 'Tokopedia'
    },
    { 
      id: 8, 
      name: 'Under Armour Ignite Pro', 
      price: 'Rp. 599.000', 
      img: '/images/flipflop7.jpg',
      link: 'https://www.underarmour.co.id/en-id/p/women-footwear/womens_ua_ignite_pro_slides/3026027.html?dwvar_3026027_color=001&start=0&breadCrumbLast=Slides%2C%20Sandals%20%26%20Flip%20Flops',
      store: 'Under Armour'
    },
  ]);

  const handleRemoveFromWishlist = (id) => {
    setWishlist(wishlist.filter(shoe => shoe.id !== id));
  };

  const handleAddToWishlist = (shoe) => {
    if (!wishlist.some(item => item.id === shoe.id)) {
      setWishlist([...wishlist, shoe]);
      setYouMayLike(youMayLike.filter(item => item.id !== shoe.id));
    }
  };

  const renderShoeCard = (shoe, isWishlist = true) => (
    <div 
      key={shoe.id} 
      style={{
        width: '250px',
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        boxShadow: '0 6px 12px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        backgroundColor: '#fff',
        padding: '15px',
        transition: 'transform 0.3s ease',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.15)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.1)';
      }}
    >
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        backgroundColor: isWishlist ? '#28a745' : '#17a2b8',
        color: '#fff',
        padding: '5px 10px',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        {isWishlist ? 'Wishlist' : 'Recommended'}
      </div>
      <img 
        src={shoe.img} 
        alt={shoe.name} 
        style={{
          width: '100%',
          height: '250px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '15px',
          transition: 'transform 0.3s ease'
        }} 
      />
      <h3 style={{
        fontSize: '18px',
        fontWeight: 'bold',
        marginBottom: '8px',
        color: '#333'
      }}>
        {shoe.name}
      </h3>
      <p style={{
        fontWeight: 'bold',
        color: '#28a745',
        marginBottom: '10px',
        fontSize: '16px'
      }}>
        {shoe.price}
      </p>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: '10px'
      }}>
        <a 
          href={shoe.link} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            flex: 1,
            padding: '8px',
            backgroundColor: '#17a2b8',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#138496'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#17a2b8'}
        >
          🛒 {shoe.store}
        </a>
        {isWishlist ? (
          <button 
            onClick={() => handleRemoveFromWishlist(shoe.id)}
            style={{
              flex: 1,
              padding: '8px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
          >
            🗑️ Remove
          </button>
        ) : (
          <button 
            onClick={() => handleAddToWishlist(shoe)}
            style={{
              flex: 1,
              padding: '8px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#218838'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#28a745'}
          >
            ➕ Add to Wishlist
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div style={{
      padding: '30px',
      fontfamily: '',
      backgroundColor: '#E3FCEC',
      minHeight: '100vh'
    }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '30px',
        textAlign: 'center',
        color: '#333',
        borderBottom: '3px solid #17a2b8',
        paddingBottom: '10px'
      }}>
        🛍️ My Sneaker Wishlist
      </h1>
      
      {wishlist.length === 0 ? (
        <div style={{
          textAlign: 'center',
          backgroundColor: 'white',
          padding: '50px',
          borderRadius: '12px',
          boxShadow: '0 6px 12px rgba(0, 0, 0, 0.1)'
        }}>
          <p style={{
            color: '#dc3545',
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '10px'
          }}>
            Your wishlist is empty!
          </p>
          <p style={{
            color: '#6c757d',
            marginTop: '10px',
            fontSize: '16px'
          }}>
            You can explore the recommended shoes below.
          </p>
        </div>
      ) : (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '25px',
          justifyContent: 'center',
          marginBottom: '40px'
        }}>
          {wishlist.map(shoe => renderShoeCard(shoe))}
        </div>
      )}

      <h2 style={{
        
        fontSize: '28px',
        fontWeight: 'bold',
        marginBottom: '30px',
        textAlign: 'center',
        color: '#333',
        borderBottom: '3px solid #17a2b8',
        paddingBottom: '10px'
      }}>
        🌟 You May Also Like
      </h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '25px',
        justifyContent: 'center'
      }}>
        {youMayLike.map(shoe => renderShoeCard(shoe, false))}
      </div>
    </div>
  );
};

export default Saved;
