// Rutas de Servicios - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerServicios,
    afaObtenerServicioPorId,
    afaCrearServicio,
    afaActualizarServicio,
    afaEliminarServicio
} from '../controllers/afa_servicios.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterServicios = express.Router();
afaRouterServicios.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Servicios
 *   description: Gestión de servicios por Andre Felipe Agredo
 */

afaRouterServicios.get('/', afaObtenerServicios);
afaRouterServicios.get('/:afa_id', afaObtenerServicioPorId);
afaRouterServicios.post('/', afaCrearServicio);
afaRouterServicios.put('/:afa_id', afaActualizarServicio);
afaRouterServicios.delete('/:afa_id', afaEliminarServicio);

export default afaRouterServicios;
