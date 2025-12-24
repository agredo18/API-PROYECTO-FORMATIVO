// Rutas de Áreas - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerAreas,
    afaObtenerAreaPorId,
    afaCrearArea,
    afaActualizarArea,
    afaEliminarArea
} from '../controllers/afa_areas.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterAreas = express.Router();
afaRouterAreas.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Áreas
 *   description: Gestión de áreas por Andre Felipe Agredo
 */

afaRouterAreas.get('/', afaObtenerAreas);
afaRouterAreas.get('/:afa_id', afaObtenerAreaPorId);
afaRouterAreas.post('/', afaCrearArea);
afaRouterAreas.put('/:afa_id', afaActualizarArea);
afaRouterAreas.delete('/:afa_id', afaEliminarArea);

export default afaRouterAreas;
