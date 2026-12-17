# W4-10 — Biến thể native API 37 đã đưa vào lượt chạy

Baseline catalog: [W4-20261203-002](../executions/W4-20261203-002.md) ghi 38 nhóm ban đầu (37 PASS/1 NOT RUN, 42 attempts lịch sử). [W4-20261203-004](../executions/W4-20261203-004.md) bổ sung variants; [W4-20261203-005](../executions/W4-20261203-005.md) chỉ triage lại keyboard. 44 nhóm hiện vẫn 41 PASS/1 FAIL/2 NOT RUN; lịch sử có 52 attempts (41 PASS/5 FAIL/6 NOT RUN). Đây không phải số AC nghiệm thu; retest mới chưa tạo PASS và không xóa lịch sử.

Nguồn: [case gốc](test-cases.md), [kế hoạch](../planning/android-api37-test-plan.md), [baseline/build](../evidence/W4-20261203-002/baseline-manifest.json), [raw summary](../evidence/W4-20261203-002/native-summary.json), [lịch sử collector/harness](../evidence/W4-20261203-002/collector-notes.md).

Dữ liệu dùng chung: frontend mock FX-01, hook FX-02/error và FX-03/unknown có sẵn; khu vực Đà Nẵng–Hội An, ngày 04/12/2026 theo ngày điểm đến +1 của lượt này, 2 ngày, 3 người, 300000 VND/người = 900000 VND nhóm, optional trống. Biến thể biên/đổi tiền có dữ liệu riêng trong bước và actual. Không dùng đây làm fixture release M02.

Môi trường: Android 17/API 37, emulator-5554, Expo Go 58.0.5 + Metro, app Expo 58.0.26; commit/source hashes xem baseline. Không có APK offline hoặc API/AI thật trong lượt này.

PASS áp dụng đúng assertion đã ghi; giữ giới hạn từng mục. Một số expected của kịch bản rộng hơn phần có observer; ví dụ required input ban đầu chỉ kiểm disabled/lỗi chữ, không tự suy mọi field khác hoặc số request. Case tích hợp gốc chưa được nâng thành PASS.

<a id="tc-w4-013-a37-01"></a>
## TC-W4-013-A37-01 — Valid five required business inputs, guest

- **Truy vết:** [AC-013](../../../../docs/product/acceptance-criteria.md#ac-013); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-013).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Select region/date/days/people/budget and basis
  2. Leave optional empty
  3. Inspect action and group total
- **Then / expected của biến thể:** Create enabled without login; total group 900000 VND.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-013-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-013-A37-01/after.png).
- **Giới hạn:** Form readiness only; generation success tested separately.

<a id="tc-w4-013-a37-02"></a>
## TC-W4-013-A37-02 — Generate mock and open Timeline

- **Truy vết:** [AC-013](../../../../docs/product/acceptance-criteria.md#ac-013); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-013).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Submit valid form
  2. Wait for Timeline
  3. Read budget and mock disclosure
- **Then / expected của biến thể:** Timeline mock opens with group total 900000 VND and mock disclosure.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-013-A37-02/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-013-A37-02/after.png).
- **Giới hạn:** No claim of real AI or full feasibility.

<a id="tc-w4-014-a37-01"></a>
## TC-W4-014-A37-01 — Empty form does not enable generation

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Open AI Planner
  2. Inspect create action without entering data
