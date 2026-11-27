# Login com Google

Projeto de estudo de autenticação com Google Identity Services, HTML, CSS, JavaScript e Node.js/Express. O backend verifica o ID token do Google e retorna os dados do usuário. Não implementa sessão persistente nem banco de dados.

## Como executar

1. Instale o Node.js e configure um OAuth Client ID do tipo Aplicativo Web no Google Cloud.
2. Copie `Backend/.env.example` para `Backend/.env` e preencha `GOOGLE_CLIENT_ID`.
3. Substitua `SEU_GOOGLE_CLIENT_ID` no `index.html` pelo mesmo Client ID (identificador público).
4. Cadastre a origem `http://localhost:5500` nas origens JavaScript autorizadas do cliente OAuth.
5. No terminal, execute:

```bash
cd Backend
npm ci
npm start
```

6. Em outro terminal, na raiz do projeto, execute `npx http-server . -p 5500` e abra http://localhost:5500/index.html. Use localhost, não 127.0.0.1, ou autorize também essa origem.

## API

- `GET /`: verifica se o servidor está funcionando.
- `POST /auth/google`: recebe `{ "token": "ID_TOKEN" }` e valida a credencial.

O GitHub armazena o código; o GitHub Pages não executa o backend Node.js. Para publicar o login funcional, hospede o backend separadamente e configure a URL da API e as origens autorizadas.
