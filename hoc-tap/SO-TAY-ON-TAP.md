# Sổ tay ôn tập Playwright + TypeScript

Sổ tay tự học sau 8 buổi. Mỗi phần có: **nhớ gì**, **code mẫu lấy từ dự án này**, **lỗi mình từng mắc**.
Ôn bằng cách: đọc phần đó → mở file được nhắc tới → tự viết lại một test tương tự mà không nhìn.

---

## 0. Lệnh hay dùng (không cần nhớ, mở ra chép)

| Việc | Lệnh |
|---|---|
| Chạy tất cả test (1 trình duyệt) | `npx playwright test --project=chromium` |
| Chạy 1 file | `npx playwright test todo-data --project=chromium` |
| Chạy test theo tên | `npx playwright test -g "Bộ đếm" --project=chromium` |
| Chạy có giao diện (xem từng bước) | `npx playwright test --ui` |
| Chạy lặp để bắt test chập chờn | `npx playwright test todo-data --repeat-each=20 --project=chromium` |
| Mở báo cáo | `npx playwright show-report` |
| Mở trace | `npx playwright show-trace test-results/<tên test>/trace.zip` |
| Ghi thao tác thành code | `npx playwright codegen https://demo.playwright.dev/todomvc` |
| Cài thư viện (máy mới) | `npm ci` |
| Cài trình duyệt (máy mới) | `npx playwright install` |

⚠️ Gõ nhầm tên lệnh sau `npx` → nó hỏi tải gói lạ → **bấm n**, đừng bấm y.

---

## 1. Cấu trúc dự án (vì sao chia thư mục)

```
pages/      bản đồ trang: locator + hành động (TodoPage.ts)
fixtures/   chuẩn bị trước test / dọn dẹp sau test (todo-fixture.ts)
data/       kho dữ liệu test dùng chung (todo-data.ts)
tests/      kịch bản test: chỉ có các bước + expect
  api/      test API
hoc-tap/    bài luyện tập theo từng buổi (không chạy trên CI)
.github/workflows/playwright.yml   CI: GitHub tự chạy test mỗi lần push
```

Nguyên tắc: **dev đổi giao diện → chỉ sửa 1 chỗ trong `pages/`**, không phải sửa từng test.

---

## 2. Locator (buổi 2)

**Thứ tự ưu tiên:** `getByRole` > `getByLabel` > `getByPlaceholder` > `getByText` > `getByTestId` > css/xpath
(testid xếp sau vì nó không kiểm thứ người dùng nhìn thấy.)

```ts
page.getByRole('textbox', { name: 'What needs to be done?' })
page.getByRole('button', { name: 'Clear completed' })   // name: chứa chữ, không phân biệt hoa thường
page.getByRole('link', { name: 'All', exact: true })    // exact: khớp đúng nguyên chữ
page.getByTestId('todo-item')                           // cả dòng việc
page.getByTestId('todo-title')                          // phần chữ của dòng

// Xâu chuỗi: tìm checkbox NẰM TRONG dòng "Mua sữa"
page.getByTestId('todo-item').filter({ hasText: 'Mua sữa' }).getByRole('checkbox')
```

- **Strict mode:** locator khớp nhiều phần tử mà gọi `.click()` → lỗi `resolved to 5 elements` → thu hẹp bằng `filter`, `exact`, hoặc xâu chuỗi.
- `const x = page.getBy...` **không cần await** (chỉ là mô tả cách tìm). Thao tác (`click`, `fill`) và `expect` mới cần await.
- Tìm thuộc tính khi pick locator khó: **F12 → Ctrl+F** gõ tên (vd `todo-count`).

**Lỗi từng mắc:** `getByRole('listitem')` đếm ra 4 vì các nút lọc All/Active/Completed cũng là `<li>` → dùng `todo-item`.

---

## 3. Expect (buổi 3)

| Kiểm | Matcher |
|---|---|
| Hiện / ẩn | `toBeVisible()` / `toBeHidden()` |
| Chữ đúng / chứa | `toHaveText('...')` / `toContainText('...')` |
| Nhiều phần tử theo thứ tự | `toHaveText(['A', 'B'])` |
| Số lượng | `toHaveCount(2)`, biến mất: `toHaveCount(0)` |
| Giá trị ô nhập | `toHaveValue('')` ⚠️ không phải toHaveText |
| Đã tích | `toBeChecked()` |
| Class | `toHaveClass(/completed/)` ⚠️ regex KHÔNG có dấu nháy |
| URL | `toHaveURL(/#\/active/)` |
| Phủ định | `.not.toBeVisible()` |

