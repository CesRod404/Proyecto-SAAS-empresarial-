import axios, { type AxiosError } from 'axios';
import type { ApiErrorResponse } from '@nexobusiness/shared';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15_000,
});

export function extractApiErrorMessage(error: unknown, fallback = 'Ocurrió un error inesperado'): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    return axiosError.response?.data?.error?.message || axiosError.message || fallback;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}
