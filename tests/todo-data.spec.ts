import { test, expect } from '../fixtures/todo-fixture';

const dsTruongHop = [
    { moTa: '1 việc', cacViec: ['Mua sữa'], viecTich: [], mongDoi: '1 item left' },
    {
        moTa: '2 việc', cacViec: ['Mua sữa', 'Học playwright'], viecTich: [], mongDoi: '2 items left'
    },
    {
        moTa: '3 việc, tích 1 việc', cacViec: ['Mua sữa', 'Học playwright', 'Mua hoa'], viecTich: ['Mua sữa'], mongDoi: '2 items left'
    },
    {
        moTa: '3 việc, tích 3 việc', cacViec: ['Mua sữa', 'Học playwright', 'Mua hoa'], viecTich: ['Mua sữa', 'Học playwright', 'Mua hoa'], mongDoi: '0 items left'
    },
    {
        moTa: '2 việc, tích 1 việc', cacViec: ['Mua sữa', 'Học playwright'], viecTich: ['Mua sữa'], mongDoi: '1 item left'
    }
];

for (const th of dsTruongHop) {
    test(`Bộ đếm: ${th.moTa}`, async ({ todo }) => {
        for (const viec of th.cacViec) {
            // 👉 thêm từng việc
            await todo.themViec(viec);
        }
        for (const viec of th.viecTich) {
            // 👉 tích từng việc
            await todo.tichViec(viec);
        }
        // 👉 kiểm bộ đếm hiện đúng chữ mong đợi
        await expect(todo.boDem).toHaveText(th.mongDoi);
    });
}