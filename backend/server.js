const express = require('express');
const app = express();
const cors = require('cors');

// Middleware
app.use(cors());  // Untuk mengizinkan permintaan dari frontend yang berjalan di port yang berbeda
app.use(express.json());  // Untuk parsing JSON body

// Endpoint untuk pengecekan status server
app.get('/health', (req, res) => {
    res.status(200).json({ message: 'Server is running' });
});

// Rute untuk login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Simulasi pengecekan login (misalnya dengan hardcode)
    if (username === 'van' && password === '123') {
        return res.json({ token: 'abc123xyz', message: 'Login successful' });
    } else {
        return res.status(401).json({ error: 'Invalid username or password' });
    }
});

const PORT = process.env.PORT || 3001; // Ganti dengan port lain jika 3000 sudah digunakan
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});  