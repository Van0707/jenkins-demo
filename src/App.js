
import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import SportShoes from './pages/SportShoes';
import FormalShoes from './pages/FormalShoes';
import CasualShoes from './pages/CasualShoes';
import FlipFlops from './pages/FlipFlops';
import Saved from './pages/Saved';
import Account from './pages/Account';
import Store from './pages/store';
import Blog from './pages/Blog'; 
import AboutUs from './pages/AboutUs';
import './App.css';

class App extends Component {
  state = {
    isAuthenticated: false, 
    savedItems: [],
  };

  handleLogin = () => {
    this.setState({ isAuthenticated: true });
  };

  handleLogout = () => {
    this.setState({ isAuthenticated: false });
  };

  handleSave = (item) => {
    this.setState((prevState) => {
      const isSaved = prevState.savedItems.some((savedItem) => savedItem.id === item.id);
      return {
        savedItems: isSaved
          ? prevState.savedItems.filter((savedItem) => savedItem.id !== item.id)
          : [...prevState.savedItems, item],
      };
    });
  };

  render() {
    const { isAuthenticated, savedItems } = this.state;

    const ProtectedRoute = ({ children }) => {
      return isAuthenticated ? children : <Navigate to="/login" />;
    };

    return (
      <Router>
        {isAuthenticated && <Navbar handleLogout={this.handleLogout} />}
        <Routes>
          <Route path="/login" element={<Login handleLogin={this.handleLogin} />} />
          
          {/* Halaman Dashboard dan halaman lainnya yang dilindungi */}
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <Dashboard handleLogout={this.handleLogout} />
              </ProtectedRoute>
            }
          />

          {/* Halaman lainnya yang dilindungi */}
          <Route
            path="/sport-shoes"
            element={
              <ProtectedRoute>
                <SportShoes onSave={this.handleSave} savedItems={savedItems} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/formal-shoes"
            element={
              <ProtectedRoute>
                <FormalShoes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/casual-shoes"
            element={
              <ProtectedRoute>
                <CasualShoes onSave={this.handleSave} savedItems={savedItems} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/flip-flops"
            element={
              <ProtectedRoute>
                <FlipFlops />
              </ProtectedRoute>
            }
          />
          <Route
            path="/saved"
            element={
              <ProtectedRoute>
                <Saved savedItems={savedItems} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/store"
            element={
              <ProtectedRoute>
                <Store />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <Account />
              </ProtectedRoute>
            }
          />
          <Route
            path="/blog"
            element={
              <ProtectedRoute>
                <Blog />
              </ProtectedRoute>
            }
          />
          <Route
            path="/about-us"
            element={
              <ProtectedRoute>
                <AboutUs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/"
            element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />}
          />
        </Routes>
      </Router>
    );
  }
}

export default App;