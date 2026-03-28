const mongoose = require('mongoose');

// Mudou de localhost:27019 para mongo_fullstack:27017
mongoose.connect('mongodb://mongo_fullstack:27017/loja_de_carros_logs')
    .then(() => console.log(' Conectado ao MongoDB com sucesso!'))
    .catch(err => console.error(' Erro ao conectar no MongoDB:', err));

const logSchema = new mongoose.Schema({
    acao: String,
    detalhes: String,
    data: { type: Date, default: Date.now }
});

const Log = mongoose.model('Log', logSchema);

module.exports = Log;
