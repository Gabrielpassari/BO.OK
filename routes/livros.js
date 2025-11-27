const express = require('express');

const router = express.Router();

const Livros = require('../models/Livros');


const authMiddleware = require('../middleware/auth');

router.post('/add', authMiddleware, async (req, res) => {

  console.log("=============================================");
  console.log("SUCESSO! A REQUISIÇÃO CHEGOU NA ROTA /add");
  console.log("=============================================");
  console.log("Dados que recebi:", req.body);
  res.status(200).json({
    message: "Teste bem-sucedido! A rota foi alcançada.",
    data_received: req.body
  });


  let { titulo, ano_lancamento, autor, Pais, lingua_matris, duracao_leitura, editora, paginas, descricao_livro, novo_livro } = req.body;

  Livros.create({
    titulo,
    ano_lancamento,
    autor,
    Pais,
    lingua_matris,
    duracao_leitura,
    editora,
    paginas,
    descricao_livro,
    novo_livro
  })

    .then(() => res.redirect('/'))

    .catch((err) => console.log(err));
});

router.get('/meus-livros', authMiddleware, async (req, res) => {
  try {
    // O middleware de autenticação deve ter colocado o ID do usuário em req.user.id
    const userId = req.user.id;

    const livros = await Livros.findAll({
      where: { userId: userId },
      order: [['createdAt', 'DESC']] // Ordena pelos mais recentes
    });

    res.status(200).json(livros);

  } catch (error) {
    console.error("Erro ao buscar livros do usuário:", error);
    res.status(500).json({ message: "Erro interno ao buscar livros." });
  }
});

// GET - Buscar todos os livros
router.get('/', async (req, res) => {
  try {
    const livros = await Livros.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json(livros);
  } catch (error) {
    console.error("Erro ao buscar livros:", error);
    res.status(500).json({ message: "Erro ao buscar livros." });
  }
});

// GET - Buscar livro por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const livro = await Livros.findByPk(id);

    if (!livro) {
      return res.status(404).json({ message: "Livro não encontrado" });
    }

    res.status(200).json(livro);
  } catch (error) {
    console.error("Erro ao buscar livro:", error);
    res.status(500).json({ message: "Erro ao buscar livro." });
  }
});


module.exports = router;
