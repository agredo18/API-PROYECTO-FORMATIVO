// Rutas de Módulos - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerModulos,
    afaObtenerModuloPorId,
    afaCrearModulo,
    afaActualizarModulo,
    afaEliminarModulo
} from '../controllers/afa_modulos.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterModulos = express.Router();
afaRouterModulos.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Módulos
 *   description: Gestión de módulos por Andre Felipe Agredo
 */

afaRouterModulos.get('/', afaObtenerModulos);
afaRouterModulos.get('/:afa_id', afaObtenerModuloPorId);
afaRouterModulos.post('/', afaCrearModulo);
afaRouterModulos.put('/:afa_id', afaActualizarModulo);
afaRouterModulos.delete('/:afa_id', afaEliminarModulo);

export default afaRouterModulos;
