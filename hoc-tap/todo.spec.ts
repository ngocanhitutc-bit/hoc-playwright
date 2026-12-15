import { test, expect } from '@playwright/test';

test('thêm 2 việc và hoàn thành 1 việc', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  const oNhap = page.getByRole('textbox',{ name: 'What needs to be done?' });
  await oNhap.fill('Mua sữa');
  await oNhap.press('Enter');
  await oNhap.fill('Học plawright');
  await oNhap.press('Enter');
  await page.getByRole('listitem').filter({hasText: 'Học plawright'}).click();
  await expect(page.getByTestId('todo-item')).toHaveCount(2);
  await page.getByRole('listitem').filter({ hasText: 'Mua sữa' }).getByLabel('Toggle Todo').check();
  await expect(page.getByText('1 item left')).toBeVisible();

  
});

test('xóa 1 việc', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  const oNhap = page.getByRole('textbox',{ name: 'What needs to be done?' });
  await oNhap.fill('Mua sữa');
  await oNhap.press('Enter');

  await oNhap.fill('Mua sữa tươi');
  await oNhap.press('Enter');

  await oNhap.fill('Học plawright');
  await oNhap.press('Enter');
  
//  const row = page.getByTestId('todo-item').filter({
//   has: page.getByText('Mua sữa', { exact: true })
// });

 const row = page.getByRole('listitem').filter({
  has: page.getByText('Mua sữa', { exact: true })
});
 await row.hover();
 await row.getByRole('button', { name: 'Delete' }).click();

 await expect(row).toHaveCount(0); 
 await expect(page.getByTestId('todo-item')).toHaveCount(2);
await expect(page.getByText('Mua sữa tươi', { exact: true })).toBeVisible();
});



test('Test 3, bộ lọc', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
 const oNhap = page.getByRole('textbox',{ name: 'What needs to be done?' });
  await oNhap.fill('Mua sữa');
  await oNhap.press('Enter');
  await oNhap.fill('Học plawright');
  await oNhap.press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'Mua sữa' }).getByLabel('Toggle Todo').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('todo-item')).toHaveText(['Học plawright']);
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page.getByTestId('todo-item')).toHaveText(['Mua sữa']);
});