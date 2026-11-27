// Importa a biblioteca de autenticação do Google
const { OAuth2Client } = require("google-auth-library");

// Cria o cliente utilizando o Client ID do arquivo .env
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Função responsável pelo login com Google
async function loginGoogle(req, res) {

    // Confirma que o controller foi acionado
    console.log("CONTROLLER GOOGLE ACIONADO!");

    try {

        // Recebe o token enviado pelo frontend
        const { token } = req.body;

        // Verifica se o token foi informado
        if (!token) {
            return res.status(400).json({
                mensagem: "Token não informado!"
            });
        }

        // Verifica se o Client ID está configurado
        if (!process.env.GOOGLE_CLIENT_ID) {
            return res.status(500).json({
                mensagem: "Client ID não configurado!"
            });
        }

        // Verifica a autenticidade do token do Google
        // await aguarda o resultado da Promise
        const ticket = await client.verifyIdToken({

            // Token recebido do frontend
            idToken: token,

            // Identificação da nossa aplicação
            audience: process.env.GOOGLE_CLIENT_ID
        });

        // Extrai os dados do usuário autenticado
        const usuario = ticket.getPayload();

        // Exibe uma mensagem de sucesso no terminal
        console.log("Autenticação realizada com sucesso!");

        // Retorna os dados do usuário para o frontend
        return res.status(200).json({

            mensagem: "Autenticação realizada com sucesso!",

            usuario: {

                // Identificador único da conta Google
                id: usuario.sub,

                // Nome do usuário
                nome: usuario.name,

                // E-mail do usuário
                email: usuario.email,

                // Foto de perfil do usuário
                foto: usuario.picture
            }
        });

    } catch (erro) {

        // Exibe o tipo do erro sem expor o token
        console.error("Erro Google:", erro.name);

        // Retorna uma mensagem de erro ao frontend
        return res.status(401).json({
            mensagem: "Token inválido ou expirado!"
        });

    }

}

// Exporta a função para o arquivo authRoutes.js
module.exports = { loginGoogle };