const auth = require('../../autenticacion');

module.exports = function chequearAuth(opciones = {}) {
  return function middleware(req, res, next) {
    try {
      auth.chequearToken.confirmarToken(req, opciones);
      return next();
    } catch (err) {
      return next(err);
    }
  };
};