- **Then / expected của biến thể:** Create action disabled; planner remains visible.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-01/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-014-a37-02"></a>
## TC-W4-014-A37-02 — Required date, blank

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace date with ''
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-02/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-02/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-014-a37-03"></a>
## TC-W4-014-A37-03 — Required date, spaces

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace date with '   '
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-03/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-03/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-014-a37-04"></a>
## TC-W4-014-A37-04 — Required days, blank

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace days with ''
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-04/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-04/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-014-a37-05"></a>
## TC-W4-014-A37-05 — Required days, spaces

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace days with '   '
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-05/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-05/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-014-a37-06"></a>
## TC-W4-014-A37-06 — Required people, blank

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace people with ''
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-06/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-06/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-014-a37-07"></a>
## TC-W4-014-A37-07 — Required people, spaces

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace people with '   '
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-07/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-07/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-014-a37-08"></a>
## TC-W4-014-A37-08 — Required budget, blank

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace budget with ''
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-08/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-08/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-014-a37-09"></a>
## TC-W4-014-A37-09 — Required budget, spaces

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-014).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. All other fields valid
  2. Replace budget with '   '
  3. Blur and inspect error/action
  4. Restore valid field
- **Then / expected của biến thể:** Generation disabled and textual validation error; other fields retained.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-09/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-014-A37-09/after.png).
- **Giới hạn:** Cannot prove zero request count from UI; formatter may normalize whitespace; observation includes actual input.

<a id="tc-w4-015-a37-01"></a>
## TC-W4-015-A37-01 — days boundary 0

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter days=0
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=False; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-01/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-015-a37-02"></a>
## TC-W4-015-A37-02 — days boundary 1

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter days=1
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=True; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-02/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-02/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-015-a37-03"></a>
## TC-W4-015-A37-03 — days boundary 3

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter days=3
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=True; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-03/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-03/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-015-a37-04"></a>
## TC-W4-015-A37-04 — days boundary 4

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter days=4
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=False; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-04/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-04/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-015-a37-05"></a>
## TC-W4-015-A37-05 — people boundary 0

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter people=0
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=False; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-05/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-05/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-015-a37-06"></a>
## TC-W4-015-A37-06 — people boundary 1

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter people=1
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=True; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-06/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-06/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-015-a37-07"></a>
## TC-W4-015-A37-07 — people boundary 10

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter people=10
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=True; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-07/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-07/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-015-a37-08"></a>
## TC-W4-015-A37-08 — people boundary 11

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-015).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Other inputs valid
  2. Enter people=11
  3. Inspect create state
  4. Restore input
- **Then / expected của biến thể:** Create enabled=False; approved range only.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-08/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-015-A37-08/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-016-a37-01"></a>
## TC-W4-016-A37-01 — Optional fields remain unselected

- **Truy vết:** [AC-016](../../../../docs/product/acceptance-criteria.md#ac-016); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-016).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Inspect optional inputs after required fields entered
- **Then / expected của biến thể:** No user preference or transport automatically selected.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-016-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-016-A37-01/after.png).
- **Giới hạn:** UI only; payload mode/ETA not instrumented.

<a id="tc-w4-017-a37-01"></a>
## TC-W4-017-A37-01 — Error text and native semantics at font scale 1.0

- **Truy vết:** [AC-017](../../../../docs/product/acceptance-criteria.md#ac-017); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-017).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Set font_scale=1.0
  2. Set days=0
  3. Inspect error text, disabled action, keyboard and semantics
  4. Restore days=2
- **Then / expected của biến thể:** Error has textual signal and input label/state remains exposed.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-accessibility-003/TC-W4-017-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-accessibility-003/TC-W4-017-A37-01/after.png).
- **Giới hạn:** Screenshot review separate; no TalkBack audio, contrast measurement, full focus order or complete 48dp hit-area assertion.

<a id="tc-w4-017-a37-02"></a>
## TC-W4-017-A37-02 — Error text and native semantics at font scale 2.0

