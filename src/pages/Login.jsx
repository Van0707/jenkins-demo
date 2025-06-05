
import React, { useState } from 'react';
import './Login.css';
import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Login = ({ handleLogin }) => {  // Terima handleLogin dari App.js
    const navigate = useNavigate();

    // State untuk menyimpan nilai username dan password
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    // Fungsi untuk menangani login
    const handleLoginSubmit = async (e) => {
        e.preventDefault();

        // Kirim permintaan login ke API
        try {
            const response = await fetch('http://localhost:3001/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Login berhasil:', data);
                localStorage.setItem('token', data.token); // Simpan token ke localStorage
                handleLogin();  // Panggil handleLogin untuk menandakan login berhasil
                navigate('/dashboard'); // Arahkan ke halaman setelah login
            } else {
                const errorData = await response.json();
                console.error('Login gagal:', errorData);
                alert(errorData.error); // Tampilkan pesan kesalahan
            }
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
            alert('Terjadi kesalahan saat login.');
        }
    };

    return (
        <div className='wrapper'>
            <form onSubmit={handleLoginSubmit}>
                <h1>Login</h1>
                <div className="input-box">
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={username} // Bind nilai state
                        onChange={(e) => setUsername(e.target.value)} // Update state saat input berubah
                        required
                    />
                    <FaUser className="icon" />
                </div>
                <div className="input-box">
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={password} // Bind nilai state
                        onChange={(e) => setPassword(e.target.value)} // Update state saat input berubah
                        required
                    />
                    <FaLock className="icon" />
                </div>

                <div className="remember-forgot">
                    <label><input type="checkbox" /> Remember me</label>
                    <a href="#">Forgot password?</a>
                </div>

                <button type="submit">Login</button>

                <div className="register-link">
                    <p>Don't have an account? <a href="#">Register</a></p>
                </div>
            </form>
        </div>
    );
};

export default Login;