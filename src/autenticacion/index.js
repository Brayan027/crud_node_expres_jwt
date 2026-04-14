const jwt = require('jsonwebtoken');
const config = require('../config');
const { createHttpError } = require('../red/httpError');

const secret = config.jwt.secret;
const expiresIn = config.jwt.expiresIn;

function asignarToken(data) {
  if (!secret) {
    throw createHttpError(500, 'JWT secret no configurado', 'JWT_SECRET_MISSING');
  }

  return jwt.sign(data, secret, { expiresIn });
}

function verificarToken(token) {
  if (!token) {
    throw createHttpError(401, 'No hay token', 'TOKEN_MISSING');
  }

  try {
    return jwt.verify(token, secret);
  } catch (err) {
    throw createHttpError(401, 'Token invalido o expirado', 'TOKEN_INVALID');
  }
}

function obtenerToken(autorizacion) {
  if (!autorizacion) {
    throw createHttpError(401, 'No hay token', 'TOKEN_MISSING');
  }

  const [scheme, token] = autorizacion.split(' ');
  if (scheme !== 'Bearer' || !token) {
    throw createHttpError(401, 'Formato de token invalido', 'TOKEN_BAD_FORMAT');
  }

  return token;
}

function decodificarCabecera(req) {
  const autorizacion = req.headers.authorization || '';
  const token = obtenerToken(autorizacion);
  const decodificado = verificarToken(token);

  req.user = decodificado;
  return decodificado;
}

const chequearToken = {
  confirmarToken(req, opciones = {}) {
    const decodificado = decodificarCabecera(req);

    const sameUserField = opciones.sameUserField || 'id';
    const requestUserId = req.body && req.body[sameUserField];

    if (requestUserId && String(decodificado.id) !== String(requestUserId)) {
      throw createHttpError(403, 'No puedes hacer esto', 'FORBIDDEN_ACTION');
    }

    return decodificado;
  },
};

module.exports = {
  asignarToken,
  verificarToken,
  chequearToken,
  decodificarCabecera,
};
