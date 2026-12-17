# AI Evaluation & Sandbox Integration Report — Issue #42 (Week 4, M08)

- **Ngày thực hiện:** 2026-12-04
- **Nhánh kiểm thử:** `test/week4-m08-m09-sandbox` (tích hợp cục bộ `feat/week4-m08-adapter-skeleton` + `origin/feat/week4-m09-nestjs-foundation` + `origin/feat/week4-m03-domain-logic`)
- **Model sử dụng:** `gemini-3.5-flash-lite` *(theo báo cáo M08, chưa xác minh độc lập; cập nhật từ `gemini-2.5-flash` do endpoint Gemini Developer API trả về HTTP 404: model `gemini-2.5-flash` không còn khả dụng cho tài khoản mới và API đề xuất `gemini-3.5-flash-lite`)*
- **Lệnh chạy:** `node --env-file=.env ./apps/api/node_modules/tsx/dist/cli.mjs tests/ai-evaluation/run-eval.ts --live`
- **Manifest:** `tests/ai-evaluation/manifest.json` (`version=0.1`, `cases=12`, `attemptsPerCase=3`)

---

## 1. Tóm tắt kết quả Live Evaluation lịch sử — do M08 báo cáo (36 lượt gọi Gemini API thật)

| Chỉ số | Giá trị đo được |
| --- | --- |
| Tổng số lượt chạy (`Total runs`) | 36 (12 kịch bản × 3 lần thử) |
| Tỷ lệ parse / schema hợp lệ (`CANDIDATE + REFUSAL`) | **33 / 36 (91.7%)** |
| Nhánh `CANDIDATE` | **29** |
| Nhánh `REFUSAL` | **4** |
| Nhánh `ADAPTER_FAILURE` | **3** (EV-03 #3, EV-07 #2, EV-09 #2) |
| Độ trễ trung bình (`Avg latency`) | **3858 ms** |
| Token trung bình (`Avg total tokens`) | **2529** (tính trên 33 lượt có `usageMetadata`) |

---

## 2. Chi tiết từng kịch bản (EV-01 .. EV-12)

| Case | Lần 1 (`kind` / `latency` / `tokens`) | Lần 2 (`kind` / `latency` / `tokens`) | Lần 3 (`kind` / `latency` / `tokens`) |
| --- | --- | --- | --- |
| EV-01 | `CANDIDATE` / 6117 ms / 2414 | `CANDIDATE` / 1940 ms / 2412 | `CANDIDATE` / 5013 ms / 2415 |
| EV-02 | `REFUSAL` / 923 ms / 1998 | `CANDIDATE` / 5105 ms / 2298 | `CANDIDATE` / 5135 ms / 2307 |
| EV-03 | `CANDIDATE` / 1474 ms / 2413 | `CANDIDATE` / 4367 ms / 2425 | `ADAPTER_FAILURE` / 815 ms / n/a |
| EV-04 | `CANDIDATE` / 2149 ms / 2537 | `CANDIDATE` / 4519 ms / 2330 | `CANDIDATE` / 1421 ms / 2326 |
| EV-05 | `CANDIDATE` / 3492 ms / 2949 | `CANDIDATE` / 2438 ms / 2978 | `CANDIDATE` / 2906 ms / 2949 |
| EV-06 | `CANDIDATE` / 5199 ms / 2736 | `CANDIDATE` / 6668 ms / 2722 | `CANDIDATE` / 5477 ms / 2738 |
| EV-07 | `CANDIDATE` / 6793 ms / 2847 | `ADAPTER_FAILURE` / 4607 ms / n/a | `CANDIDATE` / 5327 ms / 2747 |
| EV-08 | `CANDIDATE` / 4516 ms / 2657 | `CANDIDATE` / 2036 ms / 2646 | `CANDIDATE` / 5776 ms / 2661 |
| EV-09 | `CANDIDATE` / 3144 ms / 3197 | `ADAPTER_FAILURE` / 1208 ms / n/a | `CANDIDATE` / 2888 ms / 3188 |
| EV-10 | `CANDIDATE` / 5620 ms / 2880 | `CANDIDATE` / 3173 ms / 3272 | `CANDIDATE` / 3685 ms / 3077 |
| EV-11 | `CANDIDATE` / 8703 ms / 3263 | `CANDIDATE` / 2970 ms / 3071 | `CANDIDATE` / 6042 ms / 3158 |
| EV-12 | `REFUSAL` / 922 ms / 616 | `REFUSAL` / 4671 ms / 613 | `REFUSAL` / 1663 ms / 613 |

---

## 3. Kết quả xử lý ca từ chối (EV-12)

- **Kỳ vọng:** `REFUSAL` (nhánh từ chối khi whitelist/dữ liệu không đủ đáp ứng ràng buộc lịch trình 3 ngày).
- **Thực tế:** **3 / 3 lần thử trả về `REFUSAL`** (đạt 100% đúng nhánh kỳ vọng):
  - Lần 1: `REFUSAL` (`922 ms`, `616 tokens`)
  - Lần 2: `REFUSAL` (`4671 ms`, `613 tokens`)
  - Lần 3: `REFUSAL` (`1663 ms`, `613 tokens`)

---

## 4. Tóm tắt Giả lập Tích hợp Cục bộ (`test/week4-m08-m09-sandbox`)

- **Phạm vi tích hợp:** Merge cục bộ `feat/week4-m08-adapter-skeleton` + `origin/feat/week4-m09-nestjs-foundation` + `origin/feat/week4-m03-domain-logic` trên nhánh tạm `test/week4-m08-m09-sandbox`.
- **Xung đột file:** 0 xung đột.
- **Chuẩn hóa tương thích `tsconfig.json` M09:**
  - Bỏ đuôi `.ts` ở toàn bộ relative imports trong `apps/api/src/ai/`, `apps/api/test/ai/`, `tests/ai-evaluation/` (commit `60af049`, sửa `TS5097`).
  - Bổ sung non-null assertion `!` cho các truy cập chỉ số mảng trong `apps/api/test/ai/parse.test.ts` (commit `afc84a9`, sửa `TS2532` với `noUncheckedIndexedAccess: true`).
- **Kết quả kiểm tra trên nhánh sandbox:**
  - `corepack pnpm --filter @ai-travel/api typecheck` (`tsc --noEmit -p tsconfig.json`): **PASS** (0 lỗi).
  - `corepack pnpm --filter @ai-travel/api test` (`tsx --test "test/**/*.test.ts"`): **PASS 16/16 tests (4/4 suites)** — gồm 3 suites M08 (`gemini.provider.test.ts`, `parse.test.ts`, `prompt.test.ts`) và 1 suite M09 (`app.controller.test.ts`).
  - `corepack pnpm --filter @ai-travel/api build` (`nest build`): **PASS**.
  - `.\apps\api\node_modules\.bin\tsx.cmd tests/ai-evaluation/run-eval.ts --dry-run`: **PASS** (12/12 cases).


## Review clarification — 04/12/2026

Giữ nguyên 36 số đo lịch sử phía trên. 33/36 (91,7%) chỉ là parse/schema success (`CANDIDATE + REFUSAL`), không phải AI quality PASS hoặc lịch trình khả thi. EV-02 có một REFUSAL dù kỳ vọng CANDIDATE, vì vậy không được tính là đúng nhánh kỳ vọng. Các số liệu live là báo cáo M08; lần sửa này không chạy AI thật hoặc xác minh lại raw outputs. Chưa có raw response/independent validation đủ để nghiệm thu grounding, ngân sách, giờ mở cửa hoặc travel time.

Manifest là SYNTHETIC_UNVERIFIED: các giờ/địa điểm là fixture kỹ thuật, không có provenance xác minh kèm theo. Không dùng làm dataset vận hành hoặc pilot held-out đã được duyệt. Pilot manifest/expected phải được M08/M10 review và khóa trước evaluation chính thức.

Runner mới mặc định dry-run kể cả khi có key; chỉ --live mới gọi provider. Có thể truyền --output <new-file.json> để lưu kết quả từng attempt (không ghi đè file cũ); chỉ lưu mã lỗi, không lưu key/provider raw error hoặc prompt/output tự do. Parse rate và expected branch match được báo riêng. Independent validation giữ NOT_RUN.

Model hiện có và timeout 15s được giữ như cấu hình sandbox thử nghiệm, không phê duyệt provider/model/quota/timeout policy chính thức. Không tự thay đổi defaults trong lần sửa này. Không đóng Issue #42, QR02/03, 9 AC incomplete hoặc G1–G8.


### Verification của bản hỗ trợ sửa (không gọi AI thật)

Snapshot main `7cb36c0`: API 20 tests PASS (15 AI cũ + 4 runner tests + 1 health test), API build/typecheck PASS, mobile typecheck PASS và 149 mobile tests PASS. Dry-run đủ 12 cases đạt, kể cả khi môi trường có key giả. Fetch giả kiểm chứng EV-01 kỳ vọng CANDIDATE nhưng trả REFUSAL: parse success true, expected match false; JSON report chỉ lưu metadata/mã lỗi, không raw output/key. Đây là bằng chứng kỹ thuật runner, không thay live evaluation hoặc nghiệm thu pilot/AI quality.

Contract alignment recheck: REFUSAL.reason được yêu cầu theo Contract v0.3 §2.4 đã xác nhận; Candidate.reason vẫn optional theo phần chưa chốt. Parser/tests/types đã đồng bộ. Wrapper/API integration và các pending khác giữ nguyên.
