const express = require('express');
const respuestas = require('../../red/respuestas');
const controlador = require('./index');
const seguridad = require('./seguridad');

const router = express.Router();

router.get('/', todos);
router.get('/:id', uno);
router.post('/', seguridad(), agregar);
router.put('/', seguridad(), eliminar);

async function todos(req, res, next) {
  try {
    const items = await controlador.todos();
    respuestas.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
}

async function uno(req, res, next) {
  try {
    const items = await controlador.uno(req.params.id);
    respuestas.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
}

async function agregar(req, res, next) {
  try {
    await controlador.agregar(req.body);
    const mensaje = req.body.id == 0 ? 'Item guardado con exito' : 'Item actualizado con exito';
    respuestas.success(req, res, mensaje, 201);
  } catch (err) {
    next(err);
  }
}

async function eliminar(req, res, next) {
  try {
    await controlador.eliminar(req.body);
    respuestas.success(req, res, 'Item eliminado con exito', 200);
  } catch (err) {
    next(err);
  }
}

module.exports = router;
