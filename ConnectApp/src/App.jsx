import { useContext } from 'react';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Usuarios from './pages/Usuarios';
import Layout from './components/Layout';

function Navegacao() {
  const { signed, loading } = useContext(AuthContext);

  if (loading) return <div className="flex h-screen items-center justify-center">Carregando...</div>;
  if (!signed) return <Login />;

  // Exemplo simples de troca de tela via hash da URL ou estado simples para evitar instalar o react-router-dom e simplificar ao máximo
  const path = window.location.hash;

  return (
    <Layout>
      {path === '#usuarios' ? <Usuarios /> : <Dashboard />}
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Navegacao />
    </AuthProvider>
  );
}