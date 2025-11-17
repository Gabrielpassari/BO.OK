const express = require('express');

const router = express.Router();

const Livros = require('../models/Livros');

router.post('/add', (req, res) => {

    console.log("=============================================");
    console.log("SUCESSO! A REQUISIÇÃO CHEGOU NA ROTA /add");
    console.log("=============================================");
    console.log("Dados que recebi:", req.body);
    res.status(200).json({
        message: "Teste bem-sucedido! A rota foi alcançada.",
        data_received: req.body });


    let { titulo, ano_lancamento, autor, Pais, lingua_matris,duracao_leitura, editora, paginas, descricao_livro, novo_livro} = req.body;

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

module.exports = router;