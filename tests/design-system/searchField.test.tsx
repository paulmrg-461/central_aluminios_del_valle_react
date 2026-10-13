import { afterEach, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { SearchField } from '../../src/design-system/molecules/SearchField';

const Probe = ({ onValueChange }: { onValueChange: (v: string) => void }) => {
  const [value, setValue] = useState('');
  return (
    <SearchField
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
};

describe('SearchField', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  const advance = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms);
    });

  it('debouncea el valor emitido en 300ms', () => {
    vi.useFakeTimers();
    const onValueChange = vi.fn();
    render(<Probe onValueChange={onValueChange} />);

    fireEvent.change(screen.getByLabelText('Buscar'), { target: { value: 'abc' } });

    expect(onValueChange).not.toHaveBeenCalled();
    advance(310);
    expect(onValueChange).toHaveBeenCalledWith('abc');
  });

  it('limpia el campo con el botón aria-label', () => {
    vi.useFakeTimers();
    const onValueChange = vi.fn();
    render(<Probe onValueChange={onValueChange} />);

    fireEvent.change(screen.getByLabelText('Buscar'), { target: { value: 'vidrio' } });
    advance(310);
    fireEvent.click(screen.getByLabelText('Limpiar búsqueda'));

    expect(screen.getByLabelText('Buscar')).toHaveValue('');
    advance(310);
    expect(onValueChange).toHaveBeenLastCalledWith('');
  });
});
