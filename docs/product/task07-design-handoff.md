---
artifact: task07-design-handoff-checklist
version: "0.4"
created: 2026-11-30
status: design_execution_completed_pending_PO_acceptance
approval: approved_design_intent_final_visual_acceptance_pending
accepted_base: Task06_checklist_v0.1_PO-2026-11-30-05
authority: PO-2026-12-01-03
execution_authorized: documentation_and_Figma_only
figma_execution_authorized: true
---

# Task07 — Design Handoff Checklist & First-pass Specification

Checklist v0.1 là baseline Task06 lịch sử, v0.2 là Task07A preparation. Bản v0.3 cập nhật kết quả Figma theo [PO-2026-12-01-01](decision-log.md#po-2026-12-01-01). Mapping FR/US/AC/DH/HI bên dưới giữ nguồn; checkbox end-to-end chưa được tự đánh dấu chỉ vì đã có ảnh. [Kết quả thực thi/QA/node mới](task07-design-delta-plan.md#task07-execution-evidence) là nguồn evidence, không schema/API hoặc release approval. Giữ DS2.1 và archive35 frame trước sửa.

## 1. Baseline gap lịch sử — Task06/Task07A trước sửa

Task06 và Task07A đọc trực tiếp trang official `143:1625`: 35 frame, 178 destination references. Inventory/destination existence được kiểm bằng structural traversal; không tuyên bố links mọi nhánh đã click/semantically đúng, không render visual/a11y/native PASS.

- `timeline` đang hiện “Ngân sách nhóm · 3.000.000 VND”, “Dữ liệu mẫu”, CTA Lưu/Chỉnh sửa; chưa thể hiện breakdown/range cost, initial proposal ack tách biệt hoặc validation identity. Đây là gap Week3 so với Week2, không gọi thiết kế Week2 sai.
- `soft` đang hiện diff và “Xác nhận áp dụng tất cả”, chưa có explicit acknowledgment interaction/binding theo policy mới. Task07 phải thiết kế theo contract, không dùng nút Confirm làm ack ngầm.
- `privacy` hiện tập trung dữ liệu trên thiết bị/guest/không cloud. Trước realAI phải giải thích payload backend/provider thực tế; chưa được tự thêm retention hoặc hứa mọi dữ liệu chỉ local.
- Text/source trong Explore/detail là tham khảo chưa xác minh giá/giờ. Không đổi nhãn verified cho đẹp; chỉ cập nhật khi dataset evidence đủ.

## 2. Checklist theo nhóm — FR/US/AC/Figma có truy vết

Categories có thể cùng áp dụng: Reuse Existing, Update Required, New State Required, Pending Technical Contract; Out of Scope ở §3. “New state” có thể là section/modal/variant, không yêu cầu thêm route/frame không cần thiết.

<a id="dh-01"></a>

### DH-01 — home, explore, detail, detailSea

- **Frames:** [home](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [detailSea](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-712).
- **Categories:** Reuse Existing; Update Required; New State Required.
- **FR / US / AC nguồn:** [US-001](user-stories.md#us-001) → [FR-001](prd-functional-requirements.md#fr-001) → [AC-001](acceptance-criteria.md#ac-001), [AC-002](acceptance-criteria.md#ac-002), [AC-003](acceptance-criteria.md#ac-003); [US-002](user-stories.md#us-002) → [FR-002](prd-functional-requirements.md#fr-002) → [AC-004](acceptance-criteria.md#ac-004), [AC-005](acceptance-criteria.md#ac-005), [AC-006](acceptance-criteria.md#ac-006); [US-003](user-stories.md#us-003) → [FR-003](prd-functional-requirements.md#fr-003) → [AC-007](acceptance-criteria.md#ac-007), [AC-008](acceptance-criteria.md#ac-008), [AC-009](acceptance-criteria.md#ac-009); [US-004](user-stories.md#us-004) → [FR-004](prd-functional-requirements.md#fr-004) → [AC-010](acceptance-criteria.md#ac-010), [AC-011](acceptance-criteria.md#ac-011), [AC-012](acceptance-criteria.md#ac-012); [US-023](user-stories.md#us-023) → [FR-028](prd-functional-requirements.md#fr-028) → [AC-093](acceptance-criteria.md#ac-093), [AC-094](acceptance-criteria.md#ac-094); [US-024](user-stories.md#us-024) → [FR-029](prd-functional-requirements.md#fr-029) → [AC-095](acceptance-criteria.md#ac-095), [AC-096](acceptance-criteria.md#ac-096), [AC-097](acceptance-criteria.md#ac-097).
- **Task07 checklist:** [ ] Catalog nguồn/quyền/checkedAt/giờ/giá/unknown; no-results/filter khi Should; CTA Home giữ scope; map/pricefilter Could chưa tự thêm.
- **Dependencies / chưa khóa:** PD-01/03/07; TE-01/07; source image không là POI verification.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-02"></a>

### DH-02 — input, inputPerson, inputError

- **Frames:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [inputPerson](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1064), [inputError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1156).
- **Categories:** Reuse Existing; Update Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-005](user-stories.md#us-005) → [FR-005](prd-functional-requirements.md#fr-005) → [AC-013](acceptance-criteria.md#ac-013), [AC-014](acceptance-criteria.md#ac-014), [AC-015](acceptance-criteria.md#ac-015), [AC-016](acceptance-criteria.md#ac-016), [AC-017](acceptance-criteria.md#ac-017), [AC-018](acceptance-criteria.md#ac-018), [AC-111](acceptance-criteria.md#ac-111); [US-006](user-stories.md#us-006) → [FR-006](prd-functional-requirements.md#fr-006) → [AC-019](acceptance-criteria.md#ac-019), [AC-020](acceptance-criteria.md#ac-020), [AC-021](acceptance-criteria.md#ac-021), [AC-022](acceptance-criteria.md#ac-022); [US-009](user-stories.md#us-009) → [FR-009](prd-functional-requirements.md#fr-009) → [AC-034](acceptance-criteria.md#ac-034), [AC-035](acceptance-criteria.md#ac-035), [AC-036](acceptance-criteria.md#ac-036).
- **Task07 checklist:** [ ] Giữ năm required, optional không mặc định; canonical group VND, approximation không backcalc; field error chữ/focus và chưa bịa bounds/people-change.
- **Dependencies / chưa khóa:** PD-03/05; AC-018/022 incomplete; TE-03/04/07.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-03"></a>

### DH-03 — generation, generationError, generationUnknown

- **Frames:** [generation](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233), [generationError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1260), [generationUnknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1284).
- **Categories:** Reuse Existing; Update Required; New State Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-007](user-stories.md#us-007) → [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032) → [AC-023](acceptance-criteria.md#ac-023), [AC-024](acceptance-criteria.md#ac-024), [AC-025](acceptance-criteria.md#ac-025), [AC-026](acceptance-criteria.md#ac-026), [AC-027](acceptance-criteria.md#ac-027), [AC-028](acceptance-criteria.md#ac-028); [US-008](user-stories.md#us-008) → [FR-008](prd-functional-requirements.md#fr-008) → [AC-029](acceptance-criteria.md#ac-029), [AC-030](acceptance-criteria.md#ac-030), [AC-031](acceptance-criteria.md#ac-031), [AC-032](acceptance-criteria.md#ac-032), [AC-033](acceptance-criteria.md#ac-033).
- **Task07 checklist:** [ ] Real-AI environment label khác mock; busy, cancel/back giữ input; provider/quota/timeout/rejected-output/abstain/error/unknown và retry<=1, late result không điều hướng. Không tự chọn timeout/backoff.
- **Dependencies / chưa khóa:** PD-01/02/05; TE-01/02/03; mới chỉ mock trong Figma.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-04"></a>

### DH-04 — timeline, updated, reopened

- **Frames:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [updated](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795), [reopened](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541).
- **Categories:** Reuse Existing; Update Required; New State Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-010](user-stories.md#us-010) → [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014) → [AC-037](acceptance-criteria.md#ac-037), [AC-038](acceptance-criteria.md#ac-038), [AC-039](acceptance-criteria.md#ac-039), [AC-040](acceptance-criteria.md#ac-040), [AC-041](acceptance-criteria.md#ac-041), [AC-042](acceptance-criteria.md#ac-042); [US-011](user-stories.md#us-011) → [FR-015](prd-functional-requirements.md#fr-015) → [AC-043](acceptance-criteria.md#ac-043), [AC-044](acceptance-criteria.md#ac-044), [AC-045](acceptance-criteria.md#ac-045); [US-012](user-stories.md#us-012) → [FR-016](prd-functional-requirements.md#fr-016) → [AC-046](acceptance-criteria.md#ac-046), [AC-047](acceptance-criteria.md#ac-047), [AC-048](acceptance-criteria.md#ac-048); [US-013](user-stories.md#us-013) → [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023) → [AC-049](acceptance-criteria.md#ac-049), [AC-050](acceptance-criteria.md#ac-050), [AC-051](acceptance-criteria.md#ac-051), [AC-052](acceptance-criteria.md#ac-052), [AC-053](acceptance-criteria.md#ac-053), [AC-054](acceptance-criteria.md#ac-054), [AC-055](acceptance-criteria.md#ac-055); [US-019](user-stories.md#us-019) → [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024) → [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083); [US-020](user-stories.md#us-020) → [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025) → [AC-084](acceptance-criteria.md#ac-084), [AC-085](acceptance-criteria.md#ac-085), [AC-086](acceptance-criteria.md#ac-086); [US-027](user-stories.md#us-027) → [FR-010](prd-functional-requirements.md#fr-010) → [AC-103](acceptance-criteria.md#ac-103), [AC-104](acceptance-criteria.md#ac-104), [AC-105](acceptance-criteria.md#ac-105); [US-028](user-stories.md#us-028) → [FR-011](prd-functional-requirements.md#fr-011) → [AC-106](acceptance-criteria.md#ac-106), [AC-107](acceptance-criteria.md#ac-107), [AC-108](acceptance-criteria.md#ac-108), [AC-109](acceptance-criteria.md#ac-109).
- **Task07 checklist:** [ ] Tách input budget khỏi ledger[low,high], cost scope/source/unknown/coverage. Initial soft proposal khác current/saved; explicit ack riêng đúng proposal/validation trước accept/save, invalidate khi đổi; no-soft manual Save; không fake draft/overwrite.
- **Dependencies / chưa khóa:** PD-03/04/08/09; TE-03/04/05; core không phụ thuộc warning enhancement Should.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-05"></a>

### DH-05 — draft, discardDraft, discardReview

- **Frames:** [draft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713), [discardDraft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1824), [discardReview](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1844).
- **Categories:** Reuse Existing; Update Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-014](user-stories.md#us-014) → [FR-017](prd-functional-requirements.md#fr-017) → [AC-056](acceptance-criteria.md#ac-056), [AC-057](acceptance-criteria.md#ac-057), [AC-058](acceptance-criteria.md#ac-058), [AC-059](acceptance-criteria.md#ac-059); [US-017](user-stories.md#us-017) → [FR-021](prd-functional-requirements.md#fr-021) → [AC-071](acceptance-criteria.md#ac-071), [AC-072](acceptance-criteria.md#ac-072), [AC-073](acceptance-criteria.md#ac-073); [US-018](user-stories.md#us-018) → [FR-022](prd-functional-requirements.md#fr-022) → [AC-074](acceptance-criteria.md#ac-074), [AC-075](acceptance-criteria.md#ac-075), [AC-076](acceptance-criteria.md#ac-076).
- **Task07 checklist:** [ ] Edit nhiều name/time giữ poiId/current; revision chỉ khi actual change; discard xác nhận/tiếp tục sửa rõ origin; replace chỉ Could và kiểm lại, không structural add/delete.
- **Dependencies / chưa khóa:** PD-04/05/07; TE-03/07; safe-area/Back/gesture theo contract.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-06"></a>

### DH-06 — review, soft

- **Frames:** [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402).
- **Categories:** Reuse Existing; Update Required; New State Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-012](user-stories.md#us-012) → [FR-016](prd-functional-requirements.md#fr-016) → [AC-046](acceptance-criteria.md#ac-046), [AC-047](acceptance-criteria.md#ac-047), [AC-048](acceptance-criteria.md#ac-048); [US-015](user-stories.md#us-015) → [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032) → [AC-060](acceptance-criteria.md#ac-060), [AC-061](acceptance-criteria.md#ac-061), [AC-062](acceptance-criteria.md#ac-062), [AC-063](acceptance-criteria.md#ac-063), [AC-064](acceptance-criteria.md#ac-064), [AC-065](acceptance-criteria.md#ac-065), [AC-110](acceptance-criteria.md#ac-110); [US-016](user-stories.md#us-016) → [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020) → [AC-066](acceptance-criteria.md#ac-066), [AC-067](acceptance-criteria.md#ac-067), [AC-068](acceptance-criteria.md#ac-068), [AC-069](acceptance-criteria.md#ac-069), [AC-070](acceptance-criteria.md#ac-070).
- **Task07 checklist:** [ ] Diff/hệ quả/cost/check coverage; draft soft acknowledgment gắn check/draft/revision; atomic Confirm ngoài UI guard. Không ép initial generation qua review batch.
- **Dependencies / chưa khóa:** PD-03/04/05; TE-03/04; Figma đã có ack visual riêng; identity/atomic apply contract vẫn pending.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-07"></a>

### DH-07 — checking, hard, unknown, stale, checkError

- **Frames:** [checking](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768), [hard](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [stale](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338), [checkError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1369).
- **Categories:** Reuse Existing; Update Required; New State Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-007](user-stories.md#us-007) → [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032) → [AC-023](acceptance-criteria.md#ac-023), [AC-024](acceptance-criteria.md#ac-024), [AC-025](acceptance-criteria.md#ac-025), [AC-026](acceptance-criteria.md#ac-026), [AC-027](acceptance-criteria.md#ac-027), [AC-028](acceptance-criteria.md#ac-028); [US-015](user-stories.md#us-015) → [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032) → [AC-060](acceptance-criteria.md#ac-060), [AC-061](acceptance-criteria.md#ac-061), [AC-062](acceptance-criteria.md#ac-062), [AC-063](acceptance-criteria.md#ac-063), [AC-064](acceptance-criteria.md#ac-064), [AC-065](acceptance-criteria.md#ac-065), [AC-110](acceptance-criteria.md#ac-110); [US-028](user-stories.md#us-028) → [FR-011](prd-functional-requirements.md#fr-011) → [AC-106](acceptance-criteria.md#ac-106), [AC-107](acceptance-criteria.md#ac-107), [AC-108](acceptance-criteria.md#ac-108), [AC-109](acceptance-criteria.md#ac-109).
- **Task07 checklist:** [ ] Phân biệt generation vs validation. Required hours/cost thiếu là unknown; ngoài giờ verified hard; checking/notChecked/stale/error đều không Confirm; nêu check/coverage/recovery, không bypass.
- **Dependencies / chưa khóa:** PD-01/04/05; AC-065/109 incomplete; TE-01/03/07.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-08"></a>

### DH-08 — trips, empty, reading, readError

- **Frames:** [trips](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [empty](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1698), [reading](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1869), [readError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747).
- **Categories:** Reuse Existing; Update Required; New State Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-019](user-stories.md#us-019) → [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024) → [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083); [US-021](user-stories.md#us-021) → [FR-026](prd-functional-requirements.md#fr-026) → [AC-087](acceptance-criteria.md#ac-087), [AC-088](acceptance-criteria.md#ac-088), [AC-089](acceptance-criteria.md#ac-089); [US-022](user-stories.md#us-022) → [FR-027](prd-functional-requirements.md#fr-027) → [AC-090](acceptance-criteria.md#ac-090), [AC-091](acceptance-criteria.md#ac-091), [AC-092](acceptance-criteria.md#ac-092).
- **Task07 checklist:** [ ] Read đúng record/loading/empty/error khác nhau; giữ legacy/mixed raw. Rename/delete dialogs chỉ theo Should và expected được duyệt, active-delete/mixed/title còn thiếu.
- **Dependencies / chưa khóa:** PD-08; AC-083/089/092 incomplete; TE-04/05.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-09"></a>

### DH-09 — saving, saved, saveError

- **Frames:** [saving](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1453), [saved](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1479), [saveError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800).
- **Categories:** Reuse Existing; Update Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-013](user-stories.md#us-013) → [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023) → [AC-049](acceptance-criteria.md#ac-049), [AC-050](acceptance-criteria.md#ac-050), [AC-051](acceptance-criteria.md#ac-051), [AC-052](acceptance-criteria.md#ac-052), [AC-053](acceptance-criteria.md#ac-053), [AC-054](acceptance-criteria.md#ac-054), [AC-055](acceptance-criteria.md#ac-055); [US-019](user-stories.md#us-019) → [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024) → [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083).
- **Task07 checklist:** [ ] New/update intent đúng record; lock busy/doublepress, success sau write; writefail giữ current/dữ liệu, retry không duplicate; proposal chưa ack không Save-as-ack.
- **Dependencies / chưa khóa:** PD-04/08/09; TE-03/04/05.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-10"></a>

### DH-10 — offline

- **Frames:** [offline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1639).
- **Categories:** Reuse Existing; Update Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-020](user-stories.md#us-020) → [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025) → [AC-084](acceptance-criteria.md#ac-084), [AC-085](acceptance-criteria.md#ac-085), [AC-086](acceptance-criteria.md#ac-086).
- **Task07 checklist:** [ ] Snapshot đọc local có source/freshness/check coverage, không realAI/check mạng offline hoặc auto-refresh dữ liệu; cold-start proof cần thiết bị.
- **Dependencies / chưa khóa:** PD-08; TE-05/07; native NOT RUN.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

<a id="dh-11"></a>

### DH-11 — personal, privacy, help, credits

- **Frames:** [personal](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-772), [privacy](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954), [help](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-903), [credits](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009).
- **Categories:** Reuse Existing; Update Required; Pending Technical Contract.
- **FR / US / AC nguồn:** [US-025](user-stories.md#us-025) → [FR-030](prd-functional-requirements.md#fr-030) → [AC-098](acceptance-criteria.md#ac-098), [AC-099](acceptance-criteria.md#ac-099), [AC-100](acceptance-criteria.md#ac-100); [US-026](user-stories.md#us-026) → [FR-031](prd-functional-requirements.md#fr-031) → [AC-101](acceptance-criteria.md#ac-101), [AC-102](acceptance-criteria.md#ac-102).
- **Task07 checklist:** [ ] Guest giữ scope; copy local/backend/provider đúng thực tế, retention chưa bịa; Help giải thích budget/estimate/unknown/retry. Attribution ảnh tách khỏi dữ liệu POI.
- **Dependencies / chưa khóa:** PD-02/06/07; AC-100 incomplete; TE-02/06/07; privacy là cross-cutting bắt buộc dù Personal Could.
- **Nghiệm thu đề xuất:** [ ] PO/design review nhìn thấy được đúng intent/state, không contradict AC; [ ] reviewer kiểm trace/state/back/recovery và DS instances, ghi screenshot + flow evidence thật. Chưa thực hiện tại Task06.

## 3. Luồng và trạng thái phải kiểm khi Task07 được giao

```text
Home/Explore -> Planner -> input valid -> real-AI/backend -> independent checks
  | hard/error/unknown required -> recovery; không apply
  | no-soft -> Timeline -> manual Save -> Trips -> reopen/offline
  ` budget-soft-only -> Timeline PROPOSAL -> review cost/budget/coverage/warnings
                       -> explicit acknowledgment đúng proposal/validation
                       -> explicit accept/save; không overwrite ngầm
Current -> Draft name/time -> check đúng revision -> Review/diff
  | soft -> acknowledgment đúng check/draft/revision
  ` đủ điều kiện -> atomic Confirm -> Current -> manual update đúng record
Edit/check thay đổi -> stale check/ack -> không confirm/accept/save sai target
Cancel/reject -> xác nhận bỏ -> giữ current; Continue editing giữ draft
```

Acceptance of initial proposal và target record intent vẫn chờ lifecycle/contract PD-09; sơ đồ nêu UX intent approved, không state/field/API mới. Guard được kiểm ở boundary, không chỉ disabled CTA. Back/Cancel/late-response phải giữ ngữ cảnh; hide nav ở Generation/Draft/Review theo design đã duyệt, insets native dynamic.

**Out of Scope:** FEAT-15 structural add/delete, FEAT-20 AI repair, map nhúng, booking/payment, cloud sync, auth bắt buộc/chatbot. Search/filter/recommend Should và replace/map Could không tự xuất hiện như cam kết core; permission/location/background queue/dark mode không thêm để lấp skill template.

## 4. Entry / exit criteria và review responsibility (đề xuất)

- [x] PO-05 nghiệm thu Task06 và giao Task07A/design preparation; quyền preparation lịch sử; PO-2026-12-01-01 đã cấp quyền Figma có điều kiện. M03 đề xuất design/flow; M04/05 foundations/components; M06/07 implementation impact review; M09 lifecycle/API/storage; M08 copy/data; M10 testability; M01 scope/visual acceptance. Chưa assign thực.
- [ ] Đánh dấu nhánh PD nào đã đóng, nhánh nào chỉ cho wire/placeholder; contract-dependent interaction cuối không được promote trước review. Không yêu cầu mọi PD Conditional đóng mới được sửa nhánh độc lập.
- [x] Giữ archive, sửa official DS2.1 instances/Auto Layout; không thêm palette/type. Component behavior mapping mới phải được reviewer xác nhận, không nhầm props React Native đã có với contract realAI đã duyệt.
- [ ] Focus không clip, target min48, error text/labels/states, long text và safe area/nav được kiểm trên mock; canvas padding không runtime constant. Contrast/visual checks ghi evidence thật; native screenreader/keyboard/200%/cold-offline còn nhiệm vụ Week4 QA.
- [ ] Render các nhóm sau chỉnh, so cạnh nhau; ghi clipping/CTA/hierarchy/images/license/state findings và retest; click-through happy/soft/stale/hard/unknown/error/retry/cancel/back/save/read. Chưa có kết quả mới ở Task06.
- [ ] Exit: FR/US/AC/frame links, state matrix và dependency dispositions được cập nhật nguồn hiện có, PO nghiệm thu design đúng phạm vi. Handoff ghi exact contract/API/data version + tests expected, remaining blockers, code allowlist ở task riêng; không gọi prototype = runtime PASS.

## 5. Readiness

Checklist sẵn sàng cho PO review và Task07 preparation có điều kiện. Initial-soft identity/accept/save, ledger/provenance, read recovery và boundary states còn BLOCKED trước final interaction handoff ở phần liên quan. Task07A/design preparation được giao riêng tại PO-05; Figma/Task07C đã được thực hiện trong phạm vi PO-2026-12-01-01; không code/Week4.


<a id="task07-first-pass-handoff"></a>

## 6. First-pass Development Handoff Specification — proposal theo VI

Đây là design projection từ nguồn FR/US/AC, không RTM hay FeatureMap thứ hai. NodeIDs là existingtargets; chưa có node mới. Source GWT và9 incomplete giữ nguyên. **Các item đều PROPOSED — NOT FINAL HANDOFF**, không assign/implementation authorization. D1–D5 theo Technical Review; expected dưới đây chỉ tóm tắt business intent, chi tiết nghiệm thu phải đọc AC nguồn.

<a id="hi-01"></a>

### HI-01 — VI-1 / Catalog/provenance/knownness

- **Feature IDs / FR IDs:** [FEAT-02](../design/m03-ux-flow-screen-specification.md#feat-02); [FR-001](prd-functional-requirements.md#fr-001).
- **US / AC IDs:** [US-001](user-stories.md#us-001) → [AC-001](acceptance-criteria.md#ac-001), [AC-002](acceptance-criteria.md#ac-002), [AC-003](acceptance-criteria.md#ac-003).
- **Figma node IDs / screen-state:** [explore `143:1644`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail `144:652`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [detailSea `144:712`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-712); Catalog/provenance/knownness.
- **Expected behavior:** Thông tin có nguồn và không giả verified/zero/24h; ảnh khác evidence POI.
- **Dependencies:** PD-01/03; TE-01/07; TR-01.
- **Implementation notes:** M02/M08 data, M09 representation, M03 design, M10 coverage; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Review sources/rights/checkedAt/unit/state và source labels; visual/state checks sau mutation, data readiness trước real catalog.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-02"></a>

### HI-02 — VI-1 / Required input/basis/error/focus

- **Feature IDs / FR IDs:** [FEAT-01](../design/m03-ux-flow-screen-specification.md#feat-01); [FR-005](prd-functional-requirements.md#fr-005), [FR-006](prd-functional-requirements.md#fr-006).
- **US / AC IDs:** [US-005](user-stories.md#us-005) → [AC-013](acceptance-criteria.md#ac-013), [AC-014](acceptance-criteria.md#ac-014), [AC-015](acceptance-criteria.md#ac-015), [AC-016](acceptance-criteria.md#ac-016), [AC-017](acceptance-criteria.md#ac-017), [AC-018](acceptance-criteria.md#ac-018), [AC-111](acceptance-criteria.md#ac-111); [US-006](user-stories.md#us-006) → [AC-019](acceptance-criteria.md#ac-019), [AC-020](acceptance-criteria.md#ac-020), [AC-021](acceptance-criteria.md#ac-021), [AC-022](acceptance-criteria.md#ac-022).
- **Figma node IDs / screen-state:** [input `143:1658`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [inputPerson `144:1064`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1064), [inputError `144:1156`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1156); Required input/basis/error/focus.
- **Expected behavior:** 5 trường bắt buộc hợp lệ/optional khôngdefault; giữ canonicalgroup khi switchbasis, không backcalc approximation; inputpreservation.
- **Dependencies:** PD-03/05; AC-018/022 incomplete; TE-03/04/07; TR-04.
- **Implementation notes:** M06/M03/M09; M01 boundaries; M10 tests; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Input/basis/large-number/people/date cases và keyboard/focus/min48/native sau implementation; boundarychưachốt khôngPASS.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-03"></a>

### HI-03 — VI-1 / Generation + independent validation/recovery

- **Feature IDs / FR IDs:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18); [FR-007](prd-functional-requirements.md#fr-007), [FR-008](prd-functional-requirements.md#fr-008), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032).
- **US / AC IDs:** [US-007](user-stories.md#us-007) → [AC-023](acceptance-criteria.md#ac-023), [AC-024](acceptance-criteria.md#ac-024), [AC-025](acceptance-criteria.md#ac-025), [AC-026](acceptance-criteria.md#ac-026), [AC-027](acceptance-criteria.md#ac-027), [AC-028](acceptance-criteria.md#ac-028); [US-008](user-stories.md#us-008) → [AC-029](acceptance-criteria.md#ac-029), [AC-030](acceptance-criteria.md#ac-030), [AC-031](acceptance-criteria.md#ac-031), [AC-032](acceptance-criteria.md#ac-032), [AC-033](acceptance-criteria.md#ac-033).
- **Figma node IDs / screen-state:** [generation `144:1233`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233), [generationError `144:1260`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1260), [generationUnknown `144:1284`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1284), [checking `143:1768`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768), [unknown `143:1780`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780); Generation + independent validation/recovery.
- **Expected behavior:** Không promote output không an toàn; không silent mock; late/cancel/retry giữ input/current, không bypass required blockers.
- **Dependencies:** PD-01/02/05; TE-01/02/03; TR-02/03/07.
- **Implementation notes:** M09 lifecycle/API/validator, M06 UI, M08 copy, M10 faults; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Model/whitelist/schema/check evidence và retry/late/error/unknown/rejected cases; không dùng thao tác demo để claim real AI.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-04"></a>

### HI-04 — VI-1 / Cost range/breakdown/source/coverage

- **Feature IDs / FR IDs:** [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09), [FEAT-10](../design/m03-ux-flow-screen-specification.md#feat-10), [FEAT-12](../design/m03-ux-flow-screen-specification.md#feat-12); [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014).
- **US / AC IDs:** [US-010](user-stories.md#us-010) → [AC-037](acceptance-criteria.md#ac-037), [AC-038](acceptance-criteria.md#ac-038), [AC-039](acceptance-criteria.md#ac-039), [AC-040](acceptance-criteria.md#ac-040), [AC-041](acceptance-criteria.md#ac-041), [AC-042](acceptance-criteria.md#ac-042).
- **Figma node IDs / screen-state:** [timeline `143:1685`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review `143:1750`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [reopened `144:1541`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541); Cost range/breakdown/source/coverage.
- **Expected behavior:** Ngân sách đầu vào khác dự toán; nguồn/unit/range/required unknown rõ; ba nhánh ngân sách theo BR-06, không coi unknown bằng 0.
- **Dependencies:** PD-01/03; TE-01/04; TR-04.
- **Implementation notes:** M09 estimator, M07 display, M02/M08 data, M10 ledger; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Manual expected ledger và aggregatecorrectness; source/version/coverage review, screenshot dùng dữ liệu minh họa phải có nhãn mẫu.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-05"></a>

### HI-05 — VI-1 / Initial proposal soft acknowledgment

- **Feature IDs / FR IDs:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21); [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023).
- **US / AC IDs:** [US-013](user-stories.md#us-013) → [AC-049](acceptance-criteria.md#ac-049), [AC-050](acceptance-criteria.md#ac-050), [AC-051](acceptance-criteria.md#ac-051), [AC-052](acceptance-criteria.md#ac-052), [AC-053](acceptance-criteria.md#ac-053), [AC-054](acceptance-criteria.md#ac-054), [AC-055](acceptance-criteria.md#ac-055).
- **Figma node IDs / screen-state:** [timeline `143:1685`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [saving `144:1453`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1453), [saved `144:1479`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1479), [saveError `144:1800`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800); Initial proposal soft acknowledgment.
- **Expected behavior:** Review/ack riêng đúng proposal/validation trước accept/save, invalidate khi dữ liệu/check đổi, không ghi đè ngầm hoặc fake draft; nhánh no-soft giữ manual Save.
- **Dependencies:** PD-04/08/09; TE-03/04/05; TR-05.
- **Implementation notes:** M03/M09 state/identity, M07 Timeline, M06 save, M10 guard; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Unacked/acked/stale/wrongproposal/new-vs-open-record/requiredblocker/late/directboundary tests; final UI chỉ sau contract review.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-06"></a>

### HI-06 — VI-1 / Save/reopen/offline/compatibility

- **Feature IDs / FR IDs:** [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21), [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22), [FEAT-25](../design/m03-ux-flow-screen-specification.md#feat-25); [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025).
- **US / AC IDs:** [US-019](user-stories.md#us-019) → [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083); [US-020](user-stories.md#us-020) → [AC-084](acceptance-criteria.md#ac-084), [AC-085](acceptance-criteria.md#ac-085), [AC-086](acceptance-criteria.md#ac-086).
- **Figma node IDs / screen-state:** [trips `144:846`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [empty `144:1698`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1698), [reading `144:1869`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1869), [readError `144:1747`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747), [saving `144:1453`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1453), [saved `144:1479`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1479), [saveError `144:1800`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800), [reopened `144:1541`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541), [offline `144:1639`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1639); Save/reopen/offline/compatibility.
- **Expected behavior:** New/update đúng record, success sau write, lỗi không làm mất current/raw/record khác, đọc offline không gọi AI hoặc migrate 0.1.
- **Dependencies:** PD-08/04/09; AC-083 incomplete; TE-04/05; TR-09.
- **Implementation notes:** M09 storage/M06 UI, M03 recovery, M10 native; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Recordequality/races/legacy/mixedcase và native cold-start ở airplane mode; bộ test cũ không thay metadata mới hoặc native proof.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-07"></a>

### HI-07 — VI-2 / Draft name/time + check

- **Feature IDs / FR IDs:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18); [FR-017](prd-functional-requirements.md#fr-017), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032).
- **US / AC IDs:** [US-014](user-stories.md#us-014) → [AC-056](acceptance-criteria.md#ac-056), [AC-057](acceptance-criteria.md#ac-057), [AC-058](acceptance-criteria.md#ac-058), [AC-059](acceptance-criteria.md#ac-059); [US-015](user-stories.md#us-015) → [AC-060](acceptance-criteria.md#ac-060), [AC-061](acceptance-criteria.md#ac-061), [AC-062](acceptance-criteria.md#ac-062), [AC-063](acceptance-criteria.md#ac-063), [AC-064](acceptance-criteria.md#ac-064), [AC-065](acceptance-criteria.md#ac-065), [AC-110](acceptance-criteria.md#ac-110).
- **Figma node IDs / screen-state:** [draft `143:1713`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713), [checking `143:1768`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768), [hard `144:1307`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown `143:1780`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [stale `144:1338`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338), [checkError `144:1369`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1369); Draft name/time + check.
- **Expected behavior:** Current giữ nguyên, giữ poiId, dữ liệu thực thay đổi làm mất hiệu lực check/ack; hard/required unknown/stale/error/checking chặn Confirm.
- **Dependencies:** PD-01/04/05; AC-065 incomplete; TE-01/03/07; TR-06/07/08.
- **Implementation notes:** M07/M09/M03, M08 hoursdata, M10 tests; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Multi-edit/revision/check race/opening wrong/missing-boundary cases; không full claim nếu thiếu travel checks; kiểm current không đổi trước Confirm.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-08"></a>

### HI-08 — VI-2 / Draft review/ack/atomicconfirm/discard

- **Feature IDs / FR IDs:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17); [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020), [FR-021](prd-functional-requirements.md#fr-021).
- **US / AC IDs:** [US-016](user-stories.md#us-016) → [AC-066](acceptance-criteria.md#ac-066), [AC-067](acceptance-criteria.md#ac-067), [AC-068](acceptance-criteria.md#ac-068), [AC-069](acceptance-criteria.md#ac-069), [AC-070](acceptance-criteria.md#ac-070); [US-017](user-stories.md#us-017) → [AC-071](acceptance-criteria.md#ac-071), [AC-072](acceptance-criteria.md#ac-072), [AC-073](acceptance-criteria.md#ac-073).
- **Figma node IDs / screen-state:** [review `143:1750`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [soft `144:1402`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402), [discardDraft `143:1824`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1824), [discardReview `144:1844`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1844), [updated `143:1795`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795); Draft review/ack/atomicconfirm/discard.
- **Expected behavior:** Ack đúng draft/check/revision, không Confirm-as-ack; atomic apply; discard chỉ sau xác nhận, tiếp tục sửa giữ draft/current.
- **Dependencies:** PD-04/05; TE-03/07; TR-06.
- **Implementation notes:** M07 UI/M09 boundary, M03 intent, M10 stale/directcalls; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Review diff/ack invalid/double confirm/current unchanged/discard/back tests và visual thực tế; không fake initial draft.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-09"></a>

### HI-09 — VI-3 / Conditional Should discovery/personalization/dailycost/warning/travel

- **Feature IDs / FR IDs:** [FEAT-03](../design/m03-ux-flow-screen-specification.md#feat-03), [FEAT-04](../design/m03-ux-flow-screen-specification.md#feat-04), [FEAT-07](../design/m03-ux-flow-screen-specification.md#feat-07), [FEAT-08](../design/m03-ux-flow-screen-specification.md#feat-08), [FEAT-11](../design/m03-ux-flow-screen-specification.md#feat-11), [FEAT-13](../design/m03-ux-flow-screen-specification.md#feat-13), [FEAT-19](../design/m03-ux-flow-screen-specification.md#feat-19); [FR-002](prd-functional-requirements.md#fr-002), [FR-003](prd-functional-requirements.md#fr-003), [FR-009](prd-functional-requirements.md#fr-009), [FR-010](prd-functional-requirements.md#fr-010), [FR-011](prd-functional-requirements.md#fr-011), [FR-015](prd-functional-requirements.md#fr-015), [FR-016](prd-functional-requirements.md#fr-016).
- **US / AC IDs:** [US-002](user-stories.md#us-002) → [AC-004](acceptance-criteria.md#ac-004), [AC-005](acceptance-criteria.md#ac-005), [AC-006](acceptance-criteria.md#ac-006); [US-003](user-stories.md#us-003) → [AC-007](acceptance-criteria.md#ac-007), [AC-008](acceptance-criteria.md#ac-008), [AC-009](acceptance-criteria.md#ac-009); [US-009](user-stories.md#us-009) → [AC-034](acceptance-criteria.md#ac-034), [AC-035](acceptance-criteria.md#ac-035), [AC-036](acceptance-criteria.md#ac-036); [US-011](user-stories.md#us-011) → [AC-043](acceptance-criteria.md#ac-043), [AC-044](acceptance-criteria.md#ac-044), [AC-045](acceptance-criteria.md#ac-045); [US-012](user-stories.md#us-012) → [AC-046](acceptance-criteria.md#ac-046), [AC-047](acceptance-criteria.md#ac-047), [AC-048](acceptance-criteria.md#ac-048); [US-027](user-stories.md#us-027) → [AC-103](acceptance-criteria.md#ac-103), [AC-104](acceptance-criteria.md#ac-104), [AC-105](acceptance-criteria.md#ac-105); [US-028](user-stories.md#us-028) → [AC-106](acceptance-criteria.md#ac-106), [AC-107](acceptance-criteria.md#ac-107), [AC-108](acceptance-criteria.md#ac-108), [AC-109](acceptance-criteria.md#ac-109).
- **Figma node IDs / screen-state:** [explore `143:1644`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail `144:652`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [input `143:1658`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [timeline `143:1685`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review `143:1750`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [hard `144:1307`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown `143:1780`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780); Conditional Should discovery/personalization/dailycost/warning/travel.
- **Expected behavior:** Should 07/13/19 ưu tiên khi đủ dữ liệu/capacity/QA; core budget warning/ack vẫn là safeguard bắt buộc; full feasibility chỉ khi đủ kiểm chặng.
- **Dependencies:** PD-01/02/03/05/06; AC-036/109 incomplete; TE-01/02/03/04/06/07; TR-01/04/08/11/12.
- **Implementation notes:** M02/M08 data/evaluation,M09,M03/M06/M07,M10; M01scope; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Search/no-results/preference/rubric/travel source/coverage/daily aggregation cases; không tự cam kết conditional release.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-10"></a>

### HI-10 — VI-4 / Conditional Should rename/delete

- **Feature IDs / FR IDs:** [FEAT-23](../design/m03-ux-flow-screen-specification.md#feat-23), [FEAT-24](../design/m03-ux-flow-screen-specification.md#feat-24); [FR-026](prd-functional-requirements.md#fr-026), [FR-027](prd-functional-requirements.md#fr-027).
- **US / AC IDs:** [US-021](user-stories.md#us-021) → [AC-087](acceptance-criteria.md#ac-087), [AC-088](acceptance-criteria.md#ac-088), [AC-089](acceptance-criteria.md#ac-089); [US-022](user-stories.md#us-022) → [AC-090](acceptance-criteria.md#ac-090), [AC-091](acceptance-criteria.md#ac-091), [AC-092](acceptance-criteria.md#ac-092).
- **Figma node IDs / screen-state:** [trips `144:846`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [reopened `144:1541`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541), [readError `144:1747`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747); Conditional Should rename/delete.
- **Expected behavior:** Đúng record, không clear all hoặc thay Activity.name; outcome của title/delete-active chưa được quyết định.
- **Dependencies:** PD-08/Q07; AC-089/092 incomplete; TE-04/05; TR-09/12.
- **Implementation notes:** M03/M09 đềxuất,M01behavior,M06UI,M10QA; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Chốt expected trước final rename/delete UI; error recovery/record others unchanged/native cases; chưa được tự chọn current-after-delete.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="hi-11"></a>

### HI-11 — VI-4 / Supporting/Conditional Could và Help Should

- **Feature IDs / FR IDs:** [FEAT-05](../design/m03-ux-flow-screen-specification.md#feat-05), [FEAT-16](../design/m03-ux-flow-screen-specification.md#feat-16), [FEAT-26](../design/m03-ux-flow-screen-specification.md#feat-26), [FEAT-27](../design/m03-ux-flow-screen-specification.md#feat-27), [FEAT-28](../design/m03-ux-flow-screen-specification.md#feat-28), [FEAT-29](../design/m03-ux-flow-screen-specification.md#feat-29); [FR-004](prd-functional-requirements.md#fr-004), [FR-022](prd-functional-requirements.md#fr-022), [FR-028](prd-functional-requirements.md#fr-028), [FR-029](prd-functional-requirements.md#fr-029), [FR-030](prd-functional-requirements.md#fr-030), [FR-031](prd-functional-requirements.md#fr-031).
- **US / AC IDs:** [US-004](user-stories.md#us-004) → [AC-010](acceptance-criteria.md#ac-010), [AC-011](acceptance-criteria.md#ac-011), [AC-012](acceptance-criteria.md#ac-012); [US-018](user-stories.md#us-018) → [AC-074](acceptance-criteria.md#ac-074), [AC-075](acceptance-criteria.md#ac-075), [AC-076](acceptance-criteria.md#ac-076); [US-023](user-stories.md#us-023) → [AC-093](acceptance-criteria.md#ac-093), [AC-094](acceptance-criteria.md#ac-094); [US-024](user-stories.md#us-024) → [AC-095](acceptance-criteria.md#ac-095), [AC-096](acceptance-criteria.md#ac-096), [AC-097](acceptance-criteria.md#ac-097); [US-025](user-stories.md#us-025) → [AC-098](acceptance-criteria.md#ac-098), [AC-099](acceptance-criteria.md#ac-099), [AC-100](acceptance-criteria.md#ac-100); [US-026](user-stories.md#us-026) → [AC-101](acceptance-criteria.md#ac-101), [AC-102](acceptance-criteria.md#ac-102).
- **Figma node IDs / screen-state:** [home `143:1626`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), [explore `143:1644`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail `144:652`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [personal `144:772`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-772), [privacy `144:954`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954), [help `144:903`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-903), [credits `144:1009`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009); Supporting/Conditional Could và Help Should.
- **Expected behavior:** Reuse Home/guest/support đã có; privacy là yêu cầu xuyên luồng bắt buộc khi có AI thật. Replace/map/pricefilter/Personal Could chưa được chọn, Help Should không phải chatbot.
- **Dependencies:** PD-02/07/08; AC-100 incomplete; TE-01/02/03/04/05/06/07; TR-10/11/12.
- **Implementation notes:** M01conditional,M03scope,M08copy,M09dataflow,M06/M07UI,M10; roles là review đề xuất, chưa assign. Reuse DS2.1/components và đọc canonical AC; không chốt schema/API/identity/threshold từ layout.
- **Verification requirements:** Scope confirmation/dataflow/retention review; chỉ verify AC tương ứng khi Could được chọn. Không triển khai structural add/delete, AI repair hoặc embedded map.
- **Readiness:** PROPOSED SPECIFICATION; final design/contract-dependent development handoff BLOCKED; Figma/Visual QA xem §7; actual interaction/runtime chưa PASS.

<a id="task07-current-handoff"></a>

## 7. Task07B/C — kết quả hiện hành và disposition

Nguồn duy nhất về execution: [Delta §8](task07-design-delta-plan.md#task07-execution-evidence), bao gồm43node, ảnh before/after, findings/retest và structural audit. DH/HI giữ requirement mapping bên trên; không tạo RTM thứ hai.

| DH / HI | Phần thiết kế đã có | Phần chưa final / không nghiệm thu |
| --- | --- | --- |
|01 Discovery | Home/Explore/detail cải thiện; nguồn/giá/giờ unknown; no-results197:1672 | Search/filter là Should proposal; verified dataset/contract pending |
|02 Input | Form/helper/error/basis sample; focus full-width/half-width có ảnh | AC018/022, date/people-change, keyboard và focused native behavior pending |
|03 Generation | Existing loading/error/unknown + checking197:1506/rejected197:1518 | Request/late/quota/provider behavior và actual click NOT RUN |
|04 Cost/Initial proposal | Timeline/Updated/Reopened cost; breakdown197:1641; initial197:1530/1561/1592 | Sample only; accept/save chưa nối, PD04/ledger/data pending |
|05 Draft | Name/time fields, current preserved copy, discard prompts | Revision/identity/native gestures/atomic behavior chưa implement/verify |
|06 Review | Diff phẳng, soft144:1402 + checked197:1623, ACK riêng | Soft Confirm chưa nối; không claim atomic transaction PASS |
|07 Blockers | Checking/hard/unknown/stale/error phân biệt, disabled Confirm | Required-check contract/taxonomy/boundaries chưa đóng |
|08 Trips | List/empty/read error/retry design | Mixed data/rename/delete-active/title expected còn incomplete |
|09 Save | Busy/success/failure/retry/current preservation copy | Write/new-update/record identity/persistence tests không chạy mới |
|10 Offline | Saved-read giới hạn được hiển thị | Airplane-mode/cold-start/native NOT RUN |
|11 Personal/Privacy/Help | Guest, local vs future backend/provider, task help, attribution | Provider retention/dataflow/AC100 chưa đủ evidence |

**Review status:** DESIGN COMPLETED chỉ phần visual approved đủ dependency; DESIGN PROPOSED cho contract-bound/conditional composition; BLOCKED TECHNICAL hoặc DATA cho final behavior/evidence. Screenshot43/43 đã nhìn, graph232references không missing, không tương đương actual interaction PASS. Computer-use kernel không khởi tạo được nên Present click-through NOT RUN/BLOCKED TOOLING. M01 nghiệm thu cuối còn pending; không Week4/source/GitHub writes.

<a id="ds3-current-handoff"></a>

## 8. Official DS3 rollout — current handoff 01/12/2026

[PO-2026-12-01-03](decision-log.md#po-2026-12-01-03) thay visual baseline. Mục7/nodeDS2.1 phía trên là lịch sử; requirement mapping DH/HI vẫn đọc theo nguồn nghiệp vụ. Bảng dưới là visual target mới, không thêm Feature Map/RTM.

| Screen/state | Archive node DS2.1 | Official node DS3 |
| --- | --- | --- |
| home | 143:1626 | [306:284](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=306-284) |
| explore | 143:1644 | [306:329](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=306-329) |
| input | 143:1658 | [307:270](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=307-270) |
| timeline | 143:1685 | [325:316](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=325-316) |
| draft | 143:1713 | [326:697](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=326-697) |
| review | 143:1750 | [326:754](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=326-754) |
| checking | 143:1768 | [327:887](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-887) |
| unknown | 143:1780 | [327:924](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-924) |
| updated | 143:1795 | [325:406](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=325-406) |
| discardDraft | 143:1824 | [326:865](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=326-865) |
| detail | 144:652 | [307:217](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=307-217) |
| detailSea | 144:712 | [324:282](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=324-282) |
| personal | 144:772 | [328:1066](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1066) |
| trips | 144:846 | [327:981](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-981) |
| help | 144:903 | [328:1163](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1163) |
| privacy | 144:954 | [328:1119](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1119) |
| credits | 144:1009 | [328:1207](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1207) |
| inputPerson | 144:1064 | [328:1348](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1348) |
| inputError | 144:1156 | [328:1415](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1415) |
| generation | 144:1233 | [327:802](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-802) |
| generationError | 144:1260 | [327:838](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-838) |
| generationUnknown | 144:1284 | [327:855](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-855) |
| hard | 144:1307 | [327:905](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-905) |
| stale | 144:1338 | [327:943](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-943) |
| checkError | 144:1369 | [327:962](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-962) |
| soft | 144:1402 | [326:789](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=326-789) |
| saving | 144:1453 | [327:1200](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-1200) |
| saved | 144:1479 | [327:1025](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-1025) |
| reopened | 144:1541 | [325:487](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=325-487) |
| offline | 144:1639 | [327:1072](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-1072) |
| empty | 144:1698 | [327:1119](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-1119) |
| readError | 144:1747 | [327:1158](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-1158) |
| saveError | 144:1800 | [327:1234](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-1234) |
| discardReview | 144:1844 | [326:881](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=326-881) |
| reading | 144:1869 | [327:1217](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-1217) |
| generationChecking | 197:1506 | [327:820](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-820) |
| generationRejected | 197:1518 | [327:870](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-870) |
| initialSoft | 197:1530 | [325:569](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=325-569) |
| initialSoftAcknowledged | 197:1561 | [325:656](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=325-656) |
| initialSoftStale | 197:1592 | [325:743](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=325-743) |
| draftSoftAcknowledged | 197:1623 | [326:827](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=326-827) |
| costBreakdown | 197:1641 | [328:1251](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1251) |
| exploreNoResults | 197:1672 | [328:1305](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=328-1305) |

### QA / disposition / evidence

- DESIGN COMPLETED: visual43/43,35 baseline+8 delta. [Map](../design/evidence/ds3-2026-12-01/frame-map.json),43PNG và5sheets cùng thư mục.
- DESIGN PROPOSED/BLOCKED TECHNICAL: proposal lifecycle/check/ack/save, draft-soft atomicconfirm; composition có, finalaction chưa nối. Search/no-results Should chỉ mẫu, chưa engine/contract.
- BLOCKED DATA: giá/giờ/nguồnPOI/coverage/model/quota/retention/metrics chưa verified; giữ mẫu/unknown, không suy từ ảnh.
- [Audit](../design/evidence/ds3-2026-12-01/structural-qa.json):379instances/1418bound nodes,210destination references/0missing,0direct-frame overflow. Vietnamese glyphs, busy copy, field error và half-width focus đã render.
- [Present report](../design/evidence/ds3-2026-12-01/prototype-qa.json): bấm Home→Planner→Generation→GenerationChecking→Timeline→Draft→Check→Review→Confirm→Updated→Saving→Saved→Reading→Reopened; cuộn Draft tới ngày3. Các nhánh khác chỉ graph nếu chưa actual, không toàn bộ click-through PASS.
- Hard/unknown/stale/inputError/soft chưa ack và2pending finalaction boundary có0reaction. Native/persistence/AI evaluation/VoiceOver/TalkBack/textscale/keyboard/offline cold-start NOT RUN.

### Development handoff và dependencies

Dùng [DS3](../design/design-system.md#design-system-v30), PRD/FR/US/AC và DH/HI hiện có. MinHeight48, fonts/text reflow, safe-area/keyboard động, theme mapping và semantic accessibility; không port coordinates. Accent Figma không tự thêm runtime ActionButton variant.

Giữ9 AC018/022/036/065/083/089/092/100/109 incomplete,QR02/03,PD/TE/G1–G8 pending. M03/M09 review lifecycle/identity/revision/ack/ledger/storage/atomic boundary; M02/M08 data/provider, M10 native QA theo phân vai hiện có, không tự giao thêm.

Archive DS2.1 chỉ đổi tên trang; normalized fingerprints vẫn b529caa4/933e15bb. Source/Research/requirements giữ nguyên. Docs/evidence local, chưa commit/push; dừng PO final acceptance trước Week4.

### Interaction finding DS3-P01 — chưa nghiệm thu toàn bộ Present

Hard Confirm bị chặn và Cancel→Discard→Continue đã bấm thực tế. Initial acknowledgment đổi checked preview và Save vẫn không nối đúng pending boundary; tuy nhiên Present trong in-app browser có lúc đen/thiếu canvas ở nhánh này. Static export đầy đủ; reload từng phục hồi, bỏ dissolve chưa xác nhận hết lỗi. Giữ NEEDS VERIFICATION, cần đối chiếu Figma Present trước final interaction acceptance; không quy kết nguyên nhân đã xác minh hoặc ghi full PASS.

<a id="ds3-closure-qa"></a>
## Final closure retest — 01/12/2026

DS3-P01 **OPEN / NEEDS VERIFICATION**. Bốn lượt toggle được lưu nguyên PNG: lượt1/3 có unchecked đầy đủ; lượt2/4 checked còn thiếu header/chữ. Reload đã tải xong vẫn có ảnh đen. Có một capture checked đầy đủ trước đó; do đó lỗi không ổn định, chưa khắc phục. Không coi đây chỉ là preview artifact. Frame/destinations đúng official page, visibility/opacity bình thường; ack transitions đã instant, không missing destination. Không có căn cứ xác định browser/compositor hay Figma renderer là nguyên nhân gốc. Browser warnings không chứng minh causal link. Không sửa UI hoặc bypass guard để che lỗi.

[Bằng chứng đầy đủ](../design/evidence/ds3-2026-12-01/closure/p01-browser-capture.png), [unchecked](../design/evidence/ds3-2026-12-01/closure/p01-toggle-1.png), [checked partial](../design/evidence/ds3-2026-12-01/closure/p01-toggle-2.png), [reload black](../design/evidence/ds3-2026-12-01/closure/p01-loaded.png). Cần đối chiếu Present trên môi trường Figma/browser khác trước khi đóng finding; hiện không đủ bằng chứng sửa design có căn cứ.

| Luồng yêu cầu | Kết quả kiểm tra / giới hạn |
| --- | --- |
| Home → Explore → Detail → Planner | Graph destinations tồn tại trên official page; chưa nghiệm thu actual toàn chuỗi |
| Planner → Generation → Timeline | Actual happy-path đã thao tác trong rollout; graph kiểm lại; dữ liệu mock |
| Initial soft → Acknowledgment | Toggle đến đúng frame; FAIL hiển thị không ổn định DS3-P01; Save sau ack vẫn pending contract |
| Draft → Check → Review → Confirm | Actual happy-path đã thao tác; graph giữ nguyên; không chứng minh atomic runtime |
| Hard / Unknown / Stale / Error | Graph recovery đúng Draft/Checking; hard Confirm đã kiểm chặn. Actual đầy đủ các nhánh còn NOT RUN |
| Cancel → Discard → Continue | Actual đã thao tác theo rollout; graph giữ đúng destination |
| Save → Trips → Reopen | Happy-path mock save/open đã thao tác; graph Trips/Open đúng. Không persistence/offline native PASS |
| Offline / Empty / Recovery | Graph đọc lại/tạo mới/retry đúng; actual đầy đủ còn NOT RUN; offline Figma không phải tắt mạng thiết bị |

Kết luận: structural QA đủ evidence theo graph; **không full Interaction QA PASS**. Hai final actions initial-soft Save/draft-soft Confirm vẫn không nối do technical boundary. Giữ9 AC incomplete, QR02/03 và G1–G8. Visual DS3/43 màn đã được PO chấp thuận thẩm mỹ, không yêu cầu redesign. Final closure vẫn có ngoại lệ DS3-P01.

## Final acceptance — PO-2026-12-01-05

Week3 Documentation: **ACCEPTED WITH CONDITIONS**. DS3.0 và Visual Design: **ACCEPTED**; Electric Getaway/43 màn là official. Prototype Interaction QA/Task07C: **PARTIAL**. DS3-P01: **OPEN**, chuyển backlog QA Week4, không chặn nghiệm thu tài liệu theo quyết định PO này. Không tiếp tục sửa prototype nếu không có bằng chứng mới. Week4 Readiness: **CONDITIONAL**; Implementation Authorization: **NOT GRANTED**; Release Readiness: **NOT READY**. Giữ29Features/32FR/28US/111AC/4VI;9AC incomplete,technical/data dependencies,QR02/03,G1–G8 không đổi. [Quyết định](decision-log.md#po-2026-12-01-05).
