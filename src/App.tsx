import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import HomeView from './pages/Home/HomeView';
import FavouritesView from './pages/Favourites/FavouritesView';
import AuthView from './pages/Auth/AuthView';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

function ProtectedFavouritesRoute() {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem', fontSize: '1.2rem', color: '#888' }}>
        Loading authentication...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <FavouritesView />;
}

function PublicAuthRoute() {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem', fontSize: '1.2rem', color: '#888' }}>
        Loading authentication...
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <AuthView />;
}

function AppRoutes() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/auth" element={<PublicAuthRoute />} />
        <Route path="/favourites" element={<ProtectedFavouritesRoute />} />
        <Route path="/favorites" element={<Navigate to="/favourites" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
