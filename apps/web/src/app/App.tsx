import { useQuery } from '@tanstack/react-query';
import { Building2, CheckCircle2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import type { ApiSuccessResponse } from '@nexobusiness/shared';
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, Skeleton } from '@/components/ui';
import { apiClient } from '@/services/api-client';

interface HealthPayload {
  service: string;
  status: string;
  timestamp: string;
  uptimeSeconds: number;
}

export function App() {
  const healthQuery = useQuery({
    queryKey: ['system', 'health'],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiSuccessResponse<HealthPayload>>('/health');
      return data.data;
    },
    retry: false,
  });

  return (
    <div className="min-h-screen bg-surface-bg text-ink-primary">
      <header className="border-b border-surface-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white shadow-sm">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-navy">NexoBusiness</span>
              <p className="text-xs text-ink-secondary">Enterprise Multi-Tenant SaaS Platform</p>
            </div>
          </div>
          <Badge variant="navy">Fase 1 — Arquitectura &amp; Base</Badge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-10">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-ink-primary">
            Infraestructura base lista para desarrollo por fases
          </h1>
          <p className="max-w-2xl text-sm text-ink-secondary">
            Monorepo configurado con React, TypeScript, Tailwind CSS, Express, Zod y sistema de
            diseño corporativo NexoBusiness.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  Estado del Backend API
                </CardTitle>
                {healthQuery.isLoading ? (
                  <Skeleton className="h-5 w-16 rounded-full" />
                ) : healthQuery.isSuccess ? (
                  <Badge variant="success">Conectado</Badge>
                ) : (
                  <Badge variant="warning">Offline</Badge>
                )}
              </div>
              <CardDescription>Verificación contra GET /api/health</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-ink-secondary">
              {healthQuery.isLoading ? (
                <Skeleton className="h-4 w-40" />
              ) : healthQuery.isSuccess ? (
                <span className="flex items-center gap-2 text-ink-primary">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {healthQuery.data.service} ({healthQuery.data.status})
                </span>
              ) : (
                <span>Inicia la API con `npm run dev:api` para verificar conexión local.</span>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-navy" />
                Arquitectura Monorepo
              </CardTitle>
              <CardDescription>Workspaces estrictamente tipados</CardDescription>
            </CardHeader>
            <CardContent className="space-y-1 text-sm text-ink-secondary">
              <p>• `apps/web` — React + Vite + Tailwind</p>
              <p>• `apps/api` — Express + Prisma + Swagger</p>
              <p>• `packages/shared` — RBAC, estados y Zod</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                Sistema de Diseño
              </CardTitle>
              <CardDescription>Identidad visual NexoBusiness</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-surface-border px-2 py-1 text-xs">
                <span className="h-3 w-3 rounded-full bg-navy" /> #172554
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-surface-border px-2 py-1 text-xs">
                <span className="h-3 w-3 rounded-full bg-navy-secondary" /> #1E3A5F
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-surface-border px-2 py-1 text-xs">
                <span className="h-3 w-3 rounded-full bg-emerald-500" /> #10B981
              </span>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
