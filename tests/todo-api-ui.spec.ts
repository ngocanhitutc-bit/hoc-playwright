import { test, expect } from '../fixtures/todo-fixture';

test.use({ baseURL: 'https://jsonplaceholder.typicode.com' })

test('Lấy việc từ API, thêm vào TodoMVC', async ({ todo, request }) => {
    // ① API: lấy dữ liệu
    const res = await request.get('/todos?userId=1&_limit=3');
    expect(res.status()).toBe(200);
    const dsViec = await res.json();

    // ktra dsViec khác rỗng
    expect(dsViec).not.toHaveLength(0);

    // ② UI: thêm từng việc
    for (const viec of dsViec) {
        // 👉 thêm việc, dùng trường nào của viec làm tên?
        await todo.themViec(viec.title);
    }

    // ③ Kiểm trên trang
    await expect(todo.cacDongViec).toHaveCount(dsViec.length);   // 👉 đừng gõ số 3 cứng, lấy từ dsViec

    await expect(todo.cacTenViec).toHaveText(dsViec.map((viec : any) => viec.title));




});