- **Truy vết:** [AC-017](../../../../docs/product/acceptance-criteria.md#ac-017); FR-005 / US-005 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-017).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Set font_scale=2.0
  2. Set days=0
  3. Inspect error text, disabled action, keyboard and semantics
  4. Restore days=2
- **Then / expected của biến thể:** Error has textual signal and input label/state remains exposed.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-accessibility-005/TC-W4-017-A37-02/result.json), [ảnh](../evidence/W4-20261203-002/native-accessibility-005/TC-W4-017-A37-02/after.png).
- **Giới hạn:** Screenshot review separate; no TalkBack audio, contrast measurement, full focus order or complete 48dp hit-area assertion.
- **Lịch sử:** [NOT RUN — native-accessibility-003](../evidence/W4-20261203-002/native-accessibility-003/TC-W4-017-A37-02/result.json) → [NOT RUN — native-accessibility-004](../evidence/W4-20261203-002/native-accessibility-004/TC-W4-017-A37-02/result.json) → [PASS — native-accessibility-005](../evidence/W4-20261203-002/native-accessibility-005/TC-W4-017-A37-02/result.json). Không ghi đè lần trước.

<a id="tc-w4-020-a37-01"></a>
## TC-W4-020-A37-01 — Budget basis 5 round trips

- **Truy vết:** [AC-020](../../../../docs/product/acceptance-criteria.md#ac-020); FR-006 / US-006 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-020).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Start at 900000 group, 3 people
  2. Switch group/person five times without editing
- **Then / expected của biến thể:** Group total remains 900000 VND each switch.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-020-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-020-A37-01/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-021-a37-01"></a>
## TC-W4-021-A37-01 — Fractional per-person display preserves total

- **Truy vết:** [AC-021](../../../../docs/product/acceptance-criteria.md#ac-021); FR-006 / US-006 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-021).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Set group 1000000, people 3
  2. Switch person then group
- **Then / expected của biến thể:** Approximate per-person label; group total unchanged 1000000.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-input-001/TC-W4-021-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-input-001/TC-W4-021-A37-01/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-031-a37-01"></a>
## TC-W4-031-A37-01 — Generation error returns to form with same input

- **Truy vết:** [AC-031](../../../../docs/product/acceptance-criteria.md#ac-031); FR-008 / US-008 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-031).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Use existing qaScenario=error hook
  2. Fill and snapshot inputs
  3. Generate
  4. Return to form and compare inputs
- **Then / expected của biến thể:** Error shown, all four editable required inputs unchanged after return.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-recovery-002/TC-W4-031-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-recovery-002/TC-W4-031-A37-01/after.png).
- **Giới hạn:** Mock error UI and input retention only; current snapshot and real provider not instrumented.
- **Lịch sử:** [FAIL — native-recovery-001](../evidence/W4-20261203-002/native-recovery-001/TC-W4-031-A37-01/result.json) → [PASS — native-recovery-002](../evidence/W4-20261203-002/native-recovery-002/TC-W4-031-A37-01/result.json). Không ghi đè lần trước.

<a id="tc-w4-031-a37-02"></a>
## TC-W4-031-A37-02 — Explicit retry of deterministic mock error

- **Truy vết:** [AC-031](../../../../docs/product/acceptance-criteria.md#ac-031); FR-008 / US-008 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-031).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Trigger error
  2. Choose Retry
  3. Wait for error result again
  4. Return to form
- **Then / expected của biến thể:** Deterministic error hook can be retried without a false success.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-recovery-001/TC-W4-031-A37-02/result.json), [ảnh](../evidence/W4-20261203-002/native-recovery-001/TC-W4-031-A37-02/after.png).
- **Giới hạn:** No network retry count assertion; mock retry remaining error is not a provider recovery failure.

<a id="tc-w4-032-a37-01"></a>
## TC-W4-032-A37-01 — Unknown remains distinct and preserves form

- **Truy vết:** [AC-032](../../../../docs/product/acceptance-criteria.md#ac-032); FR-008 / US-008 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-032).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Use qaScenario=unknown
  2. Snapshot and submit input
  3. Inspect unknown state and return to form
- **Then / expected của biến thể:** Unknown wording, no automatic Timeline, input preserved; no copied error recovery.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-recovery-002/TC-W4-032-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-recovery-002/TC-W4-032-A37-01/after.png).
- **Giới hạn:** No raw current/storage observer; no conclusion for pending unknown recovery policy.
- **Lịch sử:** [FAIL — native-recovery-001](../evidence/W4-20261203-002/native-recovery-001/TC-W4-032-A37-01/result.json) → [PASS — native-recovery-002](../evidence/W4-20261203-002/native-recovery-002/TC-W4-032-A37-01/result.json). Không ghi đè lần trước.

<a id="tc-w4-033-a37-01"></a>
## TC-W4-033-A37-01 — Cancel mock generation without later UI navigation

- **Truy vết:** [AC-033](../../../../docs/product/acceptance-criteria.md#ac-033); FR-008 / US-008 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-033).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Generate with success hook
  2. Choose return while loading if observable
  3. Observe form across timer window
- **Then / expected của biến thể:** Form remains visible after cancellation.
- **Actual / kết quả:** **NOT RUN** ở lượt W4-20261203-002; retest W4-20261203-004 cũng **NOT RUN** vì loading/cancel window không bắt được. [Lượt trước](../evidence/W4-20261203-002/native-recovery-001/TC-W4-033-A37-01/result.json), [retest](../evidence/W4-20261203-004/remaining-004/TC-W4-033-A37-01/result.json), [execution mới](../executions/W4-20261203-004.md).
- **Giới hạn:** Cancellation variant only; source clears timer, so does not establish a late response was delivered.
- **Lý do chưa đạt/chưa chạy:** Loading cancellation window not observed; do not infer PASS.

<a id="tc-w4-056-a37-01"></a>
## TC-W4-056-A37-01 — Edit two draft activities

- **Truy vết:** [AC-056](../../../../docs/product/acceptance-criteria.md#ac-056); FR-017 / US-014 / VI-2; Must.; [case gốc](test-cases.md#tc-w4-056).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Open editing
  2. Rename two activities and change their start times
- **Then / expected của biến thể:** Draft shows changed values and current-not-changed message; review enabled.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-056-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-056-A37-01/after.png).
- **Giới hạn:** UI draft values observed; current/poiId internal snapshot not supplied.

<a id="tc-w4-060-a37-01"></a>
## TC-W4-060-A37-01 — Review no-soft draft without auto apply

- **Truy vết:** [AC-060](../../../../docs/product/acceptance-criteria.md#ac-060); FR-018 / US-015 / VI-2; Must.; [case gốc](test-cases.md#tc-w4-060).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Check two changes
  2. Inspect diff and no-conflict state without Confirm
- **Then / expected của biến thể:** Review presents both changes; explicit Confirm available.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-060-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-060-A37-01/after.png).
- **Giới hạn:** UI review only; current identity/revision not exposed.

<a id="tc-w4-063-a37-01"></a>
## TC-W4-063-A37-01 — Invalid time range blocks native Confirm

- **Truy vết:** [AC-063](../../../../docs/product/acceptance-criteria.md#ac-063); FR-018 / US-015 / VI-2; Must.; [case gốc](test-cases.md#tc-w4-063).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Set first start 12:00 while end remains 10:30
  2. Check draft
- **Then / expected của biến thể:** Hard conflict shown and Confirm disabled.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-063-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-063-A37-01/after.png).
- **Giới hạn:** UI guard only; not a call to the apply boundary.

<a id="tc-w4-064-a37-01"></a>
## TC-W4-064-A37-01 — Wrong-revision result cannot enable Confirm

- **Truy vết:** [AC-064](../../../../docs/product/acceptance-criteria.md#ac-064); FR-018 / US-015 / VI-2; Must.; [case gốc](test-cases.md#tc-w4-064).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Generate QA current
  2. Use existing qaCheck=stale hook
  3. Rename draft activity
  4. Check and inspect Confirm
- **Then / expected của biến thể:** Wrong-revision check shows blocked state and disabled Confirm.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-gate-003/TC-W4-064-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-gate-003/TC-W4-064-A37-01/after.png).
- **Giới hạn:** Synthetic wrong-revision response; does not establish a real out-of-order network response.

<a id="tc-w4-069-a37-01"></a>
## TC-W4-069-A37-01 — Confirm no-soft batch

- **Truy vết:** [AC-069](../../../../docs/product/acceptance-criteria.md#ac-069); FR-019, FR-020 / US-016 / VI-2; Must.; [case gốc](test-cases.md#tc-w4-069).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Confirm reviewed draft
  2. Inspect Timeline for both names
- **Then / expected của biến thể:** Both changes visible on Timeline; no extra soft acknowledgment required.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-069-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-069-A37-01/after.png).
- **Giới hạn:** No-soft UI apply; no observer for number of reducer invocations or auto-save writes.

<a id="tc-w4-071-a37-01"></a>
## TC-W4-071-A37-01 — Discard keeps last confirmed Timeline

- **Truy vết:** [AC-071](../../../../docs/product/acceptance-criteria.md#ac-071); FR-021 / US-017 / VI-2; Must.; [case gốc](test-cases.md#tc-w4-071).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Discard invalid draft and confirm discard
  2. Inspect original confirmed time/name
- **Then / expected của biến thể:** Confirmed 09:15/name retained; discarded 12:00 not shown.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-071-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-071-A37-01/after.png).
- **Giới hạn:** Timeline UI state only; no raw saved record snapshot.

<a id="tc-w4-072-a37-01"></a>
## TC-W4-072-A37-01 — Keep draft from discard dialog

- **Truy vết:** [AC-072](../../../../docs/product/acceptance-criteria.md#ac-072); FR-021 / US-017 / VI-2; Must.; [case gốc](test-cases.md#tc-w4-072).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Open discard dialog from hard Review
  2. Choose Continue editing
  3. Return to draft
- **Then / expected của biến thể:** Previously edited 12:00 remains in draft.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-072-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-072-A37-01/after.png).
- **Giới hạn:** UI assertions only; not full AC acceptance.

<a id="tc-w4-077-a37-01"></a>
## TC-W4-077-A37-01 — Manual save then saved trip UI

- **Truy vết:** [AC-077](../../../../docs/product/acceptance-criteria.md#ac-077); FR-023 / US-019 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-077).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Save confirmed mock itinerary
  2. Wait for saved list
- **Then / expected của biến thể:** Saved list and success feedback appear.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-077-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-077-A37-01/after.png).
- **Giới hạn:** Feedback/list only; write completion/record ID/schema not independently observed.

<a id="tc-w4-077-a37-02"></a>
## TC-W4-077-A37-02 — Opened trip edit-save-reopen

- **Truy vết:** [AC-077](../../../../docs/product/acceptance-criteria.md#ac-077); FR-023 / US-019 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-077).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Edit opened trip
  2. Confirm and save
  3. Reopen and compare changed label
- **Then / expected của biến thể:** Updated label persists through save/reopen.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-077-A37-02/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-077-A37-02/after.png).
- **Giới hạn:** UI content persistence only; unchanged record ID/count requires raw storage snapshot.

<a id="tc-w4-079-a37-01"></a>
## TC-W4-079-A37-01 — Reopen saved itinerary with confirmed edits

- **Truy vết:** [AC-079](../../../../docs/product/acceptance-criteria.md#ac-079); FR-024 / US-019 / VI-1; Must.; [case gốc](test-cases.md#tc-w4-079).
- **Điều kiện/Given:** AI Travel mock loaded in compatible Expo Go on API 37; QA sample input.
- **When / bước thực hiện của runner:**
  1. Open selected saved trip
  2. Compare both names/start times
- **Then / expected của biến thể:** Saved content reopens with both confirmed edits.
- **Actual / kết quả:** **PASS**; [actual chi tiết](../evidence/W4-20261203-002/native-flow-001/TC-W4-079-A37-01/result.json), [ảnh](../evidence/W4-20261203-002/native-flow-001/TC-W4-079-A37-01/after.png).
- **Giới hạn:** Warm reopen within Expo Go, not offline cold-start; record identity not exposed.

<a id="tc-w4-111-a37-01"></a>
## TC-W4-111-A37-01 — Keyboard, focus sau lỗi và đóng IME

- **Truy vết:** [AC-111](../../../../docs/product/acceptance-criteria.md#ac-111); FR-005 / US-005 / VI-1; [case gốc](test-cases.md#tc-w4-111).
- **Điều kiện/Given:** AI Travel mock trên Expo Go, Android 17/API 37; form QA hợp lệ; keyboard cho physical input bật tạm.
- **When / bước thực hiện:** nhập days `0`; kiểm lỗi chữ và node focused; cuộn/focus budget; đóng keyboard và sửa lại days.
- **Then / expected:** lỗi được nêu bằng text; field invalid tiếp tục focus; sau đóng keyboard người dùng tiếp tục nhập được.
- **Actual / kết quả:** **FAIL / NOT VERIFIED**. W4-004 ghi được lỗi text và field focus, rồi Appium `is_keyboard_shown()` vẫn true sau hide; ảnh còn thanh Gboard nổi. Ba retest W4-005 không tạo kết quả xác nhận: hai FAIL dừng ở assertion/predicate hoặc chờ render, một NOT RUN vì Appium không ẩn được keyboard tại precondition. [Kết quả gốc](../evidence/W4-20261203-004/remaining-004/TC-W4-111-A37-01/result.json), [ảnh gốc](../evidence/W4-20261203-004/remaining-004/TC-W4-111-A37-01/after.png), [triage/retest](../executions/W4-20261203-005.md).
- **Giới hạn:** Có dấu hiệu harness/IME timing và Gboard overlay; chưa xác nhận defect ứng dụng. Input focus không phải TalkBack focus. Full AC-111 vẫn NOT RUN.

<a id="tc-w4-111-a37-02"></a>
## TC-W4-111-A37-02 — TAB chuyển focus giữa control

- **Truy vết:** [AC-111](../../../../docs/product/acceptance-criteria.md#ac-111); FR-005 / US-005 / VI-1; [case gốc](test-cases.md#tc-w4-111).
- **Điều kiện/Given:** AI Travel mock trên Expo Go, API 37; form QA hợp lệ, ngày 04/12/2026, 2 ngày, 3 người, 300.000 VND/người.
- **When / bước thực hiện:** focus ngày khởi hành rồi gửi ba Android TAB; ghi node thật đang focused.
- **Then / expected:** focus tiến qua các input/control có thể thao tác, giá trị hợp lệ còn nguyên.
- **Actual / kết quả:** **PASS** cho focus quan sát được: ngày → số ngày → số người → lựa chọn basis; CTA còn enabled. [Raw](../evidence/W4-20261203-004/remaining-004/TC-W4-111-A37-02/result.json), [ảnh](../evidence/W4-20261203-004/remaining-004/TC-W4-111-A37-02/after.png).
- **Giới hạn:** Bàn phím TAB, không phải TalkBack; không đặt quy tắc chính sách cho destination focus. AC-111 chưa PASS toàn phần.

<a id="tc-w4-111-a37-03"></a>
## TC-W4-111-A37-03 — Bounds mẫu ở font scale 1.0

- **Truy vết:** [AC-111](../../../../docs/product/acceptance-criteria.md#ac-111); FR-005 / US-005 / VI-1; [case gốc](test-cases.md#tc-w4-111).
- **Điều kiện/Given:** Android API 37, density 420 dpi, font scale 1.0.
- **When / bước thực hiện:** đo bounds native của CTA, hai lựa chọn basis và năm tab điều hướng; đổi px sang dp theo density.
- **Then / expected:** từng target được lấy mẫu đạt tối thiểu 48dp theo criterion được dẫn trong case.
- **Actual / kết quả:** **PASS** cho 8 target; kích thước nhỏ nhất đo được là 72.38dp theo chiều rộng và 56dp theo chiều cao. [Raw](../evidence/W4-20261203-004/remaining-004/TC-W4-111-A37-03/result.json), [ảnh](../evidence/W4-20261203-004/remaining-004/TC-W4-111-A37-03/after.png).
- **Giới hạn:** Bounds của element, không đo hitSlop, spacing, mọi control hoặc contrast. Font scale 2.0 tham chiếu lượt cũ [W4-20261203-002](../evidence/W4-20261203-002/native-accessibility-005/font-2.0/keyboard-and-error.png).

<a id="tc-w4-072-a37-02"></a>
## TC-W4-072-A37-02 — TAB trong dialog và tiếp tục sửa

- **Truy vết:** [AC-072](../../../../docs/product/acceptance-criteria.md#ac-072); FR-021 / US-017 / VI-2; [case gốc](test-cases.md#tc-w4-072).
- **Điều kiện/Given:** mock draft AI Travel có thay đổi QA `QA44 focus draft`.
- **When / bước thực hiện:** mở dialog bỏ thay đổi; TAB qua Tiếp tục sửa/Bỏ thay đổi; chọn tiếp tục; kiểm draft; chủ động bỏ draft QA qua UI.
- **Then / expected:** dialog có thể thao tác; Continue đóng dialog và giữ draft value; Discard không apply thay đổi.
- **Actual / kết quả:** **PASS** cho thao tác bàn phím và giữ giá trị draft. [Raw](../evidence/W4-20261203-004/remaining-004/TC-W4-072-A37-02/result.json), [ảnh](../evidence/W4-20261203-004/remaining-004/TC-W4-072-A37-02/after.png).
- **Giới hạn:** Chưa quan sát TalkBack focus trap/restore hoặc raw current/record.

<a id="tc-w4-029-a37-01"></a>
## TC-W4-029-A37-01 — Busy/loading disabled trên Android

- **Truy vết:** [AC-029](../../../../docs/product/acceptance-criteria.md#ac-029); FR-008 / US-008 / VI-1; [case gốc](test-cases.md#tc-w4-029).
- **Điều kiện/Given:** input mock hợp lệ, mock delay hiện có 700ms; không thay delay.
- **When / bước thực hiện:** submit một lần và lấy native UI khi request mock đang busy.
- **Then / expected:** loading hiện và action disabled trong thời gian xử lý.
- **Actual / kết quả:** **NOT RUN**; collector không bắt kịp cửa sổ 700ms. [Raw](../evidence/W4-20261203-004/remaining-004/TC-W4-029-A37-01/result.json).
- **Giới hạn:** Node busy/queue guards là logic layer riêng; native request count và spoken announcement chưa kiểm.

<a id="tc-w4-084-a37-01"></a>
## TC-W4-084-A37-01 — Mở record đã lưu khi offline warm

- **Truy vết:** [AC-084](../../../../docs/product/acceptance-criteria.md#ac-084); FR-024/025 / US-020 / VI-1; [case gốc](test-cases.md#tc-w4-084).
- **Điều kiện/Given:** record QA `QA API37` đã được lưu ở lượt trước; app Expo Go đã chạy, nội dung đã nạp.
- **When / bước thực hiện:** tắt Wi-Fi, gỡ `adb reverse tcp:8081`, mở record trong Trips; sau đó khôi phục mạng/reverse trong `finally`.
- **Then / expected:** nội dung record đã lưu mở được trong warm process không có Wi-Fi hay đường Metro reverse.
- **Actual / kết quả:** **PASS cho warm offline subset**; `QA API37` hiển thị. [Raw](../evidence/W4-20261203-004/remaining-004/TC-W4-084-A37-01/result.json), [ảnh](../evidence/W4-20261203-004/remaining-004/TC-W4-084-A37-01/after.png).
- **Giới hạn:** Process không khởi động lại; không xác minh cold-start bundle, schema 0.2, raw bytes hoặc record ID. Không phải full AC-084.
