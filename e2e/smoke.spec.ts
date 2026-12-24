import { test, expect } from '@playwright/test';

const PAGES: ReadonlyArray<{ path: string; heading: string | RegExp; titlePart: string }> = [
  {
    path: '/',
    heading: /Perfiles de aluminio y vidrio con stock real en Cali|Sistemas 5020, 744, 8025, 7038 y 4215|Despachos desde El Porvenir, Cali/,
    titlePart: 'Central de Aluminios del Valle',
  },
  { path: '/products', heading: 'Nuestros Productos', titlePart: 'Sistemas y productos de aluminio y vidrio' },
  { path: '/inventory', heading: 'Inventario', titlePart: 'Inventario de perfiles de aluminio' },
  { path: '/about', heading: 'Sobre Nosotros', titlePart: 'Nosotros' },
  { path: '/portfolio', heading: 'Aplicaciones y sistemas', titlePart: 'Aplicaciones de aluminio y vidrio' },
  { path: '/blog', heading: 'Blog y Recursos', titlePart: 'Guías técnicas' },
  { path: '/contact', heading: 'Contáctanos', titlePart: 'Contacto y cotizaciones' },
  { path: '/perfiles-aluminio-cali', heading: 'Perfiles de aluminio en Cali: sistemas 5020, 744, 8025 y más', titlePart: 'Perfiles de aluminio en Cali' },
  { path: '/aluminio-el-porvenir-cali', heading: 'Distribuidor de aluminio y vidrio en El Porvenir, Cali', titlePart: 'Distribuidor de aluminio y vidrio en El Porvenir' },
  { path: '/privacy', heading: 'Aviso de Privacidad', titlePart: 'Aviso de Privacidad' },
];

for (const page of PAGES) {
  test(`ruta ${page.path} renderiza con título y h1 correctos`, async ({ page: browserPage }) => {
    await browserPage.goto(page.path);
    await expect(browserPage.getByRole('heading', { level: 1, name: page.heading })).toBeVisible();
    await expect(browserPage).toHaveTitle(new RegExp(page.titlePart));
  });
}

test('ruta desconocida muestra la página 404', async ({ page }) => {
  await page.goto('/esto-no-existe');
  await expect(page.getByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeVisible();
});

test('desde el blog se abre una entrada y el título se actualiza', async ({ page }) => {
  await page.goto('/blog');
  await page.getByRole('link', { name: /Cómo elegir el sistema de perfiles de aluminio/ }).click();
  await expect(page).toHaveURL(/\/blog\/1$/);
  await expect(page.getByRole('heading', { level: 1, name: /Cómo elegir el sistema de perfiles de aluminio/ })).toBeVisible();
  await expect(page).toHaveTitle(/Cómo elegir el sistema de perfiles de aluminio/);
});

test('desde las aplicaciones se abre un detalle', async ({ page }) => {
  await page.goto('/portfolio');
  await page.getByRole('link', { name: /Ver Detalles/ }).first().click();
  await expect(page).toHaveURL(/\/portfolio\/\d+$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('entrada de blog inexistente muestra estado vacío', async ({ page }) => {
  await page.goto('/blog/999');
  await expect(page.getByRole('heading', { name: 'Entrada no encontrada' })).toBeVisible();
});

test('búsqueda desde el hero lleva al inventario filtrado', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Buscar referencia en el inventario' }).fill('T244');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await expect(page).toHaveURL(/\/inventory\?q=T244$/);
  await expect(page.getByLabel('Buscar productos del inventario')).toHaveValue('T244');
});

test('filtros de inventario se reflejan en la URL', async ({ page }) => {
  await page.goto('/inventory');
  await page.getByRole('button', { name: 'Sistema 5020' }).click();
  await expect(page).toHaveURL(/\/inventory\?family=5020$/);
  await page.getByRole('button', { name: 'Stock bajo' }).click();
  await expect(page).toHaveURL(/\/inventory\?stock=low&family=5020$/);
});

test('agregar al inventario muestra contador en el header', async ({ page }) => {
  await page.goto('/inventory?family=5020');
  await page.locator('table').getByRole('button', { name: /Agregar CABEZAL 5020 NAT a la cotización/ }).click();
  await expect(page.getByRole('link', { name: /Inventario \d/ }).first()).toContainText('1');
});

test('formulario de contacto sin backend abre WhatsApp y confirma', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel(/Nombre Completo/).fill('Persona de Prueba');
  await page.getByLabel('Email').fill('prueba@example.com');
  await page.getByLabel('Asunto').selectOption('cotizacion');
  await page.getByLabel('Mensaje').fill('Mensaje de prueba automatizado.');
  await page.getByRole('button', { name: /Enviar por WhatsApp/ }).click();
  await expect(page.getByText('Abriendo WhatsApp con tu mensaje')).toBeVisible();
});
