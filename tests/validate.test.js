import { describe, it, expect } from 'vitest';
import { validateCheckout } from '@/lib/validate';

const ok = { name: 'Микола', phone: '+380 67 123 45 67', email: 'm@ex.com', city: 'Київ' };

describe('validateCheckout', () => {
  it('приймає коректні дані', () => {
    expect(validateCheckout(ok)).toEqual({});
  });

  it('повертає помилки для порожніх і некоректних полів', () => {
    const errors = validateCheckout({ name: '', phone: '123', email: 'bad', city: '' });
    expect(Object.keys(errors).sort()).toEqual(['city', 'email', 'name', 'phone']);
  });
});
