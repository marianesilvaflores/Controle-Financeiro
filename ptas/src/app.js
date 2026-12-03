const express = require('express');
const cors = require('cors');
const autenticar = require('./middlewares/autenticar');
const formatoV1 = require('./middlewares/formatoV1');
const routesContas = require('./routes/contas');
const rotasUsuarios = require('./routes/usuarios');
const routesCategorias = require('./routes/categorias');
const routesRelatorios = require('./routes/relatorios');
const routesLancamentos = require('./routes/lancamentos');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use(express.json());

app.use('/contas', routesContas);
app.use('/lancamentos', routesLancamentos);
app.use('/usuarios', rotasUsuarios);
app.use('/categorias', autenticar, routesCategorias);
app.use('/relatorios', routesRelatorios);

const api = express.Router();
api.use(formatoV1);
api.use('/usuarios', rotasUsuarios);
api.use('/contas', routesContas);
api.use('/categorias', autenticar, routesCategorias);
api.use('/lancamentos', routesLancamentos);
api.use('/relatorios', routesRelatorios);
app.use('/api/v1', api);

app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API de controle financeiro pessoal',
    status: 'ok'
  });
});

module.exports = app;