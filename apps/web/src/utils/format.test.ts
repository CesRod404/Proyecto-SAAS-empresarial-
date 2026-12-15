import { describe, expect, it } from 'vitest';
import { cn } from './cn.ts';
import { formatCurrency, formatNumber } from './format.ts';

describe('frontend utilities', () => {
  it('merges tailwind utility classes without duplicates', () => {
    const isHidden = false;
    expect(cn('px-2 py-1', 'px-4', isHidden && 'hidden')).toBe('py-1 px-4');
  });

  it('formats MXN currency cleanly', () => {
    const formatted = formatCurrency(12500.5, 'MXN', 'es-MX');
    expect(formatted).toContain('12,500.50');
  });

  it('formats numbers with locale separators', () => {
    expect(formatNumber(4820, 'es-MX')).toBe('4,820');
  });
});
