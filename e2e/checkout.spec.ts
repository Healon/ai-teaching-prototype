import { expect, test, type Page } from "@playwright/test";
import { ATA_COURSE_ID } from "./helpers/session";
const COURSE = "/courses/academic-teaching-agent";
const CHECKOUT = `/checkout/course/${ATA_COURSE_ID}`;
async function open(page: Page) {
  await page.goto(CHECKOUT);
  await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
}
async function valid(page: Page) {
  await page.getByTestId("buyer-phone").fill("0912-345-678");
  await page.getByTestId("terms-consent").check();
}

test("E-P1-23 購買卡只留價格、期限與購買動作", async ({ page }) => {
  await page.goto(COURSE);
  const card = page.getByTestId("purchase-card");
  await expect(card).toContainText("NT$ 2,400");
  await expect(card).toContainText("可觀看 90 天");
  await expect(card.getByRole("link")).toHaveCount(1);
  await expect(card.getByRole("link")).toHaveText("立即購買");
  const html = await card.innerHTML();
  expect(html).not.toMatch(/付款方式|收款方|逾期未付款|購買 4 步驟|電話|同意/);
  await expect(page.getByTestId("refund-note")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "立即購買", includeHidden: true })).toHaveCount(2);
});

test("E-P1-24、28 結帳區塊與訪客購買人", async ({ page }) => {
  await open(page);
  await expect(page.getByTestId("checkout-title")).toHaveText("學術教學 Agent");
  await expect(page.getByTestId("checkout-price")).toHaveText("NT$ 2,400");
  await expect(page.getByTestId("checkout-steps").locator('[aria-current="step"]')).toContainText("建立訂單");
  const payment = page.getByTestId("checkout-payment");
  for (const text of ["銀行轉帳", "示範有限公司", "示範銀行", "建立訂單後，會在訂單頁顯示", "7 天", "管理員核對"]) await expect(payment).toContainText(text);
  await expect(payment.locator("p").last()).toHaveText("建立訂單後請在 7 天內轉帳並回報；管理員核對無誤才會開通，逾期未回報，訂單會自動失效，不會收費。");
  expect(await page.content()).not.toMatch(/000012345678|0000 1234 5678/);
  await expect(page.getByTestId("checkout-refund")).toContainText("原則上不提供自願性退款");
  await expect(page.getByTestId("checkout-refund")).not.toContainText("詳見常見問題");
  await expect(page.getByTestId("checkout-faq-link")).toHaveAttribute("href", `${COURSE}#faq`);
  await expect(page.getByTestId("checkout-faq-link")).toHaveText("付款常見問題");
  const buyer = page.getByTestId("checkout-buyer");
  await expect(buyer).toContainText("建立訂單時需要先登入");
  await expect(buyer.locator("input")).toHaveCount(1);
  const phone = page.getByTestId("buyer-phone");
  await expect(phone).toBeEditable();
  for (const [attr, value] of [["type", "tel"], ["inputmode", "tel"], ["autocomplete", "tel-national"], ["aria-required", "true"]]) await expect(phone).toHaveAttribute(attr!, value!);
  expect(await phone.getAttribute("maxlength")).toBeNull();
  expect(await phone.getAttribute("pattern")).toBeNull();
  await expect(page.getByTestId("terms-consent")).not.toBeChecked();
  await expect(page.getByTestId("terms-box")).toContainText("條款內容尚未提供。");
  await expect(page.getByTestId("terms-box").getByTestId("placeholder-tag")).toBeVisible();
  await expect(page.getByTestId("terms-box").getByRole("link")).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: /優惠/ })).toHaveCount(0);
  await expect(page.getByTestId("payment-method").getByRole("radio")).toHaveCount(0);
  // 真正的 DOM 順序；兩欄與送出均屬同一個 form。
  expect(await page.getByTestId("checkout-form").evaluate((form) => {
    const selectors = ['[data-testid="checkout-steps"]', '[data-testid="checkout-buyer"]', '[data-testid="checkout-title"]', '#timing-title', '[data-testid="payment-method"]', 'details', '[data-testid="checkout-refund"]', '[data-testid="terms-consent"]', '[data-testid="checkout-summary"]'];
    const nodes = selectors.map((s) => form.querySelector(s)!);
    return nodes.every((node, i) => i === 0 || !!(nodes[i - 1]!.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING));
  })).toBe(true);
});

