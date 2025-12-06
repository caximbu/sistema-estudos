const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/db'); // Sua conexão Postgres
const authRoutes = require('./routes/authRoutes'); // Rotas de Login/Registro
const studyRoutes = require('./routes/studyRoutes'); // Rotas de Estudos

const app = express();

// Configurações Básicas
app.use(cors());
app.use(express.json());

// --- ROTAS ---
// Rota de Teste (Raiz)
app.get('/', (req, res) => {
    res.json({ message: "API rodando com PostgreSQL!" });
});

// Rotas de Autenticação (Login e Cadastro)
app.use('/auth', authRoutes); // user changed this from /api/auth to /auth previously
app.use('/studies', studyRoutes);

// --- INICIALIZAÇÃO ---
const PORT = process.env.PORT || 3000;

// Primeiro testa o banco, depois sobe o servidor
pool.query('SELECT NOW()')
    .then(() => {
        console.log('✅ Banco de Dados Conectado!');

        // AQUI ESTÁ O COMANDO QUE FALTAVA:
        app.listen(PORT, () => {
            console.log(`🚀 Servidor rodando na porta ${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Erro fatal ao conectar no banco:', err);
    });