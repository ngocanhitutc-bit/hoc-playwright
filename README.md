# Playwright + TypeScript – TodoMVC

Bộ test tự động cho trang https://demo.playwright.dev/todomvc và API https://jsonplaceholder.typicode.com

## Kỹ thuật đã dùng
- locator - `pages/TodoPage.ts`
- expect - `tests/todo-api-ui.spec.ts`
- Page Object Model – `pages/TodoPage.ts`
- fixture - `fixtures/todo-fixture.ts`
- data-driven - `tests/todo-data.spec.ts`
- API test - `tests/api/todos-api.spec.ts`
- test âm (negative) - `tests/api/todos-api.spec.ts`
- trace - `playwright.config.ts`
- CI - `.github/workflows/playwright.yml`
- Kết hợp API + UI – `tests/todo-api-ui.spec.ts`

## Cấu trúc thư mục
- `pages/` – chuẩn bị các locator, xác định cách lấy locator
- `fixtures/` – giao các phần trong pages cho test dùng
- `data/` – dữ liệu dùng chung 
- `tests/` – nơi viết test case

## Cách chạy
1. Cài thư viện: `npm ci`
2. Cài trình duyệt: `npx playwright install`
3. Chạy toàn bộ test: `npx playwright test` (config đã chỉ thư mục testDir)
4. Xem báo cáo: `npx playwright show-report`


## Ghi chú học tập
Xem [sổ tay ôn tập](hoc-tap/SO-TAY-ON-TAP.md): lệnh hay dùng, kiến thức từng buổi, câu hỏi phỏng vấn, bài tự luyện.
