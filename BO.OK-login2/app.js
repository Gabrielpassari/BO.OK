const express = require('express');
const app = express();
const db = require('./db/connection');

db
    .authenticate()

    .then(() => {
        console.log("Conectou ao banco com sucesso!");
    })
    .catch(err => {
        console.log("Ocorreu um erro ao conectar.", err);
    });


const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: false }));

app.get('/', (req, res) => {
    res.send("Esta funcionando!");
});

const livrosRoutes = require('./routes/livros');
app.use('/livros', livrosRoutes);

const PORT = 4000;
app.listen(PORT, function() {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});