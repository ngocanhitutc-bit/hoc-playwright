import { test, expect } from '@playwright/test';

test('Thêm 1 việc → ô nhập trống, danh sách có đúng việc vừa thêm', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  const oNhap = page.getByRole('textbox', { name: 'What needs to be done?' });
  await oNhap.fill('Mua sữa');
  await oNhap.press('Enter');

  await expect(oNhap).toHaveValue('');

  await expect(page.getByTestId('todo-item')).toHaveCount(1);

  await expect(page.getByTestId('todo-title')).toHaveText('Mua sữa');
});

test('thêm 2 việc, check 1 việc hoàn thành, 1 việc ko check hoàn thành', async({page}) =>{
    const muaSuaText = 'Mua sữa';
    const hocPlaywrightText = 'Học playwright';
    // Mở trang, thêm 2 việc: "Mua sữa" và "Học Playwright".
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    const oNhap = page.getByRole('textbox', { name: 'What needs to be done?' });
    await oNhap.fill(muaSuaText);
    await oNhap.press('Enter');
    await expect(oNhap).toHaveValue('');

    await oNhap.fill(hocPlaywrightText);
    await oNhap.press('Enter');
    await expect(oNhap).toHaveValue('');

    // Tích vào ô tròn của "Mua sữa".

    const muaSuaItem = page.getByTestId('todo-item').filter({hasText: muaSuaText});
    const checkBoxMuaSuaItem = muaSuaItem.getByRole('checkbox', {name: 'Toggle Todo'});
    await checkBoxMuaSuaItem.check();
    
    // ktra đã check vào Mua sữa chưa
    await expect(checkBoxMuaSuaItem).toBeChecked();

    // ktra Học playwright ko dc check
    const hocPlaywrightItem = page.getByTestId('todo-item').filter({hasText: hocPlaywrightText});
     const checkBoxhocPlaywrightItem = hocPlaywrightItem.getByRole('checkbox', {name: 'Toggle Todo'});
    await expect(checkBoxhocPlaywrightItem).not.toBeChecked();

    // ktra dòng Mua sữa có class completed
    await expect(muaSuaItem).toHaveClass(/completed/);


    // ktra dòng Học palywright ko có class completed
    await expect(hocPlaywrightItem).not.toHaveClass(/completed/);
});

test('Clear completed: ẩn khi chưa tích, hiện khi tích, bấm thì xoá việc đã tích', async({page}) =>{
    const muaSuaText = 'Mua sữa';
    const hocPlaywrightText = 'Học playwright';
    const clearCompletedText = 'Clear completed';


    // Mở trang, thêm 2 việc: "Mua sữa" và "Học Playwright".
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    const oNhap = page.getByRole('textbox', { name: 'What needs to be done?' });
    const btnClearCompleted = page.getByRole('button', {name: clearCompletedText});


    await oNhap.fill(muaSuaText);
    await oNhap.press('Enter');
    await expect(oNhap).toHaveValue('');

    await oNhap.fill(hocPlaywrightText);
    await oNhap.press('Enter');
    await expect(oNhap).toHaveValue('');

    // ktra nut clear completed phải ẩn
    await expect(btnClearCompleted).not.toBeVisible();

   // Tích vào ô tròn của "Mua sữa".

    const muaSuaItem = page.getByTestId('todo-item').filter({hasText: muaSuaText});
    const checkBoxMuaSuaItem = muaSuaItem.getByRole('checkbox', {name: 'Toggle Todo'});
    await checkBoxMuaSuaItem.check();

    // ktra nut clear completed phải hiện
    await expect(btnClearCompleted).toBeVisible();
   
    // bấm clear completed
    await btnClearCompleted.click();
    
    // ktra kq: còn 1 việc
    await expect(page.getByTestId('todo-item')).toHaveCount(1);
    
    // ktra kq: việc còn lại đúng là "Học playwright"
    await expect(page.getByTestId('todo-title')).toHaveText(hocPlaywrightText);

    // ktra kq: "Mua sữa" đã biến mất
    await expect(muaSuaItem).toHaveCount(0);

     // ktra nut clear completed phải ẩn
    await expect(btnClearCompleted).not.toBeVisible();
});




test('Active: lọc các việc chưa làm', async ({ page }) => {
    const muaSuaText = 'Mua sữa';
    const hocPlaywrightText = 'Học playwright';
    const muaSuaItem = page.getByTestId('todo-item').filter({hasText: muaSuaText});
    const checkBoxMuaSuaItem = muaSuaItem.getByRole('checkbox', {name: 'Toggle Todo'});
    const activeItem = page.getByRole('link', { name: 'Active' });
    const allItem = page.getByRole('link', { name: 'All' });
    const oNhap = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Mở trang, thêm 2 việc: "Mua sữa" và "Học Playwright".
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    
    await oNhap.fill(muaSuaText);
    await oNhap.press('Enter');
    await expect(oNhap).toHaveValue('');

    await oNhap.fill(hocPlaywrightText);
    await oNhap.press('Enter');
    await expect(oNhap).toHaveValue('');

    // Tích vào ô tròn của "Mua sữa".
     await checkBoxMuaSuaItem.check();

   
    // click vào Active
    await activeItem.click();

    // Lọc Active: chỉ còn 1 việc chưa làm
    await expect.soft(page.getByTestId('todo-item'),'Lọc Active: chỉ còn 1 việc chưa làm').toHaveCount(1);
    
    // ktra kq: việc còn lại đúng là "Học playwright"
    await expect.soft(page.getByTestId('todo-title'), 'ktra kq: việc còn lại đúng là Học playwright').toHaveText(hocPlaywrightText);

    // ktra kq: "Mua sữa" đã biến mất
    await expect.soft(muaSuaItem, 'ktra kq: "Mua sữa" đã biến mất').toHaveCount(0);

    // ktra địa chỉ trang đổi thành /#/active

    await expect.soft(page, 'ktra địa chỉ trang đổi thành /#/active').toHaveURL(/#\/active/);

    // ktra nút Active có khung viền bao quanh để ng dùng biết mình dang xem j
    
    await expect.soft(activeItem, 'ktra nút Active có khung viền bao quanh để ng dùng biết mình dang xem j').toHaveClass(/selected/);


    // click lại vào All
    await allItem.click();

    // ktra kq có 2
     await expect.soft(page.getByTestId('todo-item'), 'ktra kq có 2').toHaveCount(2);

    // ktra nút All có khung viền bao quanh
     await expect.soft(allItem, 'ktra nút All có khung viền bao quanh').toHaveClass(/selected/);
});