// Rutas de Departamentos - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerDepartamentos,
    afaObtenerDepartamentoPorId,
    afaCrearDepartamento,
    afaActualizarDepartamento,
    afaEliminarDepartamento
} from '../controllers/afa_departamentos.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterDepartamentos = express.Router();
afaRouterDepartamentos.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Departamentos
 *   description: Gestión de departamentos por Andre Felipe Agredo
 */

afaRouterDepartamentos.get('/', afaObtenerDepartamentos);
afaRouterDepartamentos.get('/:afa_id', afaObtenerDepartamentoPorId);
afaRouterDepartamentos.post('/', afaCrearDepartamento);
afaRouterDepartamentos.put('/:afa_id', afaActualizarDepartamento);
afaRouterDepartamentos.delete('/:afa_id', afaEliminarDepartamento);

export default afaRouterDepartamentos;
