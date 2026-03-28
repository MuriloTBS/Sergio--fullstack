const express = require('express');
const pool = require('./db'); // Importando o seu Singleton

const app = express();
app.use(express.json()); // Permite que o Express entenda JSON no body (Payload)

// ==========================================
// MÉTODOS CRUD (CARS)
// ==========================================

// 1. POST - Criar um novo carro
app.post('/cars', async (req, res) => {
    const { brand, model, year } = req.body;
    try {
        const [result] = await pool.execute(
            'INSERT INTO cars (brand, model, year) VALUES (?, ?, ?)',
            [brand, model, year]
        );
        res.status(201).json({ message: 'Carro cadastrado com sucesso!', id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. GET - Listar todos os carros
app.get('/cars', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM cars');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. PUT - Atualizar um carro existente
app.put('/cars/:id', async (req, res) => {
    const { id } = req.params;
    const { brand, model, year } = req.body;
    try {
        const [result] = await pool.execute(
            'UPDATE cars SET brand = ?, model = ?, year = ? WHERE id = ?',
            [brand, model, year, id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Carro não encontrado' });
        }
        res.json({ message: `Carro ${id} atualizado com sucesso!` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. DELETE - Deletar um carro
app.delete('/cars/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.execute('DELETE FROM cars WHERE id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Carro não encontrado' });
        }
        res.json({ message: `Carro ${id} deletado com sucesso!` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// INICIANDO O SERVIDOR
// ==========================================
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Teste no navegador ou Postman/Insomnia: http://localhost:${PORT}/cars`);
});

