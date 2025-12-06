import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage'; // Importação
import PerformancePage from './pages/PerformancePage'; // Importação

// Componente para proteger rotas (Só passa se estiver logado)
const Private = ({ children }) => {
  const { authenticated, loading } = useAuth();

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/login" />;
  }

  return children;
};

// Componente para redirecionar se já estiver logado (evita que usuário logado veja Landing/Login)
const Public = ({ children }) => {
  const { authenticated, loading } = useAuth();

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (authenticated) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rotas Públicas (Redirecionam p/ Dashboard se logado) */}
          <Route path="/" element={<Public><LandingPage /></Public>} />
          <Route path="/login" element={<Public><LoginPage /></Public>} />
          <Route path="/register" element={<Public><RegisterPage /></Public>} />

          {/* Rota Protegida */}
          <Route path="/dashboard" element={
            <Private>
              <DashboardPage />
            </Private>
          } />

          <Route path="/performance" element={
            <Private>
              <PerformancePage />
            </Private>
          } />

          {/* Rota 404 */}
          <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;