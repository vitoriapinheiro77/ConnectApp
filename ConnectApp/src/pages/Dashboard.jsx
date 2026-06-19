import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [itens, setItens] = useState([]);
  const [nome, setNome] = useState('');
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const fetchItens = async () => {
    try {
      const res = await api.get('/itens'); // Ajuste sua rota do back
      setItens(res.data);
    } catch { showMsg('Erro ao carregar itens', 'error'); }
  };

  useEffect(() => { fetchItens(); }, []);

  const showMsg = (text, type) => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: '' }), 3000); };

  const handleSalvar = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/itens/${editId}`, { nome });
        showMsg('Item atualizado com sucesso!', 'success');
      } else {
        await api.post('/itens', { nome });
        showMsg('Item criado com sucesso!', 'success');
      }
      setNome('');
      setEditId(null);
      fetchItens();
    } catch { showMsg('Erro ao salvar item', 'error'); }
  };

  const handleDeletar = async (id) => {
    if (!confirm('Deseja excluir?')) return;
    try {
      await api.delete(`/itens/${id}`);
      showMsg('Item removido!', 'success');
      fetchItens();
    } catch { showMsg('Erro ao deletar', 'error'); }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Gerenciar Itens</h1>
      
      {msg.text && (
        <div className={`p-3 rounded mb-4 text-sm ${msg.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSalvar} className="mb-6 flex gap-2">
        <input type="text" placeholder="Nome do item" required className="border p-2 rounded flex-1" value={nome} onChange={e => setNome(e.target.value)} />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">{editId ? 'Atualizar' : 'Adicionar'}</button>
      </form>

      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-3">Nome</th>
              <th className="p-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {itens.map(item => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.nome}</td>
                <td className="p-3 text-right space-x-2">
                  <button onClick={() => { setEditId(item.id); setNome(item.nome); }} className="text-blue-600 hover:underline">Editar</button>
                  <button onClick={() => handleDeletar(item.id)} className="text-red-600 hover:underline">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}