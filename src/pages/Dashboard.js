import React, { Component } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './Home';
import Store from './store';
import Saved from './Saved';
import Account from './Account';
import Blog from './Blog'; 
import AboutUs from './AboutUs'; 

class Dashboard extends Component {
  render() {
    return (
      <div className="dashboard">
        <aside className="sidebar">
          <div className="account-icon">
            <img
              src="/logo.png"
              alt="logo"
              className="profile-pic"
            />
            <div className="tooltip">Logo</div>
          </div>
          <ul>
            <li><Link to="/dashboard/home">Home</Link></li>
            <li><Link to="/dashboard/Store">Store</Link></li>
            <li><Link to="/dashboard/saved">My Wishlist</Link></li>
            <li><Link to="/dashboard/blog">Tran and news</Link></li>
            <li><Link to="/dashboard/about-us">About Us</Link></li>
            <li><Link to="/dashboard/account">Account Settings</Link></li>  
          </ul>
          <span className="words">Begin your steps with the right pair of shoes</span>
          <button onClick={this.props.handleLogout}>Logout</button>
        </aside>
        <main className="content">
          <Routes>
            <Route path="home" element={<Home />} />
            <Route path="blog" element={<Blog />} /> 
            <Route path="Store" element={<Store />} />
            <Route path="saved" element={<Saved />} />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="account" element={<Account />} />
            <Route path="*" element={<Navigate to="home" />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer-content">
            <h2 className="footer-title">Best Discovery</h2>
            <div className="footer-images">
              <div className="footer-item">
                <a href="https://www.miumiu.com/us/en/p/new-balance-x-miu-miu-530-sl-suede-sneakers/5E165E_Z5O_F0401_F_D005" target="_blank" rel="noopener noreferrer">
                  <img src="/images/NB.jpg" alt="New Shoe 1" />
                </a>
                <p className="footer-caption">New Balance x Miu Miu 530</p>
              </div>
              <div className="footer-item">
                <a href="https://news.adidas.com/originals/adidas-originals-and-bad-bunny-release-gazelle-san-juan/s/724a22e0-35be-4b9f-8fa4-869a2fb8810f" target="_blank" rel="noopener noreferrer">
                  <img src="/images/badbunny.jpg" alt="New Shoe 2" />
                </a>
                <p className="footer-caption">adidas Originals x Bad Bunny
                </p>
              </div>
              <div className="footer-item">
                <a href="https://www.roa-hiking.com/collections/roa-x-story-mfg" target="_blank" rel="noopener noreferrer">
                  <img src="/images/roe.jpg" alt="ROA x Story MFG" />
                </a>
                <p className="footer-caption">ROA x Story MFG</p>
              </div>
            </div>
          </div>
          <span className="footer-end"> @2024Sneakers society </span>
        </footer>
      </div>
    );
  }
}

export default Dashboard;
