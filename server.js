const express = require('express');
const app = express();
const PORT = 3000;


app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

//"Banco de Dados" temporário
let clientes = [
    { id: 1, nome: "Pedro Henrique", email: "pedro@email.com", telefone: "81 99999-9999" },
    { id: 2, nome: "Maria Silva", email: "maria@email.com", telefone: "81 88888-8888" }
];


app.get('/', (req, res) => {
    res.render('index', { listaClientes: clientes });
});


app.get('/criar', (req, res) => {
    res.render('criar');
});


app.post('/salvar', (req, res) => {
    const novoCliente = {
        id: Date.now(),
        nome: req.body.nome,
        email: req.body.email,
        telefone: req.body.telefone
    };
    clientes.push(novoCliente);
    res.redirect('/'); 
});


app.get('/editar/:id', (req, res) => {
    const idBuscar = parseInt(req.params.id);
    const clienteEncontrado = clientes.find(c => c.id === idBuscar);
    
    if (clienteEncontrado) {
        res.render('editar', { cliente: clienteEncontrado });
    } else {
        res.send("Cliente não encontrado!");
    }
});


app.post('/atualizar/:id', (req, res) => {
    const idAtualizar = parseInt(req.params.id);
    const clienteIndex = clientes.findIndex(c => c.id === idAtualizar);

    if (clienteIndex !== -1) {
        clientes[clienteIndex] = {
            id: idAtualizar,
            nome: req.body.nome,
            email: req.body.email,
            telefone: req.body.telefone
        };
    }
    res.redirect('/');
});


app.get('/deletar/:id', (req, res) => {
    const idDeletar = parseInt(req.params.id);
    clientes = clientes.filter(c => c.id !== idDeletar);
    res.redirect('/');
});


app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});