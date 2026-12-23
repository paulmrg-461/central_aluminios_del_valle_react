/** Domain puro del catálogo — contenido tipado y filtros sin React. */

export type ProductCategory = 'aluminum' | 'glass' | 'custom';

export interface Product {
  readonly id: number;
  readonly name: string;
  readonly category: ProductCategory;
  readonly description: string;
  readonly image: string;
  readonly features: readonly string[];
  readonly price: string;
}

export interface BlogPost {
  readonly id: number;
  readonly title: string;
  readonly excerpt: string;
  readonly content?: readonly string[];
  readonly image: string;
  readonly author: string;
  readonly date: string;
  readonly readTime: string;
}

export type ProjectCategory = 'residential' | 'commercial' | 'industrial';

export interface Project {
  readonly id: number;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly systems: string;
  readonly description: string;
  readonly image: string;
  readonly details: readonly string[];
}

export interface CatalogQuery {
  readonly text: string;
  readonly category: string;
}

export function filterProducts(products: readonly Product[], query: CatalogQuery): Product[] {
  const text = query.text.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = query.category === 'all' || product.category === query.category;
    const matchesText =
      text === '' ||
      product.name.toLowerCase().includes(text) ||
      product.description.toLowerCase().includes(text);
    return matchesCategory && matchesText;
  });
}

export function filterProjects(projects: readonly Project[], category: string): Project[] {
  return category === 'all' ? [...projects] : projects.filter((project) => project.category === category);
}

export function paginate<T>(items: readonly T[], page: number, pageSize: number): T[] {
  return items.slice(0, Math.max(page, 1) * pageSize);
}
