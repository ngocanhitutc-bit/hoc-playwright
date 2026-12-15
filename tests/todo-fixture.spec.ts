import { test, expect } from '../fixtures/todo-fixture';
import { VIEC, LOC } from '../data/todo-data';

test('Thêm 1 việc → ô nhập trống, danh sách có đúng việc vừa thêm', async ({ todo }) => {

    await todo.themViec(VIEC.muaSua);

    await expect.soft(todo.oNhap, 'ktra ô nhập trống sau khi thêm xong 1 việc').toHaveValue('');

    await expect.soft(todo.cacDongViec, 'ktra có thêm 1 dòng việc').toHaveCount(1);

    await expect.soft(todo.cacTenViec, 'ktra dòng việc đó tên là Mua sữa').toHaveText(VIEC.muaSua);
});


// ③ Nhóm cho test 2, 3, 4
test.describe('Có sẵn 2 việc', () => {
    test.beforeEach(async ({ todo }) => {
        await todo.themViec(VIEC.muaSua);
        await expect(todo.oNhap).toHaveValue('');

        await todo.themViec(VIEC.hocPlaywright);
        await expect(todo.cacDongViec).toHaveCount(2);

    });

    test('Tích 1 việc → việc đó hoàn thành, việc kia không', async ({ todo }) => {

        await todo.tichViec(VIEC.muaSua);
        await expect.soft(todo.checkboxCua(VIEC.muaSua), 'ktra mua sữa dc check').toBeChecked();

        await expect.soft(todo.checkboxCua(VIEC.hocPlaywright), 'ktra hocPlaywrightText ko dc check').not.toBeChecked();

        await expect.soft(todo.dongViec(VIEC.muaSua), 'ktra mua sữa có class completed').toHaveClass(/completed/);

        await expect.soft(todo.dongViec(VIEC.hocPlaywright), 'ktra hocPlaywrightText ko có class completed').not.toHaveClass(/completed/);

    });

    test('Clear completed: ẩn khi chưa tích, hiện khi tích, bấm thì xoá việc đã tích', async ({ todo }) => {

        // ktra nut clear completed phải ẩn
        await expect(todo.nutClearCompleted).not.toBeVisible();

        // Tích vào ô tròn của "Mua sữa".
        await todo.tichViec(VIEC.muaSua);

        // ktra nut clear completed phải hiện
        await expect(todo.nutClearCompleted).toBeVisible();

        // bấm clear completed
        await todo.nutClearCompleted.click();

        // ktra kq: còn 1 việc
        await expect(todo.cacDongViec).toHaveCount(1);

        // ktra kq: việc còn lại đúng là "Học playwright"
        await expect(todo.cacTenViec).toHaveText(VIEC.hocPlaywright);

        // ktra kq: "Mua sữa" đã biến mất
        await expect(todo.dongViec(VIEC.muaSua)).toHaveCount(0);

        // ktra nut clear completed phải ẩn
        await expect(todo.nutClearCompleted).not.toBeVisible();
    });


    test('Active: lọc các việc chưa làm', async ({ todo }) => {

        // Tích vào ô tròn của "Mua sữa".
        await todo.tichViec(VIEC.muaSua);

        // click vào Active
        await todo.bamLoc(LOC.activeLink);

        // Lọc Active: chỉ còn 1 việc chưa làm
        await expect.soft(todo.cacDongViec, 'Lọc Active: chỉ còn 1 việc chưa làm').toHaveCount(1);

        // ktra kq: việc còn lại đúng là "Học playwright"
        await expect.soft(todo.cacTenViec, 'ktra kq: việc còn lại đúng là "Học playwright"').toHaveText(VIEC.hocPlaywright);

        // ktra kq: "Mua sữa" đã biến mất
        await expect.soft(todo.dongViec(VIEC.muaSua), 'ktra kq: "Mua sữa" đã biến mất').toHaveCount(0);

        // ktra địa chỉ trang đổi thành /#\/active/
        await expect.soft(todo.page, 'URL phải đổi thành #/active').toHaveURL(/#\/active/);


        // ktra nút Active có khung viền bao quanh để ng dùng biết mình dang xem j
        await expect.soft(todo.linkCua(LOC.activeLink), 'ktra nút Active có khung viền bao quanh để ng dùng biết mình dang xem j').toHaveClass(/selected/);


        // click lại vào All
        await todo.bamLoc(LOC.allLink);

        // ktra kq có 2
        await expect.soft(todo.cacDongViec, 'ktra kq có 2').toHaveCount(2);

        // ktra nút All có khung viền bao quanh
        await expect.soft(todo.linkCua(LOC.allLink), 'ktra nút All có khung viền bao quanh').toHaveClass(/selected/);
    });
});   // ← đóng describe
