test("E-P1-25 發票選填與統編格式驗證", async ({ page }) => {
  // 與訂單頁供報讀的示範帳號區隔，才能獨立驗證送出的統編沒有顯示。
  const taxId = "98765432";
  await open(page); await valid(page);
  await expect(page.getByTestId("tax-id")).toBeHidden();
  await page.getByTestId("invoice-toggle").click();
  await page.getByTestId("tax-id").fill("123");
  await page.getByTestId("create-order").click();
  await expect(page.getByTestId("tax-id-error")).toHaveText("統一編號須為 8 位數字。");
  await page.getByTestId("tax-id").fill(taxId);
  await expect(page.getByTestId("tax-id-error")).toHaveCount(0);
  await page.getByTestId("create-order").click();
  await expect(page.getByTestId("invoice-title-error")).toHaveText("填寫統一編號時，請一併填寫發票抬頭。");
  await page.getByTestId("invoice-title").fill("示範單位");
  await page.getByTestId("create-order").click();
  await expect(page).toHaveURL("/orders/K7Q2M9");
  const orderText = await page.locator("main").innerText();
  expect(orderText).not.toContain(taxId);
  expect(orderText).not.toMatch(/示範單位|0912|手機|同意/);
});

test("E-P1-26 空發票可建立；訂單連 FAQ、保留後五碼回報", async ({ page }) => {
  await open(page); await valid(page);
  await page.getByTestId("create-order").click();
  await expect(page).toHaveURL("/orders/K7Q2M9");
  await expect(page.getByTestId("order-code")).toHaveText("#K7Q2M9");
  await expect(page.getByTestId("account-number")).toHaveText("0000 1234 5678");
  await expect(page.getByTestId("order-faq-link")).toHaveAttribute("href", `${COURSE}#faq`);
  await expect(page.getByTestId("order-faq-link")).toHaveText("付款常見問題");
  expect(await page.locator("main").innerText()).not.toMatch(/原則上不提供自願性退款|手機號碼|統一編號|同意條款/);
  await page.getByLabel("您轉出帳號的後五碼").fill("12345");
  await page.getByTestId("report-submit").click();
  await expect(page.getByTestId("report-errors")).toBeVisible();
});

