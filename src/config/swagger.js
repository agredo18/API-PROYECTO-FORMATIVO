// Configuración de Swagger para documentación API
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const afaSwaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API REST AFA - Sistema SENA',
      version: '1.0.0',
      description: 'API REST desarrollada por Andre Felipe Agredo para el sistema de gestión SENA con autenticación JWT',
      contact: {
        name: 'Andre Felipe Agredo',
        email: 'afa@sena.edu.co',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo AFA',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Ingrese el token JWT obtenido en /afa/auth/login',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.js'], // Archivos con anotaciones Swagger
};

const afaSwaggerSpec = swaggerJsdoc(afaSwaggerOptions);

export { afaSwaggerSpec, swaggerUi };