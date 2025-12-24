// Rutas de Permisos - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerPermisos,
    afaObtenerPermisoPorId,
    afaCrearPermiso,
    afaEliminarPermiso
} from '../controllers/afa_permisos.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterPermisos = express.Router();
afaRouterPermisos.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Permisos
 *   description: Gestión de permisos por Andre Felipe Agredo
 */

afaRouterPermisos.get('/', afaObtenerPermisos);
afaRouterPermisos.get('/:afa_id', afaObtenerPermisoPorId);
afaRouterPermisos.post('/', afaCrearPermiso);
afaRouterPermisos.delete('/:afa_id', afaEliminarPermiso);

export default afaRouterPermisos;
