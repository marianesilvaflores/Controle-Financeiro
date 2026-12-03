# Controle Financeiro (PTAC4)

**Tema do app:** Controle Financeiro. O app gerencia **lançamentos** (receitas e despesas) e usa o recurso `/lancamentos` da API Express.

## Onde fica este trabalho

Este trabalho (PTAC4, individual) está na pasta `ptac4/` do repositório do grupo do PTAS3. A API do PTAS3 está na pasta `ptas/`.

## Opção de API usada

**Opção A:** API Express.

A API do grupo (PTAS3) está em `ptas/src/` e guarda os dados no **MongoDB**. Para o PTAC4 ela recebeu:

- a rota `PUT` de lançamentos (além de GET, POST, PATCH e DELETE);
- CORS liberado para `http://localhost:5173`;
- todas as rotas em `/api/v1`;
- listas no formato `{ data, meta }` e erros no formato `{ type, message }`.

**Base URL:** `/api/v1`. Em desenvolvimento, o Vite redireciona `/api` para `http://localhost:3000`, então o navegador não tem problema de CORS.

**Autenticação:** `POST /usuarios/login` devolve um token. As demais rotas exigem `Authorization: Bearer <token>`.

### Campos de um lançamento

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | texto (UUID) | gerado pela API |
| `descricao` | texto | obrigatório |
| `valorCentavos` | inteiro | maior que zero. Ex.: `2550` = R$ 25,50 |
| `tipo` | texto | `"receita"` ou `"despesa"` |
| `data` | texto | formato `AAAA-MM-DD` |
| `contaId` | texto (UUID) | conta do usuário |
| `categoriaId` | texto (UUID) | categoria do mesmo tipo do lançamento |
| `usuarioId` | texto (UUID) | definido pela API a partir do token |

O app mostra e recebe o valor em reais (`25,50`) e converte para centavos antes de enviar.

### Rotas usadas pelo app

| Método | Rota | Função |
|---|---|---|
| POST | `/usuarios` | Cadastrar usuário |
| POST | `/usuarios/login` | Login (devolve o token) |
| GET / POST | `/contas` | Listar / criar contas |
| GET / POST | `/categorias` | Listar / criar categorias |
| GET | `/lancamentos` | Listar lançamentos |
| POST | `/lancamentos` | Cadastrar lançamento |
| PUT | `/lancamentos/:id` | Editar lançamento |
| DELETE | `/lancamentos/:id` | Excluir lançamento |

## Como rodar

São necessários Node.js, npm e Docker (para o MongoDB), e dois terminais, a partir da raiz do repositório.

**1. API** (porta 3000):

    cd ptas
    npm install
    cp .env.example .env
    npm run dev

O `npm run dev` inicia o MongoDB pelo Docker e depois a API.

**2. Cliente** (porta 5173):

    cd ptac4/client
    npm install
    npm run dev

Abra `http://localhost:5173`.

Na primeira vez, crie um usuário na tela de login e use o botão "Criar conta e categorias padrão" para começar. Os dados ficam salvos no MongoDB (volume Docker `controle-financeiro-data`), então reiniciar a API não apaga nada.

## Como rodar os testes

    cd ptac4/client
    npm test

Há testes de funções (Vitest) e de componentes (Testing Library), nos arquivos `.test.js` e `.test.jsx` dentro de `client/src`.

## Estrutura

    ptac4/
      client/src/
        api.js                  único arquivo que usa fetch
        App.jsx                 login ou painel
        components/             Login, Painel, FormLancamento, CartaoLancamento,
                                ListaLancamentos, BuscaLancamentos
        utils/                  funções puras (formatos, validação, busca)
    ptas/                       API (Express + MongoDB), usada pelo cliente
      src/ app.js, routes/, controllers/, services/, models/, middlewares/

## NoSQL vs SQL

Exemplo de documento devolvido pela API em `POST /lancamentos`:

```json
{
  "id": "3f1c2b8e-5a47-4d0e-9b6a-8c2d1e7f4a90",
  "usuarioId": "b7d9e0a4-2c61-4f3b-8a15-6e9c0d3f7b21",
  "descricao": "Almoço",
  "valorCentavos": 2550,
  "tipo": "despesa",
  "data": "2026-11-24",
  "contaId": "9a4e6c2d-1b83-4e75-a0f9-5d7c3b1e8a62",
  "categoriaId": "c5f8a1d3-7e29-4b64-9d0a-2f6b8e4c1a73"
}
```

No MongoDB (NoSQL), os dados são guardados como **documentos**: objetos parecidos com JSON, como o de cima, que podem ter campos diferentes de um documento para outro. Os documentos ficam agrupados em **coleções**. A coleção `lancamentos` seria o equivalente a uma tabela do SQL, mas sem colunas fixas, e cada documento seria o equivalente a uma linha. Neste projeto a API guarda os dados no MongoDB, cada um em sua coleção (`usuarios`, `contas`, `categorias`, `lancamentos` e `sessoes`).

Sobre os ids: no MongoDB o `_id` é um **ObjectId**, um texto de 24 caracteres hexadecimais (como `672a1f9c8e4b3d2a1c0b9e77`) gerado pelo banco. No SQL e no JSONPlaceholder o `id` costuma ser um **número** que cresce de 1 em 1 (1, 2, 3...). Esta API usa **UUID** (texto de 36 caracteres, gerado por `crypto.randomUUID()`): como o ObjectId, é um texto único e difícil de adivinhar, e não é sequencial como o número do SQL. Por isso o front-end sempre trata o `id` como **texto**.

## O que foi feito neste trabalho (PTAC4)

Por @analiviarodriguess:

- Todo o **front-end** (`ptac4/client`): login, painel, formulário de cadastro e edição, lista, busca, validação e o helper `src/api.js`.
- Os **testes** do front-end.
- Na API (`ptas/src`): rota `PUT` de lançamentos, CORS, prefixo `/api/v1` e formatos `{ data, meta }` e `{ type, message }`.
