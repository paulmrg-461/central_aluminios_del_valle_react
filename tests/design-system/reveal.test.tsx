import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Reveal } from '../../src/design-system/atoms/Reveal';

describe('Reveal', () => {
  it('renderiza sus children', () => {
    render(
      <Reveal>
        <p>Contenido revelado</p>
      </Reveal>,
    );
    expect(screen.getByText('Contenido revelado')).toBeTruthy();
  });

  it('queda visible cuando no hay IntersectionObserver (jsdom)', () => {
    render(
      <Reveal>
        <p>Sin IO</p>
      </Reveal>,
    );
    const wrapper = screen.getByText('Sin IO').closest('div');
    expect(wrapper?.className).toContain('reveal');
    expect(wrapper?.className).toContain('is-visible');
  });

  it('aplica delay de transición cuando se indica', () => {
    render(
      <Reveal delayMs={120}>
        <p>Con delay</p>
      </Reveal>,
    );
    const wrapper = screen.getByText('Con delay').closest('div');
    expect(wrapper?.style.transitionDelay).toBe('120ms');
  });
});
