import { useAuthViewModel } from './useAuthViewModel';
import './AuthView.css';

function AuthView() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    mode,
    loading,
    error,
    handleSubmit,
    toggleMode,
  } = useAuthViewModel();

  const isLogin = mode === 'login';

  return (
    <main className="auth-view">
      <div className="auth-card">
        <h1 className="auth-title">{isLogin ? 'Login' : 'Create Account'}</h1>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="auth-email">Email Address</label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={loading}
              className="auth-input"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              disabled={loading}
              className="auth-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="auth-submit-btn"
          >
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Login'
                : 'Create Account'}
          </button>
        </form>

        <div className="auth-toggle-container">
          <button
            type="button"
            onClick={toggleMode}
            disabled={loading}
            className="auth-toggle-btn"
          >
            {isLogin
              ? "Don't have an account? Create Account"
              : 'Already have an account? Login'}
          </button>
        </div>
      </div>
    </main>
  );
}

export default AuthView;
