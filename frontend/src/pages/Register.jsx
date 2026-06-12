import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/UI/Button';
import useAuth from '../hooks/useAuth';
import './Pages.css';

const Register = () => {
  const { register } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) {
      setError('All fields are needed to start your jar.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password needs at least 6 characters.');
      return;
    }
    setIsLoading(true);
    try {
      await register(form);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Something went wrong. Try again?'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="auth-card__header">
          <span className="auth-card__emoji">🫙</span>
          <h1 className="auth-card__title">Start Your Jar</h1>
          <p className="auth-card__subtitle">
            Every great collection starts with a single win.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <motion.div
              className="auth-form__error"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              {error}
            </motion.div>
          )}

          <div className="field">
            <label className="field__label" htmlFor="reg-username">
              Username
            </label>
            <input
              id="reg-username"
              className="field__input"
              type="text"
              name="username"
              placeholder="What should we call you?"
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
              autoFocus
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="reg-email">
              Email
            </label>
            <input
              id="reg-email"
              className="field__input"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="reg-password">
              Password
            </label>
            <input
              id="reg-password"
              className="field__input"
              type="password"
              name="password"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </div>

          <Button
            variant="primary"
            type="submit"
            isLoading={isLoading}
            className="auth-form__submit"
          >
            Create my jar 🫙
          </Button>
        </form>

        <p className="auth-card__footer">
          Already collecting wins?{' '}
          <Link to="/login" className="auth-card__link">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
