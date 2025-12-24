// Rutas de Centro de Formación - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerCentrosFormacion,
    afaObtenerCentroFormacionPorId,
    afaCrearCentroFormacion,
    afaActualizarCentroFormacion,
    afaEliminarCentroFormacion
} from '../controllers/afa_centro_formacion.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterCentros = express.Router();
afaRouterCentros.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Centros de Formación
 *   description: Gestión de centros de formación por Andre Felipe Agredo
 */

afaRouterCentros.get('/', afaObtenerCentrosFormacion);
afaRouterCentros.get('/:afa_id', afaObtenerCentroFormacionPorId);
afaRouterCentros.post('/', afaCrearCentroFormacion);
afaRouterCentros.put('/:afa_id', afaActualizarCentroFormacion);
afaRouterCentros.delete('/:afa_id', afaEliminarCentroFormacion);

export default afaRouterCentros;
