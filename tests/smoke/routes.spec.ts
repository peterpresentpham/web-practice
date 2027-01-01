import { expect, test } from '@playwright/test';

const ROUTES = [
  '/animation/1',
  '/animation/2',
  '/animation/3',
  '/animation-3d',
  '/animation-circle/1',
  '/animation-gooey/1',
  '/animation-grid/1',
  '/animation-bounce/1',
  '/animation-clock/1',
  '/animation-drop-animation/1',
  '/ant-design',
  '/shadcn-ui',
  '/charts',
  '/charts/e-chart',
  '/charts/bubble',
  '/charts/bubble?type=amChart',
  '/charts/bubble?type=d3-venn',
  '/utils',
  '/utils/date-picker',
  '/utils/selector',
  '/utils/carousel',
  '/utils/colorful-box',
  '/utils/glowing-card',
  '/config',
  '/academy',
  '/academy/transition-delay',
  '/academy/animation-scroll',
  '/academy/horizontal-scroll',
  '/academy/horizontal-scroll-animation',
  '/academy/position-preserve',
  '/academy/flex-layout',
  '/academy/react-core',
  '/mobx',
  '/zustand',
  '/no-page',
];

for (const route of ROUTES) {
  test(`${route} renders without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(route);

    await expect(page.locator('#root')).not.toBeEmpty();
    expect(new URL(page.url()).pathname).toBe(route.split('?')[0]);
    expect(errors).toEqual([]);
  });
}
