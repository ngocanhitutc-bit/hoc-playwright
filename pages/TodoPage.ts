import { type Page, type Locator } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly oNhap: Locator;
  readonly cacDongViec: Locator;
  readonly cacTenViec: Locator;
  readonly nutClearCompleted: Locator;
  readonly boDem: Locator;
 

  constructor(page: Page) {
    this.page = page;
    this.oNhap = page.getByRole('textbox', { name: 'What needs to be done?' });
    this.cacDongViec = page.getByTestId('todo-item');
    this.cacTenViec = page.getByTestId('todo-title');
    this.nutClearCompleted = page.getByRole('button', {name: 'Clear Completed'});
    this.boDem = page.getByTestId('todo-count');
    
  }

  async moTrang() {
    await this.page.goto('https://demo.playwright.dev/todomvc/#/');
  }

  async themViec(ten: string) {
    await this.oNhap.fill(ten);
    await this.oNhap.press('Enter');
  }

  dongViec(ten: string) {
    return this.cacDongViec.filter({hasText: ten});
  }

  async tichViec(ten: string) {
    await this.checkboxCua(ten).check();
  }

  checkboxCua(ten: string) {
    return this.dongViec(ten).getByRole('checkbox', {name: 'Toggle Todo'});
  }

  async bamLoc(ten: string) {
    await this.linkCua(ten).click();
  }

  linkCua(ten: string) {
    return this.page.getByRole('link', {name: ten});
  }

}
