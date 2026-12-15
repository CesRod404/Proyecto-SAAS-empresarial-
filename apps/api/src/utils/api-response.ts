import type { Response } from 'express';
import type { ApiSuccessResponse, PaginationMeta } from '@nexobusiness/shared';

export function sendSuccess<T>(
  res: Response,
  data: T,
  options?: { statusCode?: number; message?: string; meta?: PaginationMeta },
): Response<ApiSuccessResponse<T>> {
  const statusCode = options?.statusCode ?? 200;
  const payload: ApiSuccessResponse<T> = {
    success: true,
    data,
    ...(options?.message ? { message: options.message } : {}),
    ...(options?.meta ? { meta: options.meta } : {}),
  };
  return res.status(statusCode).json(payload);
}
