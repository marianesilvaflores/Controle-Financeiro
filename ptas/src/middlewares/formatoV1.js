const TIPOS = {
  400: 'validation',
  401: 'unauthorized',
  404: 'not_found',
  409: 'conflict',
};

function formatoV1(req, res, next) {
  const original = res.json.bind(res);

  res.json = (corpo) => {
    // listas viram { data, meta }
    if (Array.isArray(corpo)) {
      return original({ data: corpo, meta: { total: corpo.length } });
    }
    // erros viram { type, message }
    if (res.statusCode >= 400 && corpo && corpo.erro) {
      return original({
        type: TIPOS[res.statusCode] || 'internal',
        message: corpo.erro,
      });
    }
    return original(corpo);
  };

  next();
}

module.exports = formatoV1;