test("E-P1-27 手機與桌機版面、點擊區", async ({ page }, info) => {
  await open(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  expect((await page.getByTestId("create-order").boundingBox())!.height).toBeGreaterThanOrEqual(44);
  expect((await page.locator('label[for="terms-consent"]').boundingBox())!.height).toBeGreaterThanOrEqual(44);
  if (info.project.name === "desktop-1280") expect(await page.getByTestId("checkout-summary").evaluate((el) => getComputedStyle(el).position)).toBe("sticky");
});

test("E-P1-34 同意必勾、錯誤焦點、送出永不停用", async ({ page }) => {
  await open(page);
  await page.getByTestId("buyer-phone").fill("0912-345-678");
  const submit = page.getByTestId("create-order");
  await submit.focus(); await expect(submit).toBeFocused();
  // 包含 pending 的任何 disabled 屬性新增都記錄。
  await submit.evaluate((button) => {
    button.setAttribute("data-saw-disabled", "false");
    new MutationObserver(() => { if (button.hasAttribute("disabled")) button.setAttribute("data-saw-disabled", "true"); }).observe(button, { attributes: true, attributeFilter: ["disabled"] });
  });
  await submit.click();
  await expect(page).toHaveURL(CHECKOUT);
  await expect(page.getByTestId("checkout-errors")).toBeFocused();
  await expect(page.getByTestId("terms-error")).toHaveText("請先勾選同意條款，才能建立訂單。");
  await expect(page.getByTestId("terms-consent")).toHaveAttribute("aria-invalid", "true");
  await expect(submit).not.toHaveAttribute("disabled");
  await expect(submit).toHaveAttribute("data-saw-disabled", "false");
  await page.getByTestId("checkout-error-link-terms").click();
  await expect(page.getByTestId("terms-consent")).toBeFocused();
  await page.getByTestId("terms-consent").check();
  await expect(page.getByTestId("terms-error")).toHaveCount(0);
  await page.getByTestId("create-order").click();
  await expect(page).toHaveURL("/orders/K7Q2M9");
});

test("E-P1-35 手機必填與代表格式", async ({ page }) => {
  await open(page); await page.getByTestId("terms-consent").check();
  for (const phone of ["", "abc", "12345", "02-2345-6789", "+886912345678"]) {
    await page.getByTestId("buyer-phone").fill(phone);
    await page.getByTestId("create-order").click();
    await expect(page).toHaveURL(CHECKOUT);
    await expect(page.getByTestId("phone-error")).toHaveText(phone ? "手機號碼格式不正確。目前只接受台灣手機號碼，請輸入 09 開頭的 10 碼（例：0912-345-678）。" : "請填寫手機號碼。");
    await expect(page.getByTestId("terms-consent")).toBeChecked();
  }
  for (const phone of ["0912-345-678", "0912 345 678", "０９１２－３４５－６７８"]) {
    await open(page); await page.getByTestId("buyer-phone").fill(phone); await page.getByTestId("terms-consent").check();
    await page.getByTestId("create-order").click(); await expect(page).toHaveURL("/orders/K7Q2M9");
  }
});

test("E-P1-36 多重錯誤順序、連結聚焦、保留值與發票開合", async ({ page }) => {
  await open(page); await page.getByTestId("invoice-toggle").click();
  await page.getByTestId("tax-id").fill("123");
  await page.getByTestId("create-order").click();
  const summary = page.getByTestId("checkout-errors");
  await expect(summary).toBeFocused();
  await expect(summary).toContainText("有 3 個欄位需要修正");
  await expect(summary.locator("a")).toHaveText(["請填寫手機號碼。", "統一編號須為 8 位數字。", "請先勾選同意條款，才能建立訂單。"]);
  expect((await summary.boundingBox())!.y).toBeGreaterThanOrEqual(0);
  await expect(page.getByTestId("tax-id")).toHaveValue("123");
  await expect(page.getByTestId("tax-id")).toBeVisible();
  for (const [link, field] of [["phone", "buyer-phone"], ["taxid", "tax-id"], ["terms", "terms-consent"]]) {
    await page.getByTestId(`checkout-error-link-${link}`).click(); await expect(page.getByTestId(field!)).toBeFocused();
  }
  await page.getByTestId("tax-id").fill(""); await valid(page);
  await page.getByTestId("create-order").click(); await expect(page).toHaveURL("/orders/K7Q2M9");
});

test("手機登入交接：只恢復手機，同意與發票不跨登入", async ({ page }) => {
  await open(page); await valid(page); await page.getByTestId("invoice-toggle").click();
  await page.getByTestId("tax-id").fill("12345678"); await page.getByTestId("invoice-title").fill("示範單位");
  await expect(page.getByTestId("checkout-login")).toHaveAttribute("href", `/login?next=${encodeURIComponent(CHECKOUT)}`);
  await page.getByTestId("checkout-login").click();
  await expect(page).toHaveURL(`/login?next=${encodeURIComponent(CHECKOUT)}`);
  await open(page);
  await expect(page.getByTestId("buyer-phone")).toHaveValue("0912-345-678");
  await expect(page.getByTestId("terms-consent")).not.toBeChecked();
  await page.getByTestId("invoice-toggle").click();
  await expect(page.getByTestId("tax-id")).toHaveValue(""); await expect(page.getByTestId("invoice-title")).toHaveValue("");
});

test("手機暫存：取消購買與一般離開均清除", async ({ page }) => {
  await open(page); await page.getByTestId("buyer-phone").fill("0912-345-678");
  await page.getByRole("link", { name: "先不購買，回到課程" }).click(); await expect(page).toHaveURL(COURSE);
  await open(page); await expect(page.getByTestId("buyer-phone")).toHaveValue("");
  await page.getByTestId("buyer-phone").fill("0912-345-678"); await page.goto("/");
  await open(page); await expect(page.getByTestId("buyer-phone")).toHaveValue("");
});

test("手機暫存：成功建立訂單後清除", async ({ page }) => {
  await open(page); await valid(page); await page.getByTestId("create-order").click();
  await expect(page).toHaveURL("/orders/K7Q2M9");
  await open(page); await expect(page.getByTestId("buyer-phone")).toHaveValue("");
  await expect(page.getByTestId("terms-consent")).not.toBeChecked();
});

test("瀏覽器返回：登入交接消耗一次，發票與同意清空", async ({ page }) => {
  await open(page); await valid(page); await page.getByTestId("invoice-toggle").click();
  await page.getByTestId("tax-id").fill("12345678"); await page.getByTestId("invoice-title").fill("示範單位");
  await page.getByTestId("checkout-login").click();
  await expect(page).toHaveURL(`/login?next=${encodeURIComponent(CHECKOUT)}`);
  await page.goBack();
  await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
  await expect(page.getByTestId("buyer-phone")).toHaveValue("0912-345-678");
  await expect(page.getByTestId("terms-consent")).not.toBeChecked();
  if (!(await page.getByTestId("tax-id").isVisible())) await page.getByTestId("invoice-toggle").click();
  await expect(page.getByTestId("tax-id")).toHaveValue(""); await expect(page.getByTestId("invoice-title")).toHaveValue("");
  await page.reload();
  await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
  await expect(page.getByTestId("buyer-phone")).toHaveValue("");
});

test("瀏覽器返回：一般 SPA 離開與成功建立後手機清空", async ({ page }) => {
  await open(page); await valid(page);
  await page.getByRole("link", { name: "先不購買，回到課程" }).click(); await expect(page).toHaveURL(COURSE);
  await page.goBack();
  await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
  await expect(page.getByTestId("buyer-phone")).toHaveValue("");
  await expect(page.getByTestId("terms-consent")).not.toBeChecked();
  await valid(page); await page.getByTestId("create-order").click(); await expect(page).toHaveURL("/orders/K7Q2M9");
  await page.goBack();
  await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
  await expect(page.getByTestId("buyer-phone")).toHaveValue("");
  await expect(page.getByTestId("terms-consent")).not.toBeChecked();
});
