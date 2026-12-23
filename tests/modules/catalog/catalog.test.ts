import { describe, expect, it } from 'vitest';
import { filterProducts, filterProjects, paginate, type Product, type Project } from '../../../src/modules/catalog/domain/catalog';
import { PRODUCTS, PROJECTS } from '../../../src/modules/catalog/domain/data';

const products: readonly Product[] = [
  { id: 1, name: 'Ventana Corredera', category: 'aluminum', description: 'Aluminio natural', image: '', features: [], price: '$0' },
  { id: 2, name: 'Puerta Blinda', category: 'glass', description: 'Vidrio templado', image: '', features: [], price: '$0' },
];

const projects: readonly Project[] = [
  { id: 1, title: 'Fachada comercial', category: 'commercial', systems: 'Sistema 8025', description: '', image: '', details: [] },
  { id: 2, title: 'Ventanería residencial', category: 'residential', systems: 'Sistema 5020', description: '', image: '', details: [] },
];

describe('catalog: filterProducts', () => {
  it('filtra por categoría', () => {
    expect(filterProducts(products, { text: '', category: 'aluminum' }).map((p) => p.id)).toEqual([1]);
  });

  it('filtra por texto en nombre o descripción (case-insensitive)', () => {
    expect(filterProducts(products, { text: 'TEMPLADO', category: 'all' }).map((p) => p.id)).toEqual([2]);
  });

  it("categoría 'all' con texto vacío devuelve todo", () => {
    expect(filterProducts(products, { text: '', category: 'all' })).toHaveLength(2);
  });

  it('sin coincidencias devuelve vacío (estado Empty)', () => {
    expect(filterProducts(products, { text: 'inexistente', category: 'all' })).toEqual([]);
  });
});

describe('catalog: filterProjects', () => {
  it("filtra por categoría o devuelve todo con 'all'", () => {
    expect(filterProjects(projects, 'residential').map((p) => p.id)).toEqual([2]);
    expect(filterProjects(projects, 'all')).toHaveLength(2);
  });
});

describe('catalog: paginate', () => {
  it('crece con la página ("cargar más")', () => {
    expect(paginate([1, 2, 3, 4, 5], 1, 2)).toEqual([1, 2]);
    expect(paginate([1, 2, 3, 4, 5], 2, 2)).toEqual([1, 2, 3, 4]);
  });

  it('página inválida no devuelve menos que la primera', () => {
    expect(paginate([1, 2, 3], 0, 2)).toEqual([1, 2]);
  });
});

describe('contenido de datos', () => {
  it('PRODUCTS y PROJECTS no están vacíos', () => {
    expect(PRODUCTS.length).toBeGreaterThan(0);
    expect(PROJECTS.length).toBeGreaterThan(0);
  });
});
