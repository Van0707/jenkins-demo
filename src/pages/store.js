import React, { useState } from "react";

const ShoeStores = () => {
  const [brands, setBrands] = useState([
    {
      id: 1,
      name: "Nike",
      description: "Toko resmi Nike untuk koleksi sneakers dan apparel terbaru.",
      logo: "/images/nike.png",
      link: "https://www.nike.com/id",
    },
    {
      id: 2,
      name: "Adidas",
      description: "Temukan berbagai jenis sepatu sneakers dari Adidas.",
      logo: "/images/adidas.png",
      link: "https://www.adidas.co.id",
    },
    {
      id: 3,
      name: "Puma",
      description: "Sepatu sport dan casual terbaru dari Puma.",
      logo: "/images/puma.png",
      link: "https://www.puma.com",
    },
    {
      id: 4,
      name: "New Balance",
      description: "Temukan sepatu lari dan lifestyle dari New Balance.",
      logo: "/images/new-balance.png",
      link: "https://www.newbalance.co.id",
    },
  ]);

  const [marketplaces, setMarketplaces] = useState([
    {
      id: 5,
      name: "Tokopedia",
      description: "Marketplace lokal untuk berbagai sepatu berkualitas.",
      logo: "/images/tokopedia.png",
      link: "https://www.tokopedia.com",
    },
    {
      id: 6,
      name: "Zalora",
      description: "Pusat sepatu sneakers terkini dari berbagai merek terkenal.",
      logo: "/images/zalora.png",
      link: "https://www.zalora.co.id",
    },
    {
      id: 7,
      name: "Blibli",
      description: "Marketplace yang menyediakan sepatu casual hingga sport.",
      logo: "/images/blibli.png",
      link: "https://www.blibli.com",
    },
    {
      id: 8,
      name: "Shopee",
      description: "Marketplace untuk berbagai pilihan sepatu dengan harga terbaik.",
      logo: "/images/shopee.png",
      link: "https://www.shopee.co.id",
    },
  ]);

  const renderStoreCard = (store) => (
    <div
      key={store.id}
      style={{
        width: "300px",
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
        textAlign: "center",
        backgroundColor: "#fff",
        padding: "20px",
        transition: "transform 0.3s ease",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.15)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 6px 12px rgba(0, 0, 0, 0.1)";
      }}
    >
      <img
        src={store.logo}
        alt={store.name}
        style={{
          width: "100px",
          height: "100px",
          objectFit: "contain",
          marginBottom: "15px",
        }}
      />
      <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
        {store.name}
      </h3>
      <p style={{ color: "#555", marginBottom: "15px" }}>{store.description}</p>
      <a
        href={store.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: "10px 20px",
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#28a745",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "5px",
          fontWeight: "bold",
          transition: "background-color 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#218838")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#28a745")}
      >
        Kunjungi Toko
      </a>
    </div>
  );

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "",
        backgroundColor: "#E3FCEC",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "30px",
          textAlign: "center",
          color: "#333",
          borderBottom: "3px solid #17a2b8",
          paddingBottom: "10px",
        }}
      >
        🛒 Rekomendation of shoes Store
      </h1>

      {/* Kategori Brand */}
      <h2
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
          textAlign: "center",
          color: "#333",
        }}
      >
        👟 Bast of Brand Shoes
      </h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          justifyContent: "center",
        }}
      >
        {brands.map((store) => renderStoreCard(store))}
      </div>

      {/* Kategori Marketplace */}
      <h2
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginTop: "40px",
          marginBottom: "20px",
          textAlign: "center",
          color: "#333",
        }}
      >
        🏬 Bast Marketplace for Shoes
      </h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          justifyContent: "center",
        }}
      >
        {marketplaces.map((store) => renderStoreCard(store))}
      </div>
    </div>
  );
};

export default ShoeStores;
