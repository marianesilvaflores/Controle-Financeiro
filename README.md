# Controle Financeiro

## Sobre o projeto

API de controle financeiro pessoal desenvolvida com Node.js, Express e MongoDB.

O sistema permite gerenciar contas, categorias, receitas e despesas, além de consultar relatórios financeiros.

## Organização dos dados

- Usuários: pessoas que utilizam o sistema.
- Contas: onde o dinheiro fica, como carteira ou conta bancária.
- Categorias: classificam receitas e despesas.
- Lançamentos: registram as entradas e saídas de dinheiro.
- Sessões: armazenam os tokens de autenticação dos usuários.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Express
- MongoDB
- Docker
- Dotenv
- Git e GitHub

## Como executar

É necessário ter Node.js, npm e Docker instalados.

A API fica na pasta `ptas`. Todos os comandos abaixo devem ser executados dentro dela.

1. Execute `cd ptas` para entrar na pasta da API.
2. Execute `npm install` para instalar as dependências.
3. Copie `.env.example` para `.env`.
4. Execute `npm run dev` para iniciar o MongoDB e a API.
5. A API estará disponível em http://localhost:3000.

Para executar sem monitorar alterações, utilize `npm run db:up` e depois `npm start`.

O arquivo `ptas/requisicoes.http` tem exemplos de requisições, já com cadastro, login e o token.

## Usuários e login

| Método | Rota | Função |
|---|---|---|
| POST | /usuarios | Cadastrar usuário |
| POST | /usuarios/login | Fazer login e receber um token |

Para cadastrar um usuário, envie um JSON com:

- nome
- email
- senha de 8 a 128 caracteres

Para fazer login, envie email e senha.

O email não pode ser cadastrado duas vezes.
A senha é armazenada como hash e não aparece nas respostas.

## Autenticação

As rotas de contas, categorias, lançamentos e relatórios exigem o cabeçalho:

```http
Authorization: Bearer SEU_TOKEN
```

O token é recebido após o login e possui validade de oito horas.

## Contas

| Método | Rota | Função |
|---|---|---|
| GET | /contas | Listar contas |
| GET | /contas/:id | Consultar conta pelo ID |
| POST | /contas | Cadastrar conta |
| PATCH | /contas/:id | Atualizar conta |
| DELETE | /contas/:id | Excluir conta (somente se não tiver lançamentos) |

Para cadastrar uma conta, envie:

- nome: texto obrigatório.
- saldoInicialCentavos: número inteiro em centavos.

Exemplo: 10000 representa R$ 100,00.

Cada usuário só pode acessar e modificar suas próprias contas.

## Categorias

| Método | Rota | Função |
|---|---|---|
| GET | /categorias | Listar categorias |
| POST | /categorias | Cadastrar categoria |

Para cadastrar uma categoria, envie:

- nome: texto obrigatório.
- tipo: receita ou despesa.

Cada usuário possui suas próprias categorias.

## Lançamentos

| Método | Rota | Função |
|---|---|---|
| GET | /lancamentos | Listar lançamentos |
| GET | /lancamentos/:id | Consultar lançamento |
| POST | /lancamentos | Cadastrar lançamento |
| PATCH | /lancamentos/:id | Atualizar lançamento |
| DELETE | /lancamentos/:id | Excluir lançamento |

Exemplo do corpo de uma requisição de cadastro:

```json
{
  "descricao": "Compra no mercado",
  "tipo": "despesa",
  "valorCentavos": 1250,
  "data": "2026-11-26",
  "contaId": "id-da-conta",
  "categoriaId": "id-da-categoria"
}
```

Substitua os IDs pelos identificadores de uma conta e uma categoria cadastradas.

O valor deve ser um inteiro positivo em centavos.
A data deve ser válida e seguir o formato AAAA-MM-DD.
A categoria deve possuir o mesmo tipo do lançamento.

No PATCH, envie apenas os campos que deseja alterar.

## Relatórios

Todos os relatórios utilizam apenas os dados do usuário autenticado.

| Método | Rota | Função |
|---|---|---|
| GET | /relatorios | Verificar funcionamento |
| GET | /relatorios/saldo/:contaId | Consultar saldo da conta |
| GET | /relatorios/extrato | Consultar extrato por período |
| GET | /relatorios/categorias | Consultar despesas por categoria |
| GET | /relatorios/mensal | Consultar totais mensais |

Exemplo de consulta de extrato:

```http
GET /relatorios/extrato?inicio=2026-11-01&fim=2026-11-30
```

## Regras de negócio

- Não permitir o cadastro de emails duplicados.
- Validar os valores e as datas dos lançamentos.
- Garantir que o tipo do lançamento seja igual ao da categoria.
- Impedir o acesso aos dados de outros usuários.
- Calcular o saldo considerando o saldo inicial, as receitas e as despesas.
- Calcular os totais dos relatórios financeiros.

## Respostas da API

| Código | Significado |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Cadastro realizado |
| 204 | Exclusão realizada |
| 400 | Dados inválidos |
| 401 | Autenticação ausente, inválida ou expirada |
| 404 | Recurso não encontrado |
| 409 | Email já cadastrado ou conta com lançamentos |
| 500 | Erro interno do servidor |

## Estrutura MVC

O projeto segue o fluxo:

Routes -> Controllers -> Services -> Models

- Routes: definem os endpoints da API.
- Controllers: recebem as requisições e retornam as respostas.
- Services: executam as regras de negócio.
- Models: realizam as operações no MongoDB.

A conexão com o MongoDB fica em `ptas/src/config/mongodb.js`.

Todos os Models possuem as seguintes funções:

- inserir
- buscarTodas
- buscarPorId
- atualizar
- remover

Os relatórios utilizam os Models das entidades existentes, sem uma coleção própria.

## Armazenamento

Os dados são armazenados no MongoDB, utilizando o volume Docker `controle-financeiro-data`.

Reiniciar a API não apaga os registros.

### Comandos do Docker

- `npm run db:up`: inicia o MongoDB.
- `npm run db:down`: para o MongoDB.
- `npm run db:logs`: exibe os logs.
- `npm run db:reset`: remove o container e o volume de dados.

Atenção: o comando db:reset apaga os dados armazenados nesse volume.

## Testes automatizados

Com o MongoDB iniciado, execute dentro da pasta `ptas`:

```bash
npm test
```

Os testes utilizam o banco `controle_financeiro_testes` e removem somente os registros criados durante sua execução.

São testados:

- Cadastro de lançamentos.
- Consulta, atualização e exclusão.
- Validação dos dados.
- Isolamento por usuário.
- Bloqueio da exclusão de contas com lançamentos.
- Saldo por conta.
- Extrato por período.
- Relatórios por categoria e por mês.

## Projeto PTAC

O projeto de aplicações cliente está localizado na pasta `ptac4` e possui instruções próprias.