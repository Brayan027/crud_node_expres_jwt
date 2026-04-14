const respuestas = require('./respuestas');

function errors(err, req, res, next) {
  const status = Number(err.statusCode) || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = status >= 500 ? 'Error interno' : (err.message || 'Error');

  if (status >= 500) {
    console.error('[error]', err);
  }

  respuestas.error(req, res, { message, code }, status);
}

module.exports = errors;
