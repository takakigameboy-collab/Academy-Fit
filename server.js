const express = require('express');
const path = require('path');
const { kv } = require('@vercel/kv'); // Banco de dados nativo Vercel
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// ROTA 1: Buscar alunos salvos
app.get('/api/alunos', async (req, res) => {
    try {
        const dados = await kv.get('diamonds_fit_alunos');
        // Garante o retorno de uma array, mesmo que o banco venha como string ou vazio
        const alunos = typeof dados === 'string' ? JSON.parse(dados) : (dados || []);
        res.json(alunos);
    } catch (err) {
        res.status(500).json({ error: "Erro ao ler do Vercel KV" });
    }
});

// ROTA 2: Salvar alunos com segurança
app.post('/api/alunos', async (req, res) => {
    try {
        const { alunos } = req.body;
        // Stringifica a estrutura para garantir persistência exata na Vercel
        await kv.set('diamonds_fit_alunos', JSON.stringify(alunos));
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: "Erro ao salvar no Vercel KV" });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`[Diamond's Fit] Servidor rodando localmente em: http://localhost:${PORT}`);
    });
}

module.exports = app;
