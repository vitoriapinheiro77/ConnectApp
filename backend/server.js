const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Rota de Login (Simulada)
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@teste.com' && password === '123456') {
    return res.json({
      token: 'TOKEN_JWT_SIMULADO_VALIDEZ',
      user: { nome: 'Administrador', email, role: 'admin' }
    });
  }
  return res.status(401).json({ error: 'Usuário ou senha inválidos' });
});

// Rotas de Itens (Simuladas)
let itens = [{ id: 1, nome: 'Item Exemplo 1' }, { id: 2, nome: 'Item Exemplo 2' }];
app.get('/itens', (req, res) => res.json(itens));
app.post('/itens', (req, res) => {
  const novo = { id: Date.now(), nome: req.body.nome };
  itens.push(novo);
  res.json(novo);
});
app.put('/itens/:id', (req, res) => {
  const item = itens.find(i => i.id == req.params.id);
  if (item) item.nome = req.body.nome;
  res.json(item);
});
app.delete('/itens/:id', (req, res) => {
  itens = itens.filter(i => i.id != req.params.id);
  res.json({ success: true });
});

// Rotas de Usuários (Simuladas)
let usuarios = [{ id: 1, nome: 'João Silva', email: 'joao@teste.com' }];
app.get('/usuarios', (req, res) => res.json(usuarios));
app.post('/usuarios', (req, res) => {
  const novo = { id: Date.now(), nome: req.body.nome, email: req.body.email };
  usuarios.push(novo);
  res.json(novo);
});
app.put('/usuarios/:id', (req, res) => {
  const u = usuarios.find(i => i.id == req.params.id);
  if (u) { u.nome = req.body.nome; u.email = req.body.email; }
  res.json(u);
});
app.delete('/usuarios/:id', (req, res) => {
  usuarios = usuarios.filter(i => i.id != req.params.id);
  res.json({ success: true });
});

app.listen(3000, () => console.log('Backend rodando na porta 3000'));