```ts
await expect(todo.boDem).toHaveText('2 items left');
await expect.soft(todo.cacDongViec, 'phải còn đúng 1 việc').toHaveCount(1);  // soft: sai vẫn chạy tiếp
```

- **expect trên Locator tự chờ** (mặc định 5s). Test đỏ chạy ~5s = expect đã chờ hết giờ.
- Thao tác (click) chờ tới **timeout của test (30s)**, expect chỉ chờ **5s**.
- **Matcher giá trị** (cho số, chuỗi, mảng thường): `toBe`, `toEqual`, `toHaveLength`, `toHaveProperty`. Đừng dùng `toHaveText` cho chuỗi.

**Bẫy xanh giả (quan trọng, hay bị hỏi phỏng vấn):**
- `.not.toBeVisible()` / `toHaveCount(0)` với locator **viết sai** → không tìm thấy gì → **vẫn xanh**. Luôn kèm một expect "cái phải còn".
- `toHaveText('')` trên ô nhập → xanh giả, phải dùng `toHaveValue('')`.
- `toHaveClass('/selected/')` (có dấu nháy) = đi tìm chuỗi `/selected/`, không phải regex.
- **Không** dùng `if (await x.isVisible())` để kiểm, vì nếu không hiện thì test bỏ qua luôn và báo xanh.

Câu tự hỏi mỗi khi viết test: *"Nếu app làm sai (vd xoá cả 3 việc) thì test này xanh hay đỏ?"*

---

## 4. Page Object Model (buổi 4) — `pages/TodoPage.ts`

```ts
export class TodoPage {
  readonly page: Page;
  readonly oNhap: Locator;

  constructor(page: Page) {
    this.page = page;
    this.oNhap = page.getByRole('textbox', { name: 'What needs to be done?' });
  }

  async themViec(ten: string) {          // hành động → async + await bên trong
    await this.oNhap.fill(ten);
    await this.oNhap.press('Enter');
  }

  dongViec(ten: string) {                // trả về Locator → KHÔNG async
    return this.cacDongViec.filter({ hasText: ten });
  }
}
```

- Class = **locator + hành động**. **Expect để trong test**, không để trong class.
- Bên trong class luôn phải có `this.`.
- Lỗi báo ở dòng trong class nhưng nguyên nhân ở chỗ gọi → đọc dòng `at ...` trong stack.

**Lỗi từng mắc:** `themViec('hocPlaywrightText')` (tên biến nằm trong dấu nháy → gửi nguyên chữ); dùng `linkCua` cho nút là button → không tìm thấy.

---

## 5. Hook, fixture, dữ liệu test (buổi 5)

**Hook** (giống `@BeforeEach` của JUnit):
```ts
test.beforeEach(async ({ page }) => { ... });   // chạy trước MỖI test
test.describe('Có sẵn 2 việc', () => {
  test.beforeEach(async () => { /* chỉ cho nhóm này */ });
});
```
- Mỗi test có **page mới, cô lập**. Không dùng `beforeAll` để mở trang. Test không được phụ thuộc nhau.

**Fixture** — `fixtures/todo-fixture.ts`:
```ts
export const test = base.extend<{ todo: TodoPage }>({
  todo: async ({ page }, use) => {
    const todo = new TodoPage(page);   // ① chuẩn bị
    await todo.moTrang();
    await use(todo);                   // ② giao cho test, chờ test chạy xong
    // ③ dọn dẹp ở đây
  },
});
export { expect };
```
Test dùng: `import { test, expect } from '../fixtures/todo-fixture';` → `async ({ todo }) => { ... }`.
Hook vs fixture: fixture dùng lại được ở nhiều file, có cả dọn dẹp, chỉ chạy khi test xin nó.

**Data-driven** — `tests/todo-data.spec.ts`:
```ts
for (const th of dsTruongHop) {
  test(`Bộ đếm: ${th.moTa}`, async ({ todo }) => {   // tên test phải khác nhau
    for (const viec of th.cacViec) await todo.themViec(viec);   // ⚠️ đừng quên await
    await expect(todo.boDem).toHaveText(th.mongDoi);
  });
}
```
- Mỗi dòng dữ liệu = **1 test riêng**, cô lập, tên test chỉ ra ca hỏng.
- Chọn dữ liệu theo **giá trị biên**: 0 / 1 / nhiều (vd "1 item left" vs "2 items left").
- Mật khẩu thật **không** để trong code → `process.env.MAT_KHAU`, trên CI dùng GitHub Secrets.

**Lỗi từng mắc:** thiếu `await` trong vòng lặp → "Test ended"; dùng `;` thay `,` trong object; `${item}` với object → "[object Object]".

