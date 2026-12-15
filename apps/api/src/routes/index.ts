import { Router } from 'express';
import { sendSuccess } from '../utils/api-response.js';

export const apiRouter = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Service health check
 *     tags: [System]
 *     responses:
 *       200:
 *         description: API service is healthy and running
 */
apiRouter.get('/health', (_req, res) => {
  sendSuccess(res, {
    service: 'nexobusiness-api',
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
  });
});
