import express from 'express';
import cors from 'cors';
import { afaSwaggerSpec, swaggerUi } from './src/config/swagger.js';

import afaRouterAuth from './src/routes/afa_auth.routes.js';
import afaRouterUsuarios from './src/routes/afa_usuarios.routes.js';
import afaRouterPersonas from './src/routes/afa_personas.routes.js';
import afaRouterCursos from './src/routes/afa_cursos.routes.js';
import afaRouterRoles from './src/routes/afa_roles.routes.js';
import afaRouterAplicativos from './src/routes/afa_aplicativos.routes.js';
import afaRouterDepartamentos from './src/routes/afa_departamentos.routes.js';
import afaRouterMunicipios from './src/routes/afa_municipios.routes.js';
import afaRouterProgramas from './src/routes/afa_programas.routes.js';
import afaRouterAreas from './src/routes/afa_areas.routes.js';
import afaRouterMatriculas from './src/routes/afa_matriculas.routes.js';
import afaRouterCentros from './src/routes/afa_centro_formacion.routes.js';
import afaRouterSedes from './src/routes/afa_sedes.routes.js';
import afaRouterAmbientes from './src/routes/afa_ambientes.routes.js';
import afaRouterModulos from './src/routes/afa_modulos.routes.js';
import afaRouterServicios from './src/routes/afa_servicios.routes.js';
import afaRouterPermisos from './src/routes/afa_permisos.routes.js';

const afaApp = express();

afaApp.use(cors());
afaApp.use(express.json());
afaApp.use(express.urlencoded({ extended: true }));

afaApp.get('/', (req, res) => {
  res.json({
    afa_mensaje: 'API REST SENA - Andre Felipe Agredo',
    afa_version: '1.0.0',
    afa_autor: 'Andre Felipe Agredo',
    afa_documentacion: '/afa/docs',
    afa_endpoints: {
      afa_auth: '/afa/auth',
      afa_usuarios: '/afa/usuarios',
      afa_personas: '/afa/personas',
      afa_cursos: '/afa/cursos',
      afa_roles: '/afa/roles',
      afa_aplicativos: '/afa/aplicativos',
      afa_departamentos: '/afa/departamentos',
      afa_municipios: '/afa/municipios',
      afa_programas: '/afa/programas',
      afa_areas: '/afa/areas',
      afa_matriculas: '/afa/matriculas',
      afa_centros: '/afa/centros',
      afa_sedes: '/afa/sedes',
      afa_ambientes: '/afa/ambientes',
      afa_modulos: '/afa/modulos',
      afa_servicios: '/afa/servicios',
      afa_permisos: '/afa/permisos'
    }
  });
});

afaApp.use('/afa/docs', swaggerUi.serve, swaggerUi.setup(afaSwaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'API AFA - SENA Docs',
  customfavIcon: '/favicon.ico'
}));

afaApp.use('/afa/auth', afaRouterAuth);
afaApp.use('/afa/usuarios', afaRouterUsuarios);
afaApp.use('/afa/personas', afaRouterPersonas);
afaApp.use('/afa/cursos', afaRouterCursos);
afaApp.use('/afa/roles', afaRouterRoles);
afaApp.use('/afa/aplicativos', afaRouterAplicativos);
afaApp.use('/afa/departamentos', afaRouterDepartamentos);
afaApp.use('/afa/municipios', afaRouterMunicipios);
afaApp.use('/afa/programas', afaRouterProgramas);
afaApp.use('/afa/areas', afaRouterAreas);
afaApp.use('/afa/matriculas', afaRouterMatriculas);
afaApp.use('/afa/centros', afaRouterCentros);
afaApp.use('/afa/sedes', afaRouterSedes);
afaApp.use('/afa/ambientes', afaRouterAmbientes);
afaApp.use('/afa/modulos', afaRouterModulos);
afaApp.use('/afa/servicios', afaRouterServicios);
afaApp.use('/afa/permisos', afaRouterPermisos);

afaApp.use((req, res, next) => {
  res.status(404).json({
    afa_status: 'error',
    afa_mensaje: 'Endpoint no encontrado',
    afa_ruta_solicitada: req.originalUrl,
    afa_metodo: req.method,
    afa_documentacion: '/afa/docs'
  });
});

afaApp.use((error, req, res, next) => {
  console.error('Error AFA:', error);
  res.status(error.status || 500).json({
    afa_status: 'error',
    afa_mensaje: error.message || 'Error interno del servidor',
    afa_stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
  });
});

export default afaApp;