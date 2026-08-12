const express = require('express');
const path = require('path');
const { kv } = require('@vercel/kv'); // Importa o banco nativo da Vercel
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// ROTA 1: Buscar a lista de alunos salva no banco da Vercel
app.get('/api/alunos', async (req, res) => {
    try {
        const alunos = await kv.get('diamonds_fit_alunos') || [];
        res.json(alunos);
    } catch (err) {
        res.status(500).json({ error: "Erro ao ler do Vercel KV" });
    }
});

// ROTA 2: Salvar a lista atualizada de alunos no banco da Vercel
app.post('/api/alunos', async (req, res) => {
    try {
        const { alunos } = req.body;
        await kv.set('diamonds_fit_alunos', alunos);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: "Erro ao salvar no Vercel KV" });
    }
});

// Garante que qualquer rota de página caia no seu index.html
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
