const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Caminho para o nosso "banco de dados" de usuários
const dbPath = path.join(__dirname, '..', 'users.json');

// Funções para ler e escrever no arquivo JSON
const readDB = () => {
  try {
    // Tenta ler o arquivo
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // Se a leitura falhar (ex: arquivo não existe), 
    // retorna uma estrutura de banco de dados vazia em vez de quebrar.
    console.log("Aviso: Não foi possível ler 'users.json'. Retornando DB vazio. Erro:", error.code);
    return { users: [], nextId: 1 };
  }
};

// ROTA DE CADASTRO: POST /api/register
router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }
    const db = readDB();
    if (db.users.some(u => u.email === email)) {
        return res.status(409).json({ message: "Este email já está em uso." });
    }
    const newUser = { id: db.nextId, name, email, password };
    db.users.push(newUser);
    db.nextId++;
    writeDB(db);
    const token = `fake-token-for-user-${newUser.id}`;
    res.status(200).json({ 
    message: "Login bem-sucedido!", 
    token: token, 
    user: { id: user.id, name: user.name, email: user.email } 
});

});

// ROTA DE LOGIN: POST /api/login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email e senha são obrigatórios." });
    }
    const db = readDB();
    const user = db.users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ message: "Email ou senha inválidos." });
    }
    const token = `fake-token-for-user-${user.id}`;
    res.status(200).json({ message: "Login bem-sucedido!", token, user: { id: user.id, name: user.name, email: user.email } });
});

// ROTA DE PERFIL: GET /api/profile
router.get('/profile', (req, res) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: "Token não fornecido." });
    const db = readDB();
    const userId = parseInt(token.split('-').pop());
    const user = db.users.find(u => u.id === userId);
    if (!user) return res.status(404).json({ message: "Usuário do token não encontrado." });
    res.status(200).json({ id: user.id, name: user.name, email: user.email });
});

// Exporta o router para o app.js poder usá-lo
module.exports = router;