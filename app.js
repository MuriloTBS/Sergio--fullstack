const express = require('express');
const pool = require('./db');       
const Log = require('./mongo');     

const app = express();
app.use(express.json()); 

app.post('/cars', async (req, res) => {
    const { brand, model, year } = req.body;
    try {
        const [result] = await pool.execute(
            'INSERT INTO cars (brand, model, year) VALUES (?, ?, ?)',
            [brand, model, year]
        );
        
        await Log.create({ 
            acao: 'Cadastro de Veículo', 
            detalhes: `Novo carro adicionado: ${brand} ${model} (${year}) com ID ${result.insertId}` 
        });

        res.status(201).json({ message: 'Carro cadastrado e log registrado com sucesso!', id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/cars', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM cars');
        
        await Log.create({ acao: 'Leitura de Veículos', detalhes: 'A lista de carros foi consultada.' });
        
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/logs', async (req, res) => {
    try {
        const logs = await Log.find().sort({ data: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(` Servidor rodando na porta ${PORT}`);
});
