// Rutas de Programas - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerProgramas,
    afaObtenerProgramaPorId,
    afaCrearPrograma,
    afaActualizarPrograma,
    afaEliminarPrograma
} from '../controllers/afa_programas.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterProgramas = express.Router();
afaRouterProgramas.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Programas
 *   description: Gestión de programas académicos por Andre Felipe Agredo
 */

afaRouterProgramas.get('/', afaObtenerProgramas);
afaRouterProgramas.get('/:afa_id', afaObtenerProgramaPorId);
afaRouterProgramas.post('/', afaCrearPrograma);
afaRouterProgramas.put('/:afa_id', afaActualizarPrograma);
afaRouterProgramas.delete('/:afa_id', afaEliminarPrograma);

export default afaRouterProgramas;
