// app.js

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db/connection'); // Sua conexão com o banco de dados dos livros
const app = express();

const PORT = 4000;

// --- Middlewares Essenciais ---
// cors() permite que o frontend (ex: localhost:5173) se comunique com o backend (localhost:4000)
app.use(cors());
// bodyParser.json() permite que o servidor entenda o corpo de requisições enviado como JSON
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// --- Conexão com o Banco de Dados (SQLite para os livros) ---
db.authenticate()
    .then(() => console.log("Conexão com o banco de dados (livros) bem-sucedida!"))
    .catch(err => console.log("Erro ao conectar com o banco de dados (livros):", err));

// --- Definição das Rotas ---
// 1. Importe seus arquivos de rotas
const livrosRoutes = require('./routes/livros');
const authRoutes = require('./routes/auth'); // O "Chef de Cozinha" da autenticação
const comentariosRoutes = require('./routes/comentarios'); // Rotas de comentários

// 2. Conecte os arquivos de rotas aos seus prefixos de URL
app.use('/livros', livrosRoutes); // Todas as rotas em livros.js começarão com /livros
app.use('/api', authRoutes);      // Todas as rotas em auth.js começarão com /api
app.use('/comentarios', comentariosRoutes); // Todas as rotas em comentarios.js começarão com /comentarios

// Rota de teste para verificar se o servidor está no ar
app.get('/', (req, res) => {
    res.send("Servidor backend do BO.OK está funcionando!");
});

// Inicia o servidor e o faz ouvir na porta definida
app.listen(PORT, () => {
    console.log(`Servidor backend rodando em http://localhost:${PORT}`);
});

console.log("Arquivo de rotas 'auth.js' carregado:", authRoutes);

module.exports = app;