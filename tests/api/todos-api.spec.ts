import { test, expect } from '@playwright/test';

import { BIENBADREQUEST, BIENNOTFOUND } from '../../data/todo-data';

test.use({ baseURL: 'https://jsonplaceholder.typicode.com' })

test('GET /todos/1 → trả về việc số 1', async ({ request }) => {
    // ① Gửi request
    const res = await request.get(`/todos/1`);

    // ② Kiểm status code
    expect(res.status()).toBe(200);

    // ③ Lấy body (JSON) ra thành object
    const body = await res.json();

    // ④ Kiểm dữ liệu
    expect(body.id).toBe(1);

    expect(typeof body.title).toBe('string');

    expect(typeof body.completed).toBe('boolean');
});

test('GET /todos?userId=1', async ({ request }) => {
    // ① Gửi request
    const res = await request.get('/todos?userId=1');

    // ② Kiểm status code
    expect(res.status()).toBe(200);

    // ③ Lấy body (JSON) ra thành object
    const body = await res.json();

    expect(body).toHaveLength(20);

    // ④ Kiểm dữ liệu
    for (const viec of body) {
        expect(viec.userId).toBe(1);
    }
});

test('GET /todos/99999', async ({ request }) => {
    // ① Gửi request
    const res = await request.get('/todos/99999');

    // ② Kiểm status code
    expect(res.status()).toBe(404);

});

test("POST /todos gửi { title: 'Mua sữa', completed: false, userId: 1 }", async ({ request }) => {
    const viec = {
        "userId": 1,
        "title": "Mua sữa",
        "completed": false
    }

    // ① Gửi request
    const res = await request.post('/todos', { data: viec });


    // ② Kiểm status code
    expect(res.status()).toBe(201);

    const body = await res.json();

    expect(body.title).toBe(viec.title);
    expect(body).toHaveProperty('id');

});


test.describe('GET -> 404', () => {
    //describe để gom nhóm các test cùng mục đích
    for (const item of BIENNOTFOUND) {
        test(`GET /todos/${item}`, async ({ request }) => {
            // ① Gửi request
            const res = await request.get(`/todos/${item}`);

            // ② Kiểm status code
            expect(res.status()).toBe(404);
        })
    }
});

test.describe('POST -> 400', () => {

    for (const item of BIENBADREQUEST) {

        test(`POST /todos ${item.moTa}`, async ({ request }) => {
            test.fail();// BUG: server nhận dữ liệu sai vẫn trả 201, đúng ra phải 400
            // ① Gửi request
            const res = await request.post(`/todos`, { data: item.data });

            // ② Kiểm status code
            expect(res.status()).toBe(400);
        })
    }
})


