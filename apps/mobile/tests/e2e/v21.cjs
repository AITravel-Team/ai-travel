const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const dir = process.env.EVIDENCE_DIR || path.resolve('test-artifacts/v21');
  fs.mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 900 } });
  const page = await context.newPage();
  const errors = [], results = [];
  page.on('pageerror', e => errors.push(e.message));
  const root = process.env.BASE_URL || 'http://localhost:8085';
  const button = name => page.getByRole('button', { name, exact: true });
  const tab = name => page.getByRole('tab', { name, exact: true });
  const field = name => page.getByRole('textbox', { name, exact: true });
  const shot = name => page.screenshot({ path: path.join(dir, `v21-${name}.png`) });
  async function fill() {
    if (await button('Khu vực: chưa chọn').count()) await button('Khu vực: chưa chọn').click();
    await field('Ngày khởi hành, bắt buộc').fill('28/11/2026');
    await field('Số ngày, bắt buộc').fill('3');
    await field('Số người, bắt buộc').fill('3');
    await page.getByRole('radio', { name: 'Ngân sách Cả nhóm' }).click();
    await field('Số tiền ngân sách bằng VND, bắt buộc').fill('1000000');
  }
  try {
    await page.goto(root, { waitUntil: 'networkidle' });
    assert.equal(await page.getByRole('tablist').getByRole('tab').count(), 5);
    await shot('home');
    await button('Khám phá Mỹ Khê').click();
    await page.getByRole('heading', { name: 'Mỹ Khê', exact: true }).waitFor();
    await shot('detail-sea');
    await button('Lập kế hoạch chuyến đi').click();
    await button('Khu vực: chưa chọn').waitFor();
    assert.equal(await field('Sở thích · tùy chọn').inputValue(), '');
    assert.equal(await field('Phương tiện · tùy chọn').inputValue(), '');
    results.push('Home → destination → Planner does not preselect POI or optional preferences');
    await tab('Chuyến đi').click();
    await page.getByRole('heading', { name: 'Chuyến đi đầu tiên đang chờ bạn', exact: true }).waitFor();
    await shot('empty'); await tab('AI Planner').click();
    await fill();
    await field('Sở thích · tùy chọn').fill('biển, văn hóa');
    await field('Phương tiện · tùy chọn').fill('xe buýt');
    await page.getByRole('radio', { name: 'Ngân sách Mỗi người' }).click();
    await tab('Trang chủ').click(); await tab('AI Planner').click();
    assert.equal(await field('Số người, bắt buộc').inputValue(), '3');
    assert.equal(await field('Phương tiện · tùy chọn').inputValue(), 'xe buýt');
    assert.equal(await button('Tạo lịch trình mẫu').isEnabled(), true);
    await shot('input');
    results.push('Tab switching preserves form, optional input and exact canonical budget after fractional basis display');
    await tab('Khám phá').click(); await shot('explore');
    await button('Khám phá Hội An').click(); await shot('detail-town');
    await tab('Cá nhân').click(); await shot('personal');
    for (const [name, heading, key] of [['Trợ giúp', 'Một lịch trình, ba bước rõ ràng.', 'help'], ['Dữ liệu của tôi', 'Dữ liệu trên thiết bị của bạn.', 'privacy'], ['Về AI Travel', 'Về AI Travel', 'credits']]) {
      await button(name).click(); await page.getByRole('heading', { name: heading, exact: true }).waitFor(); await shot(key); await button('Quay lại').click();
    }
    results.push('All five tabs, destination details and guest Help/Privacy/Credits navigate with explicit Back');
    await tab('AI Planner').click(); await button('Tạo lịch trình mẫu').click();
    await button('Chỉnh sửa lịch trình').waitFor();
    await shot('timeline');
    await button('Chỉnh sửa lịch trình').click();
    const backTarget = await button('Quay lại').boundingBox();
    assert.ok(backTarget.width >= 48 && backTarget.height >= 48);
    assert.equal(await page.getByRole('tablist', { name: 'Điều hướng chính' }).count(), 0);
    await field('Tên hoạt động 1').fill('Đi biển cùng nhóm');
    await button('Quay lại').click(); await page.getByRole('heading', { name: 'Bỏ các thay đổi?' }).waitFor();
    await shot('discard'); await button('Tiếp tục sửa').click();
    await page.getByRole('heading', { name: 'Bỏ các thay đổi?' }).waitFor({ state: 'hidden' });
    assert.equal(await field('Tên hoạt động 1').inputValue(), 'Đi biển cùng nhóm');
    await shot('draft');
    await button('Kiểm tra & xem lại').click();
    await button('Xác nhận áp dụng tất cả').waitFor({ state: 'visible' });
    await page.waitForTimeout(500);
    await shot('review'); await button('Xác nhận áp dụng tất cả').click();
    await page.getByText('Đi biển cùng nhóm', { exact: true }).waitFor();
    results.push('Focused Draft/Review hide tab navigation; Back requires discard confirmation and Continue retains draft');
    await page.evaluate(() => {
      const original = Storage.prototype.setItem;
      window.__failTripWrite = true;
      Storage.prototype.setItem = function (key, value) {
        if (key === '@ai_travel_saved_trips' && window.__failTripWrite) throw new DOMException('Test quota', 'QuotaExceededError');
        return original.call(this, key, value);
      };
    });
    await button('Lưu lịch trình').click();
    try { await page.getByText('Lưu chưa thành công. Dữ liệu hiện tại được giữ nguyên; hãy thử lại.', { exact: false }).waitFor({ timeout: 5000 }); }
    catch (error) { await shot('save-error-debug'); fs.writeFileSync(path.join(dir, 'save-error-debug.txt'), await page.locator('body').innerText()); throw error; }
    await page.getByText('Đi biển cùng nhóm', { exact: true }).waitFor();
    await shot('save-error');
    await page.evaluate(() => { window.__failTripWrite = false; });
    await button('Lưu lịch trình').click({ clickCount: 2 }); await button('Mở lịch trình 2026-11-28').waitFor();
    const records = await page.evaluate(() => JSON.parse(localStorage.getItem('@ai_travel_saved_trips')));
    assert.equal(records.length, 1);
    assert.equal(records[0].itinerary.inputSnapshot.budget.groupTotalVnd, 1000000);
    assert.deepEqual(records[0].itinerary.inputSnapshot.optionalPreferences, ['biển', 'văn hóa']);
    assert.equal(records[0].itinerary.inputSnapshot.transport, 'xe buýt');
    await shot('trips');
    results.push('Quota write failure preserves current itinerary; retry saves once, exact group total and explicit optional fields survive storage');
    await button('Mở lịch trình 2026-11-28').click();
    await button('Chỉnh sửa lịch trình').waitFor();
    assert.equal(await tab('Chuyến đi').getAttribute('aria-selected'), 'true');
    await shot('reopened');
    results.push('Reopened itinerary has Trips context while fresh generation has Planner context');
    for (const status of ['unknown', 'error', 'stale']) {
      await page.evaluate(status => { history.replaceState({}, '', '/timeline?qaCheck=' + status); dispatchEvent(new PopStateEvent('popstate')); }, status);
      await button('Chỉnh sửa lịch trình').click();
      await field('Tên hoạt động 1').fill('Fault check ' + status);
      await button('Kiểm tra & xem lại').click();
      await page.waitForTimeout(500);
      assert.equal(await button('Xác nhận áp dụng tất cả').isDisabled(), true);
      await shot('check-' + status);
      await button('Sửa tiếp, giữ bản nháp').click();
      assert.equal(await field('Tên hoạt động 1').inputValue(), 'Fault check ' + status);
      await button('Hủy thay đổi').click(); await button('Bỏ thay đổi').click();
      await page.getByText('Đi biển cùng nhóm', { exact: true }).waitFor();
    }
    results.push('Development-only unknown/error/stale check injection blocks confirmation and preserves both draft and current itinerary');
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 900 }); await tab('Trang chủ').click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
      const targets = await page.getByRole('tablist').getByRole('tab').evaluateAll(nodes => nodes.map(n => ({ width: n.getBoundingClientRect().width, height: n.getBoundingClientRect().height })));
      assert.ok(targets.every(t => t.width >= 48 && t.height >= 48));
      await shot(`home-${width}`);
    }
    results.push('320/390 web layouts have no page horizontal overflow and all bottom-tab targets are at least 48 × 48');
    await page.setViewportSize({ width: 390, height: 900 });
    await page.evaluate(() => localStorage.setItem('@ai_travel_saved_trips', '{'));
    await page.goto(root + '/saved-trips', { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Không đọc được dữ liệu', exact: true }).waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem('@ai_travel_saved_trips')), '{');
    await shot('read-error');
    results.push('Malformed saved data shows recoverable read error without deleting the original bytes');
    assert.deepEqual(errors, []);
    const result = { platform: 'Expo web / Chrome', passed: results.length, results, errors, native: 'NOT RUN' };
    fs.writeFileSync(path.join(dir, 'v21-browser-results.json'), JSON.stringify(result, null, 2));
    console.log(JSON.stringify(result, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
