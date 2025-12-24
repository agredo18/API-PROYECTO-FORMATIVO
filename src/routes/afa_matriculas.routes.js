// Rutas de Matrículas - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerMatriculas,
    afaObtenerMatriculaPorId,
    afaCrearMatricula,
    afaEliminarMatricula
} from '../controllers/afa_matriculas.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterMatriculas = express.Router();
afaRouterMatriculas.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Matrículas
 *   description: Gestión de matrículas por Andre Felipe Agredo
 */

afaRouterMatriculas.get('/', afaObtenerMatriculas);
afaRouterMatriculas.get('/:afa_id', afaObtenerMatriculaPorId);
afaRouterMatriculas.post('/', afaCrearMatricula);
afaRouterMatriculas.delete('/:afa_id', afaEliminarMatricula);

export default afaRouterMatriculas;
