// Importa o Express
const express = require("express");

// Cria o gerenciador de rotas
const router = express.Router();

// Importa a função do controller
const { loginGoogle } = require("../controllers/authController");

// Direciona a requisição para a função loginGoogle
router.post("/google", loginGoogle);

// Exporta as rotas
module.exports = router;