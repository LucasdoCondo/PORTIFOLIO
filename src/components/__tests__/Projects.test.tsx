import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';

// Mock do FigmaReveal para evitar dependência de path alias no vitest
vi.mock('@/components/FigmaReveal', () => ({
  default: ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  ),
}));

import Projects from '../Projects';

describe('Projects', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza todos os projetos com links válidos', () => {
    render(<Projects />);
    const links = screen.getAllByRole('link', { name: /GitHub/i });
    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      const href = link.getAttribute('href');
      expect(href).toMatch(/^https:\/\/github\.com\/LucasdoCondo\//);
      expect(href).not.toContain('midia-visual-studio');
      expect(href).not.toContain('/han');
    }
  });

  it('exibe o projeto ZecHub como destaque', () => {
    render(<Projects />);
    const zecHub = screen.getByText('ZecHub');
    expect(zecHub).toBeDefined();
    expect(document.body.contains(zecHub)).toBe(true);
  });

  it('exibe o projeto ROTINA com link correto', () => {
    render(<Projects />);
    const rotina = screen.getByText(/ROTINA/i);
    expect(rotina).toBeDefined();
    const rotinaLink = rotina.closest('article')?.querySelector('a');
    expect(rotinaLink?.getAttribute('href')).toBe(
      'https://github.com/LucasdoCondo/ROTINA'
    );
  });
});
