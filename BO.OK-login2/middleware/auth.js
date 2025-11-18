// middleware/auth.js

const fs = require('fs');
const path = require('path');

// Caminho para o nosso "banco de dados" de usuários
const dbPath = path.join(__dirname, '..', 'users.json');

const readDB = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return { users: [] };
  }
};

/**
 * Middleware de autenticação.
 * Verifica o token JWT (neste caso, nosso token falso) e anexa o usuário ao objeto req.
 */
const authMiddleware = (req, res, next) => {
  // 1. Pega o cabeçalho de autorização
  const authHeader = req.headers['authorization'];
  
  // 2. Extrai o token (formato: "Bearer TOKEN")
  const token = authHeader && authHeader.split(' ')[1];

  // 3. Se não houver token, bloqueia a requisição
  if (!token) {
    return res.status(401).json({ message: "Acesso negado. Nenhum token fornecido." });
  }

  try {
    // 4. "Decodifica" nosso token falso para encontrar o ID do usuário
    // Ex: "fake-token-for-user-123" -> 123
    const userId = parseInt(token.split('-').pop());
    if (isNaN(userId)) {
      throw new Error('Token inválido');
    }

    // 5. Busca o usuário no nosso "banco de dados"
    const db = readDB();
    const user = db.users.find(u => u.id === userId);

    if (!user) {
      return res.status(404).json({ message: "Usuário do token não encontrado." });
    }

    // 6. ✅ Anexa o usuário ao objeto 'req' para que as rotas possam usá-lo
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email
    };

    // 7. Chama a próxima função na cadeia (a nossa rota principal)
    next();

  } catch (error) {
    res.status(400).json({ message: "Token inválido." });
  }
};

module.exports = authMiddleware;