---

## 6. API test (buổi 6) — `tests/api/todos-api.spec.ts`

```ts
import { test, expect } from '@playwright/test';
test.use({ baseURL: 'https://jsonplaceholder.typicode.com' });

test('GET 1 việc', async ({ request }) => {
  const res = await request.get('/todos/1');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body).toHaveProperty('id');
  expect(typeof body.title).toBe('string');
});

test('POST tạo việc', async ({ request }) => {
  const data = { title: 'Mua sữa', completed: false, userId: 1 };
  const res = await request.post('/todos', { data });
  expect(res.status()).toBe(201);
  expect((await res.json()).title).toBe(data.title);
});
```

| Mã | Nghĩa |
|---|---|
| 200 / 201 | OK / đã tạo |
| 400 | dữ liệu gửi lên sai |
| 401 | chưa đăng nhập (không biết bạn là ai) |
| 403 | biết bạn là ai nhưng không cho phép (gặp thật khi push nhầm tài khoản!) |
| 404 | không tìm thấy |
| 500 | server lỗi |

- GET đọc · POST tạo · PUT thay **cả** · PATCH sửa **một phần** · DELETE xoá.
- **baseURL:** đường dẫn bắt đầu bằng `/` → nối vào baseURL; URL đầy đủ `https://...` → bỏ qua baseURL. Viết `` `{baseURL}/todos` `` là sai (gửi nguyên chữ).
- **Test âm:** mỗi test chỉ sai **1 chỗ**; dữ liệu gửi đi phải là giá trị cụ thể (không phải regex).
- **App sai thì test vẫn đúng**, không sửa test cho khớp bug. Đánh dấu bug đã biết:
  ```ts
  test.fail();   // BUG: server nhận dữ liệu sai vẫn trả 201, đúng ra phải 400
  ```
  `skip` = bỏ qua · `fixme` = bỏ qua, ghi chú cần sửa · `fail` = chạy, **mong đợi đỏ**; khi bug được sửa thì test báo đỏ để nhắc gỡ.
  ⚠️ `test.fail` không phân biệt đỏ vì lý do gì (đổi baseURL sai, nó vẫn "xanh").

**API + UI** — `tests/todo-api-ui.spec.ts`: lấy dữ liệu từ API → thêm vào giao diện → kiểm.
3 kiểu hay gặp ở công ty: API tạo dữ liệu → UI kiểm; UI thao tác → API kiểm; đăng nhập bằng API cho nhanh.

---

## 7. Trace, debug, flaky (buổi 7)

- Config: `trace: 'retain-on-failure'` → test đỏ để lại `test-results/<tên test>/trace.zip`.
- Mở: `npx playwright show-report` → bấm test đỏ → **Traces**. Hoặc `npx playwright show-trace <đường dẫn zip>`.
- Đọc trace: cột **Actions** (bước nào đỏ) → **Before/After** (trang trước/sau bước) → **Error** → **Network / Console**.
- Báo lỗi "created by a newer version" nhưng cùng phiên bản → cache trình duyệt → Ctrl+Shift+R.

**Flaky = lúc xanh lúc đỏ.** Nguyên nhân hay gặp và cách sửa:

| Nguyên nhân | Sửa |
|---|---|
| Thiếu `await` | thêm await |
| `waitForTimeout(2000)` chờ cứng | bỏ đi, dùng `expect` (tự chờ) |
| `if (await x.isVisible())` | dùng `expect(x).toBeVisible()` |
| `expect(await x.count()).toBe(3)` không chờ | `await expect(x).toHaveCount(3)` |
| Test phụ thuộc nhau / dùng chung dữ liệu | mỗi test tự chuẩn bị dữ liệu riêng |

Một lần xanh chưa chắc hết chập chờn → `--repeat-each=20`.

---

## 8. Git + CI (buổi 8)

Quy trình mỗi lần sửa (bằng nút trong VS Code):
1. Sửa → **Ctrl+S**
2. **Ctrl+Shift+G** (Source Control) → gõ message → **Commit**
3. Bấm **Sync Changes** (= push lên GitHub)
4. Vào tab **Actions** trên GitHub xem CI xanh/đỏ (~3 phút), tải **playwright-report** ở mục Artifacts

| Khái niệm | Nghĩa |
|---|---|
| repo | kho chứa code + lịch sử |
| commit | một bản chụp có mô tả |
| push | đẩy commit lên GitHub |
| `.gitignore` | danh sách thứ KHÔNG đưa lên (node_modules, test-results, CLAUDE.md…) |
| U / A / M | file mới / đã chọn để commit / đã sửa |
| CI | máy GitHub tự chạy test mỗi lần push |

