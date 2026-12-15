import { describe, expect, it } from 'vitest';
import {
  buildPaginationMeta,
  paginationQuerySchema,
  PERMISSIONS,
  ROLE_DEFAULT_PERMISSIONS,
  ROLES,
} from './index.js';

describe('@nexobusiness/shared', () => {
  it('parses default pagination query values', () => {
    const parsed = paginationQuerySchema.parse({});
    expect(parsed).toEqual({
      page: 1,
      limit: 10,
      sortOrder: 'desc',
    });
  });

  it('rejects pagination limit above 100', () => {
    const result = paginationQuerySchema.safeParse({ limit: 500 });
    expect(result.success).toBe(false);
  });

  it('computes pagination metadata accurately', () => {
    expect(buildPaginationMeta(25, 2, 10)).toEqual({
      page: 2,
      limit: 10,
      total: 25,
      totalPages: 3,
      hasNextPage: true,
      hasPrevPage: true,
    });
  });

  it('ensures EMPLOYEE role does not have user management or platform permissions', () => {
    const employeePermissions = ROLE_DEFAULT_PERMISSIONS[ROLES.EMPLOYEE];
    expect(employeePermissions).not.toContain(PERMISSIONS.USERS_INVITE);
    expect(employeePermissions).not.toContain(PERMISSIONS.USERS_UPDATE_ROLE);
    expect(employeePermissions).not.toContain(PERMISSIONS.PLATFORM_COMPANIES_MANAGE);
  });

  it('ensures OWNER role does not have platform super admin permissions', () => {
    const ownerPermissions = ROLE_DEFAULT_PERMISSIONS[ROLES.OWNER];
    expect(ownerPermissions).not.toContain(PERMISSIONS.PLATFORM_COMPANIES_MANAGE);
    expect(ownerPermissions).toContain(PERMISSIONS.COMPANY_SETTINGS_UPDATE);
  });
});
