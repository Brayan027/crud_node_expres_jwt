const TABLA = 'autenticacion';
const bcrypt = require('bcrypt');

const auth = require('../../autenticacion');
const { createHttpError } = require('../../red/httpError');

module.exports = function (dbInyectada) {
  let db = dbInyectada;
  if (!db) {
    db = require('../../DB/mysql');
  }

  async function login(usuario, password) {
    const data = await db.query(TABLA, { usuario });

    if (!data || data.length === 0) {
      throw createHttpError(401, 'Usuario o password invalidos', 'INVALID_CREDENTIALS');
    }

    const usuarioDB = data[0];

    if (!usuarioDB.password || !password) {
      throw createHttpError(401, 'Usuario o password invalidos', 'INVALID_CREDENTIALS');
    }

    const resultado = await bcrypt.compare(password, usuarioDB.password);
    if (!resultado) {
      throw createHttpError(401, 'Usuario o password invalidos', 'INVALID_CREDENTIALS');
    }

    return auth.asignarToken({
      id: usuarioDB.id,
      usuario: usuarioDB.usuario,
    });
  }

  async function agregar(data) {
    const authData = {
      id: data.id,
    };

    if (data.usuario) {
      authData.usuario = data.usuario;
    }

    if (data.password) {
      authData.password = await bcrypt.hash(String(data.password), 10);
    }

    return db.agregar(TABLA, authData);
  }

  return {
    agregar,
    login,
  };
};
