// Rutas de Municipios  Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerMunicipios,
    afaObtenerMunicipioPorId,
    afaCrearMunicipio,
    afaActualizarMunicipio,
    afaEliminarMunicipio
} from '../controllers/afa_municipios.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterMunicipios = express.Router();
afaRouterMunicipios.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Municipios
 *   description: Gestión de municipios por Andre Felipe Agredo
 */

afaRouterMunicipios.get('/', afaObtenerMunicipios);
afaRouterMunicipios.get('/:afa_id', afaObtenerMunicipioPorId);
afaRouterMunicipios.post('/', afaCrearMunicipio);
afaRouterMunicipios.put('/:afa_id', afaActualizarMunicipio);
afaRouterMunicipios.delete('/:afa_id', afaEliminarMunicipio);

export default afaRouterMunicipios;
