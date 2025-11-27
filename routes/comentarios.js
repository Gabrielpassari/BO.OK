const express = require('express');
const router = express.Router();
const Comentario = require('../models/comentarios');
const authMiddleware = require('../middleware/auth');

// GET - Buscar todos os comentários de um livro específico
router.get('/livro/:bookId', async (req, res) => {
    try {
        const { bookId } = req.params;

        const comentarios = await Comentario.findAll({
            where: { bookId: bookId },
            order: [['createdAt', 'DESC']] // Mais recentes primeiro
        });

        res.status(200).json(comentarios);
    } catch (error) {
        console.error('Erro ao buscar comentários:', error);
        res.status(500).json({ message: 'Erro ao buscar comentários' });
    }
});

// POST - Adicionar novo comentário (requer autenticação)
router.post('/add', authMiddleware, async (req, res) => {
    try {
        const { bookId, text, rating } = req.body;
        const userId = req.user.id;
        const userName = req.user.name;

        // Validações
        if (!bookId || !text) {
            return res.status(400).json({
                message: 'bookId e text são obrigatórios'
            });
        }

        if (text.trim().length === 0) {
            return res.status(400).json({
                message: 'O comentário não pode estar vazio'
            });
        }

        // Criar comentário
        const novoComentario = await Comentario.create({
            bookId,
            userId,
            userName,
            text: text.trim(),
            rating: rating || null
        });

        res.status(201).json({
            message: 'Comentário adicionado com sucesso!',
            comentario: novoComentario
        });

    } catch (error) {
        console.error('Erro ao adicionar comentário:', error);
        res.status(500).json({ message: 'Erro ao adicionar comentário' });
    }
});

// DELETE - Deletar comentário (apenas o autor pode deletar)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Buscar o comentário
        const comentario = await Comentario.findByPk(id);

        if (!comentario) {
            return res.status(404).json({ message: 'Comentário não encontrado' });
        }

        // Verificar se o usuário é o autor do comentário
        if (comentario.userId !== userId) {
            return res.status(403).json({
                message: 'Você não tem permissão para deletar este comentário'
            });
        }

        await comentario.destroy();

        res.status(200).json({ message: 'Comentário deletado com sucesso!' });

    } catch (error) {
        console.error('Erro ao deletar comentário:', error);
        res.status(500).json({ message: 'Erro ao deletar comentário' });
    }
});

// PUT - Editar comentário (apenas o autor pode editar)
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { text, rating } = req.body;
        const userId = req.user.id;

        // Buscar o comentário
        const comentario = await Comentario.findByPk(id);

        if (!comentario) {
            return res.status(404).json({ message: 'Comentário não encontrado' });
        }

        // Verificar se o usuário é o autor do comentário
        if (comentario.userId !== userId) {
            return res.status(403).json({
                message: 'Você não tem permissão para editar este comentário'
            });
        }

        // Atualizar comentário
        if (text) comentario.text = text.trim();
        if (rating !== undefined) comentario.rating = rating;

        await comentario.save();

        res.status(200).json({
            message: 'Comentário atualizado com sucesso!',
            comentario
        });

    } catch (error) {
        console.error('Erro ao editar comentário:', error);
        res.status(500).json({ message: 'Erro ao editar comentário' });
    }
});

// GET - Contar comentários de um livro
router.get('/count/:bookId', async (req, res) => {
    try {
        const { bookId } = req.params;

        const count = await Comentario.count({
            where: { bookId: bookId }
        });

        res.status(200).json({ count });
    } catch (error) {
        console.error('Erro ao contar comentários:', error);
        res.status(500).json({ message: 'Erro ao contar comentários' });
    }
});

module.exports = router;
