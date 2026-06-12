import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../../hooks/useAuth';
import './Layout.css';

const navLinks = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/wins', label: 'All Wins', icon: '🏆' },
  { to: '/goals', label: 'All Goals', icon: '🎯' },
  { to: '/surprise', label: 'Surprise Me', icon: '🎲' },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar__inner container">
        {/* Logo */}
        <button className="navbar__logo" onClick={() => navigate('/')}>
          <span className="navbar__logo-jar">🫙</span>
          <span className="navbar__logo-text">Small Wins Jar</span>
        </button>

        {/* Desktop links */}
        <div className="navbar__links">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              <span className="navbar__link-icon">{link.icon}</span>
              <span className="navbar__link-label">{link.label}</span>
            </NavLink>
          ))}
        </div>

        {/* User section */}
        <div className="navbar__user">
          <button
            className="navbar__profile"
            onClick={() => navigate('/profile')}
          >
            <span className="navbar__avatar">{user?.avatarEmoji || '😊'}</span>
            <span className="navbar__username">{user?.username || 'You'}</span>
          </button>
          <button className="navbar__logout" onClick={handleLogout}>
            Sign out
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="navbar__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobile}
            />
            <motion.div
              className="navbar__drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="navbar__drawer-header">
                <span className="navbar__avatar navbar__avatar--lg">
                  {user?.avatarEmoji || '😊'}
                </span>
                <span className="navbar__drawer-name">
                  {user?.username || 'You'}
                </span>
              </div>
              <div className="navbar__drawer-links">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `navbar__drawer-link ${isActive ? 'navbar__drawer-link--active' : ''}`
                    }
                    onClick={closeMobile}
                  >
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                  </NavLink>
                ))}
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `navbar__drawer-link ${isActive ? 'navbar__drawer-link--active' : ''}`
                  }
                  onClick={closeMobile}
                >
                  <span>👤</span>
                  <span>Profile</span>
                </NavLink>
              </div>
              <button className="navbar__drawer-logout" onClick={handleLogout}>
                Sign out
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
