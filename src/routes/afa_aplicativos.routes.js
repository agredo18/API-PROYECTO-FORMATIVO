// Rutas de Aplicativos - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerAplicativos,
    afaObtenerAplicativoPorId,
    afaCrearAplicativo,
    afaActualizarAplicativo,
    afaEliminarAplicativo
} from '../controllers/afa_aplicativos.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterAplicativos = express.Router();
afaRouterAplicativos.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Aplicativos
 *   description: Gestión de aplicativos por Andre Felipe Agredo
 */

afaRouterAplicativos.get('/', afaObtenerAplicativos);
afaRouterAplicativos.get('/:afa_id', afaObtenerAplicativoPorId);
afaRouterAplicativos.post('/', afaCrearAplicativo);
afaRouterAplicativos.put('/:afa_id', afaActualizarAplicativo);
afaRouterAplicativos.delete('/:afa_id', afaEliminarAplicativo);

export default afaRouterAplicativos;
