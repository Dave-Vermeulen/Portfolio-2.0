import { describe, expect, it } from 'vitest';
import { compact, emailError, isBot, nameError, tooLong } from './validation.js';

describe('shared validation', () => {
  it('names: empty, short, long and link-like', () => {
    expect(nameError('')).toBe('Please enter your name.');
    expect(nameError('', 'First name')).toBe('Please enter your first name.');
    expect(nameError('A')).toMatch(/at least 2/);
    expect(nameError('x'.repeat(121))).toMatch(/too long/);
    expect(nameError('visit spam.com')).toMatch(/name only/);
    expect(nameError('J. R. Smith')).toBeUndefined();
  });

  it('emails', () => {
    expect(emailError(' ')).toBe('Email is required.');
    expect(emailError('nope')).toMatch(/valid/);
    expect(emailError(`${'a'.repeat(250)}@x.co`)).toMatch(/valid/);
    expect(emailError('a@b.co')).toBeUndefined();
  });

  it('helpers', () => {
    expect(tooLong('abc', 2, 'long')).toBe('long');
    expect(compact({ a: undefined, b: 'x', c: 'y' })).toEqual({ b: 'x', c: 'y' });
    expect(Object.keys(compact({ z: 'z', a: 'a' }))).toEqual(['z', 'a']);
    expect(isBot({ website: ' ' })).toBe(false);
  });
});
