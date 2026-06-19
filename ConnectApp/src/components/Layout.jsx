import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Layout({ children }) {
  const { logout, user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar Responsiva */}
      <nav className="bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center flex-wrap gap-2">
          <div className="flex items-center space-x-6">
            <span className="font-bold text-xl tracking-tight">ConnectApp</span>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-200 transition">Itens</a>
              {/* Só mostra o link de Usuários se o admin estiver logado (ou tire o IF se todos puderem ver) */}
              {user?.role === 'admin' && (
                <a href="#usuarios" className="hover:text-blue-200 transition">Usuários</a>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm bg-blue-700 px-3 py-1 rounded-full">Olá, {user?.nome || 'Usuário'}</span>
            <button onClick={logout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition">
              Sair
            </button>
          </div>
        </div>
      </nav>

      {/* Conteúdo da Página */}
      <main className="py-6">
        {children}
      </main>
    </div>
  );
}