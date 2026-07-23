import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import './Header.css';

function Header() {
  const [query, setQuery] = useState('');
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/auth');
    } catch (err) {
      console.error('Failed to logout:', err);
    }
  };

  return (
    <header className="header">
      <div className="header__inner">
        <nav className="header__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'header__nav-link header__nav-link--active' : 'header__nav-link'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/favourites"
            className={({ isActive }) =>
              isActive ? 'header__nav-link header__nav-link--active' : 'header__nav-link'
            }
          >
            Favorites
          </NavLink>
        </nav>

        <form className="header__search" onSubmit={handleSearch}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="header__search-input"
            placeholder="Search movies..."
            aria-label="Search movies"
          />
          <button type="submit" className="header__search-btn" aria-label="Search">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Search
          </button>
        </form>

        <div className="header__right">
          <button
            type="button"
            onClick={toggleTheme}
            className="header__theme-toggle"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>

          <div className="header__auth">
            {user ? (
              <div className="header__user-info">
                <span className="header__user-email">{user.email}</span>
                <button type="button" onClick={handleLogout} className="header__logout-btn">
                  Logout
                </button>
              </div>
            ) : (
              <NavLink to="/auth" className="header__nav-link">
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
