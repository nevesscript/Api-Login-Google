require("dotenv").config();            // Carrega as variáveis de ambiente do arquivo .env
const express = require("express");       // Importa o módulo Express para criar o servidor
const cors = require("cors");              // CORS permite que o frontend se comunique com o backend

const app = express();

app.use(express.json());                   // Permite que o servidor entenda requisições com corpo em JSON
app.use(cors());                         // Habilita o CORS para todas as rotas

app.get("/", (req, res) => { 
    res.json({ 
        mensagem: "Servidor rodando com sucesso!" // Retorna uma mensagem de sucesso quando a rota raiz é acessada
    })
});

const authRoutes = require("./routes/authRoutes"); // Importa as rotas de autenticação do arquivo authRoutes.js

app.use("/auth", authRoutes); // Define que todas as rotas de autenticação estarão disponíveis a partir do caminho /auth

// Utiliza a porta do arquivo .env ou 3000 como padrão
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`); // Inicia o servidor na porta definida e exibe uma mensagem no console
});

