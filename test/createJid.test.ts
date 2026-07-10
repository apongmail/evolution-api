import { createJid } from '@utils/createJid';
import { describe, expect, it } from 'vitest';

describe('createJid', () => {
  it('returns jids that already carry a WhatsApp suffix unchanged', () => {
    expect(createJid('380671234567@s.whatsapp.net')).toBe('380671234567@s.whatsapp.net');
    expect(createJid('123456789-987654321@g.us')).toBe('123456789-987654321@g.us');
    expect(createJid('status@broadcast')).toBe('status@broadcast');
  });

  it('strips device suffixes like :1 before matching', () => {
    expect(createJid('380671234567:2@s.whatsapp.net')).toBe('380671234567@s.whatsapp.net');
  });

  it('normalizes phone numbers with formatting characters', () => {
    expect(createJid('+38 (067) 123 4567')).toBe('380671234567@s.whatsapp.net');
  });

  it('treats long numeric ids as group jids', () => {
    expect(createJid('123456789012345678')).toBe('123456789012345678@g.us');
  });

  it('drops the 9th digit for BR numbers with high DDD and joker digit', () => {
    // 55 + DDD 31 + 9 + 8-digit number → 9 removed
    expect(createJid('5531998765432')).toBe('553198765432@s.whatsapp.net');
    // DDD below 31 keeps the 9th digit
    expect(createJid('5521998765432')).toBe('5521998765432@s.whatsapp.net');
  });

  it('removes the extra digit from 13-digit MX/AR numbers', () => {
    expect(createJid('5211234567890')).toBe('521234567890@s.whatsapp.net');
    expect(createJid('5411234567890')).toBe('541234567890@s.whatsapp.net');
  });
});
