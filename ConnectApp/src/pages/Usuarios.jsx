import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const fetchUsuarios = async () => {
    try {
      const res = await api.get('/usuarios');
      setUsuarios(res.data);
    } catch { showMsg('Erro ao carregar usuários', 'error'); }
  };

  useEffect(() => { fetchUsuarios(); }, []);

  const showMsg = (text, type) => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: '' }), 3000); };

  const handleSalvar = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/usuarios/${editId}`, { nome, email });
        showMsg('Usuário atualizado!', 'success');
      } else {
        await api.post('/usuarios', { nome, email });
        showMsg('Usuário criado!', 'success');
      }
      setNome('');
      setEmail('');
      setEditId(null);
      fetchUsuarios();
    } catch { showMsg('Erro ao salvar usuário', 'error'); }
  };

  const handleDeletar = async (id) => {
    if (!confirm('Deseja excluir este usuário?')) return;
    try {
      await api.delete(`/usuarios/${id}`);
      showMsg('Usuário removido!', 'success');
      fetchUsuarios();
    } catch { showMsg('Erro ao deletar', 'error'); }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Gerenciar Usuários</h1>
      
      {msg.text && (
        <div className={`p-3 rounded mb-4 text-sm ${msg.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSalvar} className="mb-6 flex flex-col sm:flex-row gap-2 bg-white p-4 rounded-lg shadow-sm">
        <input type="text" placeholder="Nome" required className="border p-2 rounded flex-1" value={nome} onChange={e => setNome(e.target.value)} />
        <input type="email" placeholder="E-mail" required className="border p-2 rounded flex-1" value={email} onChange={e => setEmail(e.target.value)} />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded transition hover:bg-green-700">
          {editId ? 'Atualizar' : 'Adicionar'}
        </button>
      </form>

      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-3">Nome</th>
              <th className="p-3">E-mail</th>
              <th className="p-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(u => (
              <tr key={u.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{u.nome}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 text-right space-x-2">
                  <button onClick={() => { setEditId(u.id); setNome(u.nome); setEmail(u.email); }} className="text-blue-600 hover:underline">Editar</button>
                  <button onClick={() => handleDeletar(u.id)} className="text-red-600 hover:underline">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}