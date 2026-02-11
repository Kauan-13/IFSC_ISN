const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

app.get('/api/items', (req, res) => {
    res.send({ items: [] });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});