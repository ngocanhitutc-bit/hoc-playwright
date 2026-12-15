import { test as base, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

export const test = base.extend<{ todo: TodoPage }>({
  todo: async ({ page }, use) => {
    const todo = new TodoPage(page);    // ① chuẩn bị
    await todo.moTrang();
    await use(todo);                    // ② giao cho test dùng, chờ test chạy xong
    // ③ code ở đây chạy SAU test (dọn dẹp nếu cần)
  },
});

export { expect };