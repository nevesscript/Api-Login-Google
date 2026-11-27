// Seleciona o elemento que exibirá as mensagens
const mensagem = document.getElementById("mensagem");

// Função chamada automaticamente pelo Google após o login
async function loginGoogle(response) {

    // Recebe o token gerado pelo Google
    const token = response.credential;

    try {

        // Envia uma requisição para o nosso backend
        const resposta = await fetch(
            "http://localhost:3000/auth/google",
            {
                // Define o método da requisição
                method: "POST",

                // Informa que estamos enviando JSON
                headers: {
                    "Content-Type": "application/json"
                },

                // Transforma o objeto em uma string JSON
                body: JSON.stringify({
                    token: token
                })
            }
        );

        // Converte a resposta do backend em objeto JavaScript
        const dados = await resposta.json();

        // Verifica se a requisição falhou
        if (!resposta.ok) {
            mensagem.textContent = dados.mensagem;
            return;
        }

        // Exibe o nome do usuário autenticado
        mensagem.textContent = `Bem-vindo, ${dados.usuario.nome}!`;

        // Exibe os dados recebidos no console
        console.log(dados.usuario);

    } catch (erro) {

        // Captura erros de conexão
        mensagem.textContent = "Erro ao conectar com o servidor!";

    }
}