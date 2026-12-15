import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env.js';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'NexoBusiness Enterprise Multi-Tenant SaaS API',
      version: '1.0.0',
      description:
        'REST API documentation for NexoBusiness — Multi-tenant enterprise operations platform with strict tenant isolation, RBAC, and transactional inventory/sales management.',
    },
    servers: [
      {
        url: `http://localhost:${env.API_PORT}${env.API_PREFIX}`,
        description: 'Local development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/routes/*.ts', './src/modules/**/*.routes.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
