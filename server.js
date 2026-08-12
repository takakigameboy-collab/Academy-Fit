const express = require('express');
const path = require('path');
const app = express();

// Serve os arquivos estáticos da pasta atual
app.use(express.static(__dirname));

// Garante que qualquer rota caia no seu index.html na raiz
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
