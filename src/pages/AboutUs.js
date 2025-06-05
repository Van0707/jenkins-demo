import React from "react";

const AboutUs = () => {
  return (
    <div
      style={{
        padding: "50px 20px",
        color: "#FFF",
        textAlign: "center",
        backgroundImage: 'url("/images/us-bg.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          padding: "40px",
          borderRadius: "10px",
          display: "inline-block",
          maxWidth: "800px",
        }}
      >
        <h1 style={{ marginBottom: "20px", fontSize: "36px",color: 'white', fontWeight: "bold" }}>Tentang Kami</h1>
        <p style={{ lineHeight: "1.8", fontSize: "18px", marginBottom: "20px" }}>
          Kami adalah sebuah platform yang dibuat dari kecintaan terhadap dunia sepatu, terutama sneakers. Bagi kami,
          sepatu bukan hanya sekadar alas kaki—mereka adalah cerminan kepribadian, gaya, dan cerita yang ingin Anda
          tunjukkan kepada dunia.
        </p>
        <p style={{ lineHeight: "1.8", fontSize: "18px", marginBottom: "20px" }}>
          Kami ada di sini untuk berbagi inspirasi, tips, dan informasi terbaru seputar sneakers. Mulai dari tren terkini,
          ulasan produk, hingga panduan untuk menemukan sepatu yang paling pas dengan gaya hidup Anda—semua kami rangkum
          untuk memudahkan perjalanan Anda sebagai pecinta sepatu.
        </p>
        <p style={{ lineHeight: "1.8", fontSize: "18px", marginBottom: "20px" }}>
          Visi kami sederhana: menjadi teman terpercaya Anda dalam menjelajahi dunia sneakers. Kami ingin menciptakan
          ruang di mana siapa pun—baik pemula maupun kolektor lama—dapat menemukan informasi yang relevan, berharga, dan
          tentunya menarik.
        </p>
        <h2 style={{ marginTop: "30px", fontSize: "24px", fontWeight: "bold" }}>Apa yang Membuat Kami Berbeda?</h2>
        <ul style={{ textAlign: "left", maxWidth: "700px", margin: "20px auto", fontSize: "18px", lineHeight: "1.8" }}>
          <li>Kami menawarkan informasi yang up-to-date tentang dunia sneakers.</li>
          <li>Tim kami terdiri dari pecinta sepatu sejati, sehingga setiap konten dibuat dengan penuh semangat dan keahlian.</li>
          <li>Kami tidak hanya membahas tren, tetapi juga menggali sejarah dan cerita di balik setiap desain.</li>
          <li>Komunitas kami terbuka untuk semua, karena kami percaya sepatu adalah untuk semua orang.</li>
        </ul>
        <p style={{ lineHeight: "1.8", fontSize: "18px", marginTop: "20px" }}>
          Kami percaya bahwa di setiap langkah Anda, ada sepatu yang membawa cerita. Bersama kami, temukan sepatu yang
          tidak hanya nyaman, tetapi juga mencerminkan siapa Anda. Terima kasih telah menjadi bagian dari perjalanan ini.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
