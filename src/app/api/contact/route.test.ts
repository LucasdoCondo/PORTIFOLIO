import { describe, it, expect, beforeEach } from 'vitest';
import { POST } from './route';

describe('POST /api/contact', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('deve retornar 400 quando campos obrigatórios faltam', async () => {
    const req = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: 'Lucas', email: '' }),
    });
    const res = await POST(req as Request);
    const body = await res.json();
    expect(res.status).toBe(400);
    expect(body.error).toBe('Todos os campos são obrigatórios.');
  });

  it('deve retornar 200 quando todos os campos estão preenchidos', async () => {
    const req = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Lucas do Condo',
        email: 'lucas@example.com',
        message: 'Olá, tudo bem?',
      }),
    });
    const res = await POST(req as Request);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.message).toBe('Mensagem enviada com sucesso!');
  });

  it('deve retornar 500 quando o body é inválido', async () => {
    const req = new Request('http://localhost/api/contact', {
      method: 'POST',
      body: 'não é json',
    });
    const res = await POST(req as Request);
    expect(res.status).toBe(500);
  });
});
