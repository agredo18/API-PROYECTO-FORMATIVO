// Rutas de Ambientes - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerAmbientes,
    afaObtenerAmbientePorId,
    afaCrearAmbiente,
    afaActualizarAmbiente,
    afaEliminarAmbiente
} from '../controllers/afa_ambientes.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterAmbientes = express.Router();
afaRouterAmbientes.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Ambientes
 *   description: Gestión de ambientes por Andre Felipe Agredo
 */

afaRouterAmbientes.get('/', afaObtenerAmbientes);
afaRouterAmbientes.get('/:afa_id', afaObtenerAmbientePorId);
afaRouterAmbientes.post('/', afaCrearAmbiente);
afaRouterAmbientes.put('/:afa_id', afaActualizarAmbiente);
afaRouterAmbientes.delete('/:afa_id', afaEliminarAmbiente);

export default afaRouterAmbientes;
