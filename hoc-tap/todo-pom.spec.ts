import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

const muaSuaText = 'Mua sữa';
const hocPlaywrightText = 'Học playwright';
const activeLinkText = 'Active';
const allLinkText = 'All';

test('Thêm 1 việc → ô nhập trống, danh sách có đúng việc vừa thêm', async ({ page }) => {
  const todo = new TodoPage(page);
  await todo.moTrang();
  await todo.themViec(muaSuaText);

  await expect.soft(todo.oNhap, 'ktra ô nhập trống sau khi thêm xong 1 việc').toHaveValue('');

  await expect.soft(todo.cacDongViec, 'ktra có thêm 1 dòng việc').toHaveCount(1);

  await expect.soft(todo.cacTenViec, 'ktra dòng việc đó tên là Mua sữa').toHaveText(muaSuaText);
});

test('thêm 2 việc, check 1 việc hoàn thành, 1 việc ko check hoàn thành', async({page}) =>{
    const todo = new TodoPage(page);
    await todo.moTrang();
    await todo.themViec(muaSuaText);
    await expect(todo.oNhap).toHaveValue('');

    await todo.themViec(hocPlaywrightText);
    await expect(todo.cacDongViec).toHaveCount(2);

    await todo.tichViec(muaSuaText);
    await expect.soft(todo.checkboxCua(muaSuaText), 'ktra mua sữa dc check').toBeChecked();

    await expect.soft(todo.checkboxCua(hocPlaywrightText), 'ktra hocPlaywrightText ko dc check').not.toBeChecked();

    await expect.soft(todo.dongViec(muaSuaText), 'ktra mua sữa có class completed').toHaveClass(/completed/);

    await expect.soft(todo.dongViec(hocPlaywrightText), 'ktra hocPlaywrightText ko có class completed').not.toHaveClass(/completed/);

});

test('Clear completed: ẩn khi chưa tích, hiện khi tích, bấm thì xoá việc đã tích', async({page}) =>{
    // Mở trang, thêm 2 việc: "Mua sữa" và "Học Playwright".
    const todo = new TodoPage(page);
    await todo.moTrang();
    await todo.themViec(muaSuaText)
    await expect(todo.oNhap).toHaveValue('');
    await todo.themViec(hocPlaywrightText);

    // ktra nut clear completed phải ẩn
    await expect(todo.nutClearCompleted).not.toBeVisible();

   // Tích vào ô tròn của "Mua sữa".
    await todo.tichViec(muaSuaText);

    // ktra nut clear completed phải hiện
    await expect(todo.nutClearCompleted).toBeVisible();
   
    // bấm clear completed
    await todo.nutClearCompleted.click();
    
    // ktra kq: còn 1 việc
    await expect(todo.cacDongViec).toHaveCount(1);
    
    // ktra kq: việc còn lại đúng là "Học playwright"
    await expect(todo.cacTenViec).toHaveText(hocPlaywrightText);

    // ktra kq: "Mua sữa" đã biến mất
    await expect(todo.dongViec(muaSuaText)).toHaveCount(0);

     // ktra nut clear completed phải ẩn
    await expect(todo.nutClearCompleted).not.toBeVisible();
});


test('Active: lọc các việc chưa làm', async ({ page }) => {

    const todo = new TodoPage(page);
    // Mở trang, thêm 2 việc: "Mua sữa" và "Học Playwright".
    await todo.moTrang();
    await todo.themViec(muaSuaText);
    await expect(todo.oNhap).toHaveValue('');
    await todo.themViec(hocPlaywrightText);

    // Tích vào ô tròn của "Mua sữa".
    await todo.tichViec(muaSuaText);
   
    // click vào Active
    await todo.bamLoc(activeLinkText);

    // Lọc Active: chỉ còn 1 việc chưa làm
    await expect.soft(todo.cacDongViec, 'Lọc Active: chỉ còn 1 việc chưa làm').toHaveCount(1);
    
    // ktra kq: việc còn lại đúng là "Học playwright"
    await expect.soft(todo.cacTenViec, 'ktra kq: việc còn lại đúng là "Học playwright"').toHaveText(hocPlaywrightText);

    // ktra kq: "Mua sữa" đã biến mất
    await expect.soft(todo.dongViec(muaSuaText), 'ktra kq: "Mua sữa" đã biến mất').toHaveCount(0);

    // ktra địa chỉ trang đổi thành /#\/active/
    await expect.soft(page, 'URL phải đổi thành #/active').toHaveURL(/#\/active/);
    

    // ktra nút Active có khung viền bao quanh để ng dùng biết mình dang xem j
    await expect.soft(todo.linkCua(activeLinkText), 'ktra nút Active có khung viền bao quanh để ng dùng biết mình dang xem j').toHaveClass(/selected/);
    

    // click lại vào All
    await todo.bamLoc(allLinkText);

    // ktra kq có 2
    await expect.soft(todo.cacDongViec, 'ktra kq có 2').toHaveCount(2);

    // ktra nút All có khung viền bao quanh
    await expect.soft(todo.linkCua(allLinkText), 'ktra nút All có khung viền bao quanh').toHaveClass(/selected/);
});