- Repo này dùng git config **riêng** (không `--global`): tên + email noreply cá nhân, không đụng git công ty.
- Push báo **403 … denied to (tài khoản công ty)** → máy đang nhớ tài khoản khác → gắn tên vào địa chỉ:
  `git remote set-url origin https://ngocanhitutc-bit@github.com/ngocanhitutc-bit/hoc-playwright.git`
- CI ra 60 passed vì 20 test × 3 trình duyệt.

**Conflict (xung đột)** = cùng một dòng bị sửa ở 2 nơi (vd sửa README trên web GitHub, đồng thời sửa dòng đó trên máy), git không biết giữ bản nào.
- Khi bấm Sync Changes, VS Code báo conflict, file hiện chữ **C** hoặc **!**. Mở file ra sẽ thấy:
  ```
  <<<<<<< (bản trên máy - Current)
  dòng bạn sửa trên máy
  =======
  dòng sửa trên GitHub
  >>>>>>> (bản kéo về - Incoming)
  ```
- Phía trên khối đó có nút: **Accept Current** (giữ bản máy) · **Accept Incoming** (giữ bản GitHub) · **Accept Both** (giữ cả hai). Hoặc tự sửa tay rồi xoá 3 dòng `<<<<<<<`, `=======`, `>>>>>>>`.
- Sửa xong → **Ctrl+S** → Source Control bấm **+** cạnh file → **Commit** → **Sync Changes**.
- Phòng tránh: bấm **Sync Changes trước khi bắt đầu sửa**; đừng sửa cùng file vừa trên web vừa trên máy. Làm một mình thì rất hiếm gặp.

---

## 9. Câu hỏi phỏng vấn tự luyện (trả lời thành tiếng)

1. Vì sao ưu tiên `getByRole` hơn css/xpath? Khi nào dùng `getByTestId`?
2. Auto-waiting là gì? Vì sao không nên dùng `waitForTimeout`?
3. `expect` thường và `expect.soft` khác gì? Khi nào dùng soft?
4. Page Object Model giải quyết vấn đề gì? Có nên để expect trong Page Object không?
5. Hook và fixture khác nhau thế nào? Phần sau `await use()` dùng làm gì?
6. Làm sao để các test không phụ thuộc nhau?
7. Data-driven test là gì? Bạn chọn dữ liệu thế nào (giá trị biên)?
8. Vì sao cần test API khi đã có test UI? (nhanh, ổn định, kim tự tháp test)
9. 401 và 403 khác gì? PUT và PATCH khác gì?
10. Test đỏ vì app có bug thì xử lý ra sao? (`test.fail` + báo bug, không sửa test cho khớp bug)
11. Một test đỏ trên CI nhưng xanh trên máy bạn, bạn điều tra thế nào? (trace, report, flaky)
12. Kể vài nguyên nhân gây flaky và cách sửa.
13. Test có thể "xanh giả" trong trường hợp nào?
14. Không để mật khẩu trong code thì để ở đâu? (`process.env`, GitHub Secrets)

---

## 10. Bài tự luyện tiếp (theo thứ tự)

1. **Bonus buổi 3:** tích rồi bỏ tích "Mua sữa" → nút Clear completed phải ẩn lại.
2. **Lọc Completed:** bấm Completed → chỉ còn việc đã tích, URL có `#/completed`.
3. **Sửa tên việc:** double-click vào tên (`dblclick()`) → gõ tên mới → Enter → kiểm tên đã đổi.
4. **Tích tất cả:** checkbox "Mark all as complete" → bộ đếm "0 items left".
5. **Dữ liệu còn sau khi tải lại trang:** thêm 2 việc → `page.reload()` → vẫn còn 2 việc.
6. **Nâng cao test âm:** thêm trường `coBug` vào dữ liệu, dùng `test.fail(item.coBug, 'lý do')` để chỉ đánh dấu ca thật sự có bug.
7. **API:** viết test PUT, PATCH, DELETE cho `/todos/1` (kiểm status + dữ liệu trả về).
8. **Dọn nhỏ:** bỏ import `TodoPage` thừa trong `tests/todo-fixture.spec.ts`; dòng POST trong file API so với `data.title` thay vì gõ lại `'Mua sữa'`.

Mỗi bài xong: chạy `--repeat-each=5` cho chắc → commit → Sync Changes → xem CI xanh.

**Trang luyện thêm (công khai):** https://demo.playwright.dev/todomvc · https://jsonplaceholder.typicode.com · tài liệu chính thức https://playwright.dev/docs/intro
