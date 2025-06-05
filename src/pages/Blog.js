import React from "react";

const Blog = () => {
  const fashionTrends = [
    {
      title: "Retro Style",
      description:
        "Gaya retro klasik kembali ke panggung fashion dengan sneakers ikonik seperti Adidas Superstar dan Nike Cortez.",
      image: "/images/retro-style.jpg",
    },
    {
      title: "Streetwear Vibes",
      description:
        "Sneakers high-top seperti Converse dan Air Jordans menjadi favorit untuk memaksimalkan tampilan streetwear.",
      image: "/images/street.jpg",
    },
    {
      title: "Minimalist Sneakers",
      description:
        "Sneakers dengan desain sederhana dan warna monokrom memberikan kesan elegan namun tetap santai.",
      image: "/images/minimalist.jpg",
    },
    {
      title: "Bold & Chunky",
      description:
        "Sneakers tebal yang dikenal sebagai 'dad shoes' menghadirkan nuansa bold dan statement untuk gaya kasual.",
      image: "/images/bold-chunky.jpg",
    },
    {
      title: "Sustainable Footwear",
      description:
        "Sneakers ramah lingkungan dengan bahan daur ulang menjadi pilihan bagi pencinta fashion berkelanjutan.",
      image: "/images/sustainable.jpg",
    },
  ];

  const sneakerNews = [
    {
      title: "Adidas x Gucci Collaboration",
      description:
        "Adidas dan Gucci meluncurkan koleksi sneakers yang menggabungkan gaya sporty dengan elemen mewah.",
      image: "/images/adidas-gucci.jpg",
    },
    {
      title: "Nike FlyEase Innovation",
      description:
        "Nike memperkenalkan sneakers dengan teknologi FlyEase untuk memberikan kemudahan bagi semua pengguna.",
      image: "/images/nike-flyease.jpg",
    },
    {
      title: "Vans Eco Theory Collection",
      description:
        "Vans merilis koleksi Eco Theory dengan bahan vegan dan proses produksi ramah lingkungan.",
      image: "/images/vans-eco.jpg",
    },
  ];

  return (
    <div style={{ padding: "30px", backgroundColor: "#F3F4F6" }}>
      {/* Judul Halaman */}
      <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#222", fontSize: "36px" }}>
        Blog & Articles
      </h1>

      {/* Tren Sepatu */}
      <section>
        <h2 style={{ marginBottom: "20px", color: "#444", fontSize: "28px" }}>Tren Sepatu Terkini</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          {fashionTrends.map((trend, index) => (
            <div
              key={index}
              style={{
                flex: "1 1 calc(33.33% - 20px)",
                backgroundColor: "#FFF",
                border: "1px solid #E0E0E0",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 6px 10px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={trend.image}
                alt={trend.title}
                style={{ width: "100%", height: "250px", objectFit: "cover" }}
              />
              <div style={{ padding: "20px" }}>
                <h3 style={{ color: "#555", marginBottom: "10px" }}>{trend.title}</h3>
                <p style={{ color: "#777", fontSize: "14px" }}>{trend.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Berita Sepatu */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ marginBottom: "20px", color: "#444", fontSize: "28px" }}>Berita Sepatu Terbaru</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          {sneakerNews.map((news, index) => (
            <div
              key={index}
              style={{
                flex: "1 1 calc(33.33% - 20px)",
                backgroundColor: "#FFF",
                border: "1px solid #E0E0E0",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 6px 10px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={news.image}
                alt={news.title}
                style={{ width: "100%", height: "250px", objectFit: "cover" }}
              />
              <div style={{ padding: "20px" }}>
                <h3 style={{ color: "#555", marginBottom: "10px" }}>{news.title}</h3>
                <p style={{ color: "#777", fontSize: "14px" }}>{news.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
