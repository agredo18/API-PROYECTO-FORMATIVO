// Rutas de Sedes - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerSedes,
    afaObtenerSedePorId,
    afaCrearSede,
    afaActualizarSede,
    afaEliminarSede
} from '../controllers/afa_sedes.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterSedes = express.Router();
afaRouterSedes.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Sedes
 *   description: Gestión de sedes por Andre Felipe Agredo
 */

afaRouterSedes.get('/', afaObtenerSedes);
afaRouterSedes.get('/:afa_id', afaObtenerSedePorId);
afaRouterSedes.post('/', afaCrearSede);
afaRouterSedes.put('/:afa_id', afaActualizarSede);
afaRouterSedes.delete('/:afa_id', afaEliminarSede);

export default afaRouterSedes;
