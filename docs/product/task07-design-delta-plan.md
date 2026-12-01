---
artifact: task07-ux-ui-design-delta-plan
version: "0.3"
created: 2026-11-30
status: design_execution_completed_pending_PO_acceptance
approval: approved_design_intent_final_visual_acceptance_pending
authority: PO-2026-12-01-03
figma_execution_authorized: true
implementation_authorized: false
---

# Task07B — UX/UI Design Delta & Figma Execution

## 1. Phạm vi được thực hiện ở lượt đầu

[PO-05](decision-log.md#po-2026-11-30-05) là quyền preparation lịch sử. [PO-2026-12-01-01](decision-log.md#po-2026-12-01-01) nghiệm thu Task07A/design intent và cho Figma execution phần đủ dependency. Kết quả/ảnh/giới hạn hiện hành ở [§8](#task07-execution-evidence); contract proposals vẫn pending. Không tạo Feature Map/RTM/DS thứ hai.

Mobile-first Expo/RN/TS, target iOS/Android, guest; reuse teal/cyan/yellow/white, typography, min48 và5 tabs DS2.1. Không redesign toàn bộ hoặc thêm dark mode/permission/map/payment. Geometry Figma không là runtime insets. Prototype là mock/representative, realAI environment chỉ đổi claim khi actual integration/evidence đủ.

## 2. Design strategy — nguyên tắc đề xuất

- Một primary action theo ngữ cảnh; content hierarchy ưu tiên task, budget/estimate/required warning trước CTA quyết định. Không thêm card trang trí lấn form/timeline.
- Source/checkedAt/coverage gần thông tin liên quan, expand details khi cần; known-zero/unknown/N-A không chung một số0. Không biến nhãn thiếu dữ liệu thành source verified.
- Initial proposal review tại Timeline và draft Review là hai ngữ cảnh riêng. Ack riêng và không prechecked, affordance/text chứ không dựa màu; CTAguard không chỉ UI.
- Reuse components/semantic tokens/Auto Layout, giữ visual archive; không thay palette/type/props baseline, không chọn ActionButton variant mới.
- Form keyboard/focus/Back/error preservation và navẩn ở focused flows là yêu cầu thiết kế; actual behavior và a11y cần evidence sau thực thi, không PASS từ metadata.

<a id="figma-change-plan"></a>

## 3. Figma Change Plan — 11 DH groups, 35 existing targets

Node IDs dưới đây **đã đọc từ Figma official**. DX là audit/change-plan item, không mã requirement hoặc schema. DX-01..11 được PO chấp thuận ở mức design intent; execution và giới hạn từng nhóm ở §8. D1–D5 theo [Technical Review §2](task07-technical-dependency-review.md); D3 giữ visual proposal, D4 dùng dữ liệu mẫu; không tự chốt contract. Thay đổi trace về Feature/FR/US/AC/VI, không thêm chức năng chỉ để đẹp.

<a id="dx-01"></a>

### DX-01 / DH-01 — home, explore, detail, detailSea

- **Existing target node IDs:** [home `143:1626`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), [explore `143:1644`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail `144:652`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [detailSea `144:712`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-712).
- **Categories / branch classification:** Reuse Existing; Update Required; New State Required; Pending Technical Contract; Conditional; D1, D2, D3, D4, D5.
- **Requirement trace:** [FEAT-02](../design/m03-ux-flow-screen-specification.md#feat-02), [FEAT-03](../design/m03-ux-flow-screen-specification.md#feat-03), [FEAT-04](../design/m03-ux-flow-screen-specification.md#feat-04), [FEAT-05](../design/m03-ux-flow-screen-specification.md#feat-05), [FEAT-26](../design/m03-ux-flow-screen-specification.md#feat-26), [FEAT-27](../design/m03-ux-flow-screen-specification.md#feat-27); [FR-001](prd-functional-requirements.md#fr-001), [FR-002](prd-functional-requirements.md#fr-002), [FR-003](prd-functional-requirements.md#fr-003), [FR-004](prd-functional-requirements.md#fr-004), [FR-028](prd-functional-requirements.md#fr-028), [FR-029](prd-functional-requirements.md#fr-029); [US-001](user-stories.md#us-001), [US-002](user-stories.md#us-002), [US-003](user-stories.md#us-003), [US-004](user-stories.md#us-004), [US-023](user-stories.md#us-023), [US-024](user-stories.md#us-024); VI-1, VI-3, VI-4. AC chi tiết ở [DH-01](task07-design-handoff.md#dh-01)/story nguồn.
- **Planned delta:** Giữ Home hero/CTA và card/ảnh. Explore/detail thêm vị trí provenance/source/checkedAt, giờ/giá/knownzero/unknown/N-A theo thuộc tính. Search/filter + no-results là Should proposal; external map/pricefilter không chọn Could.
- **UX composition đề xuất:** Source summary gần dữ liệu được mô tả, mở chi tiết tại chỗ; không gắn một nhãn verified cho toàn card. Không claim rating/live availability hoặc thêm action đưa POI vào current.
- **New state/section candidate:** Catalog no-results/filter summary có thể dùng section/variant trong Explore sau approval; chưa cần route mới. Data values là mẫu/chưa xác minh tới khi TE-01 đạt.
- **DS reuse targets:** DestinationCard 125:245; TravelMedia124:318; TextField124:115; FeedbackBanner122:216; BottomNavigation124:156.
- **Review dependencies:** [TR-01](task07-technical-dependency-review.md#tr-01), [TR-04](task07-technical-dependency-review.md#tr-04), [TR-12](task07-technical-dependency-review.md#tr-12).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-02"></a>

### DX-02 / DH-02 — input, inputPerson, inputError

- **Existing target node IDs:** [input `143:1658`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [inputPerson `144:1064`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1064), [inputError `144:1156`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1156).
- **Categories / branch classification:** Reuse Existing; Update Required; Pending Technical Contract; Conditional; D1, D2, D3, D5.
- **Requirement trace:** [FEAT-01](../design/m03-ux-flow-screen-specification.md#feat-01), [FEAT-07](../design/m03-ux-flow-screen-specification.md#feat-07); [FR-005](prd-functional-requirements.md#fr-005), [FR-006](prd-functional-requirements.md#fr-006), [FR-009](prd-functional-requirements.md#fr-009); [US-005](user-stories.md#us-005), [US-006](user-stories.md#us-006), [US-009](user-stories.md#us-009); VI-1, VI-3. AC chi tiết ở [DH-02](task07-design-handoff.md#dh-02)/story nguồn.
- **Planned delta:** Giữ5 trường bắt buộc và optional không default; gọn helper phạm vi ngân sách; exact group total đứng vững khi đổi basis, approximation có nhãn. Input/error/focus/keyboard preservation theo AC.
- **UX composition đề xuất:** Error chữ bên field, focus không bị clipping tại cặp days/people; CTA valid/disabled/busy rõ. Date/people/numeric boundary dùng review annotation, không hiển thị giới hạn tự đặt cho người dùng.
- **New state/section candidate:** Không thêm screen; reuse field states. Provider payload disclosure rút gọn chỉ khi PD-02 có dataflow thật; preferenceShould theo scope, không thêm required mode/startpoint.
- **DS reuse targets:** TextField124:115 (focus124:121/error124:127); ActionButton122:166; TopBar124:312.
- **Review dependencies:** [TR-02](task07-technical-dependency-review.md#tr-02), [TR-04](task07-technical-dependency-review.md#tr-04), [TR-10](task07-technical-dependency-review.md#tr-10), [TR-12](task07-technical-dependency-review.md#tr-12).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-03"></a>

### DX-03 / DH-03 — generation, generationError, generationUnknown

- **Existing target node IDs:** [generation `144:1233`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233), [generationError `144:1260`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1260), [generationUnknown `144:1284`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1284).
- **Categories / branch classification:** Reuse Existing; Update Required; New State Required; Pending Technical Contract; D1, D2, D3, D4.
- **Requirement trace:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18); [FR-007](prd-functional-requirements.md#fr-007), [FR-008](prd-functional-requirements.md#fr-008), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008); VI-1. AC chi tiết ở [DH-03](task07-design-handoff.md#dh-03)/story nguồn.
- **Planned delta:** Giữ focused layout/Back/input preservation. Chuẩn bị generation loading, independent checking stage, rejected output, error/unknown/retry/refusal/abstain đúng ngữ cảnh; success chỉ sau checks theo policy.
- **UX composition đề xuất:** Không giả progress%/thời gian chờ. Copy rõ mock environment hoặc realAI khi tích hợp đã có; giữ result-not-known khác lỗi và no silent fallback. Không dùng validation-state hiện có của draft như đã đúng initial context.
- **New state/section candidate:** Đề xuất context-specific generation checking và rejected-output state từ frame generation/error, có thể variant/clone đại diện sau PO duyệt. Placeholder provider-neutral; không chọn status/errorcode/API.
- **DS reuse targets:** FocusedTopBar140:586; ActionButton122:166; FeedbackBanner122:216.
- **Review dependencies:** [TR-02](task07-technical-dependency-review.md#tr-02), [TR-03](task07-technical-dependency-review.md#tr-03), [TR-07](task07-technical-dependency-review.md#tr-07).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-04"></a>

### DX-04 / DH-04 — timeline, updated, reopened

- **Existing target node IDs:** [timeline `143:1685`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [updated `143:1795`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795), [reopened `144:1541`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541).
- **Categories / branch classification:** Reuse Existing; Update Required; New State Required; Pending Technical Contract; Conditional; D1, D2, D3, D4, D5.
- **Requirement trace:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-08](../design/m03-ux-flow-screen-specification.md#feat-08), [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09), [FEAT-10](../design/m03-ux-flow-screen-specification.md#feat-10), [FEAT-11](../design/m03-ux-flow-screen-specification.md#feat-11), [FEAT-12](../design/m03-ux-flow-screen-specification.md#feat-12), [FEAT-13](../design/m03-ux-flow-screen-specification.md#feat-13), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-19](../design/m03-ux-flow-screen-specification.md#feat-19), [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21), [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22), [FEAT-25](../design/m03-ux-flow-screen-specification.md#feat-25); [FR-007](prd-functional-requirements.md#fr-007), [FR-010](prd-functional-requirements.md#fr-010), [FR-011](prd-functional-requirements.md#fr-011), [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014), [FR-015](prd-functional-requirements.md#fr-015), [FR-016](prd-functional-requirements.md#fr-016), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025); [US-010](user-stories.md#us-010), [US-011](user-stories.md#us-011), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028); VI-1, VI-3. AC chi tiết ở [DH-04](task07-design-handoff.md#dh-04)/story nguồn.
- **Planned delta:** Tách “Ngân sách nhóm” khỏi “Dự toán chi phí”; range/breakdown/coverage/source và unknown hiện rõ. Day timeline giữ DS. Coverage phân biệt check nào có căn cứ, chưa full feasibility nếu thiếu travel.
- **UX composition đề xuất:** Đề xuất một summary cost trước timeline, breakdown theo khoản mở tại chỗ; warning có text/icon. Initial budget-soft là proposal trên Timeline: review -> ack riêng -> explicit accept/save; no-soft không thêm ack giả.
- **New state/section candidate:** Đề xuất trạng thái Timeline proposal chưa ack/ack đúng/ack stale và required-data unknown; dùng reuse parent Timeline, có thể sections/modal/representative state frames. Chưa chọn có một hay hai CTA accept/save hoặc lifecycle fields.
- **DS reuse targets:** DayHeader122:249; TimelineCard122:254; TravelBadge122:268; FeedbackBanner122:216; ActionButton122:166; TextAction122:266.
- **Review dependencies:** [TR-04](task07-technical-dependency-review.md#tr-04), [TR-05](task07-technical-dependency-review.md#tr-05), [TR-07](task07-technical-dependency-review.md#tr-07), [TR-08](task07-technical-dependency-review.md#tr-08), [TR-09](task07-technical-dependency-review.md#tr-09).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-05"></a>

### DX-05 / DH-05 — draft, discardDraft, discardReview

- **Existing target node IDs:** [draft `143:1713`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713), [discardDraft `143:1824`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1824), [discardReview `144:1844`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1844).
- **Categories / branch classification:** Reuse Existing; Update Required; Pending Technical Contract; Conditional; D1, D2, D3, D5.
- **Requirement trace:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14), [FEAT-16](../design/m03-ux-flow-screen-specification.md#feat-16); [FR-017](prd-functional-requirements.md#fr-017), [FR-021](prd-functional-requirements.md#fr-021), [FR-022](prd-functional-requirements.md#fr-022); [US-014](user-stories.md#us-014), [US-017](user-stories.md#us-017), [US-018](user-stories.md#us-018); VI-2, VI-4. AC chi tiết ở [DH-05](task07-design-handoff.md#dh-05)/story nguồn.
- **Planned delta:** Sửa nhiều name/time giữ poiId và current; actual data change invalidate check/ack. Discard/Reject xác nhận và Continue editing giữ draft/ngữ cảnh.
- **UX composition đề xuất:** Giữ DayTabs/fields, phân cấp CTA Check rõ; no success khi chưa Confirm. Draft không autosave lâu dài. Không đưa replace picker vào official khi Could chưa chọn.
- **New state/section candidate:** Không thêm route; existing discard modal/state dùng lại. Navigation/gesture/background và revision contract còn review, không tự thêm auto-discard.
- **DS reuse targets:** TextField124:115; DayTab122:211; ActionButton122:166; FocusedTopBar140:586.
- **Review dependencies:** [TR-06](task07-technical-dependency-review.md#tr-06), [TR-08](task07-technical-dependency-review.md#tr-08), [TR-12](task07-technical-dependency-review.md#tr-12).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-06"></a>

### DX-06 / DH-06 — review, soft

- **Existing target node IDs:** [review `143:1750`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [soft `144:1402`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402).
- **Categories / branch classification:** Reuse Existing; Update Required; New State Required; Pending Technical Contract; Conditional; D1, D2, D3, D4, D5.
- **Requirement trace:** [FEAT-13](../design/m03-ux-flow-screen-specification.md#feat-13), [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18); [FR-016](prd-functional-requirements.md#fr-016), [FR-018](prd-functional-requirements.md#fr-018), [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020), [FR-032](prd-functional-requirements.md#fr-032); [US-012](user-stories.md#us-012), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016); VI-2, VI-3. AC chi tiết ở [DH-06](task07-design-handoff.md#dh-06)/story nguồn.
- **Planned delta:** Diff/hệ quả/chi phí/check coverage và explicit draft acknowledgment khác Confirm; only soft eligible sau review/ack đúng draft/check/revision, atomic apply giữ current trước Confirm.
- **UX composition đề xuất:** Đề xuất acknowledgment control có label riêng cạnh warning summary, không mặc định checked; Confirm disabled/lý do khi chưa đủ. Không đưa initial proposal sang batch review.
- **New state/section candidate:** Ack unchecked/checked/stale biểu diễn bằng section/state reuse soft/review; component composition mới chỉ đề xuất, không thêm ActionButton variant hay field contract.
- **DS reuse targets:** DiffRow122:241; FeedbackBanner122:216; ActionButton122:166; TextAction122:266.
- **Review dependencies:** [TR-04](task07-technical-dependency-review.md#tr-04), [TR-06](task07-technical-dependency-review.md#tr-06), [TR-07](task07-technical-dependency-review.md#tr-07).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-07"></a>

### DX-07 / DH-07 — checking, hard, unknown, stale, checkError

- **Existing target node IDs:** [checking `143:1768`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768), [hard `144:1307`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown `143:1780`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [stale `144:1338`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338), [checkError `144:1369`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1369).
- **Categories / branch classification:** Reuse Existing; Update Required; New State Required; Pending Technical Contract; Conditional; D1, D2, D3, D4, D5.
- **Requirement trace:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18), [FEAT-19](../design/m03-ux-flow-screen-specification.md#feat-19); [FR-007](prd-functional-requirements.md#fr-007), [FR-011](prd-functional-requirements.md#fr-011), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); [US-007](user-stories.md#us-007), [US-015](user-stories.md#us-015), [US-028](user-stories.md#us-028); VI-1, VI-2, VI-3. AC chi tiết ở [DH-07](task07-design-handoff.md#dh-07)/story nguồn.
- **Planned delta:** Giữ từng check-state rõ; invalid/overlap/verifiedclosed hard, required hours/cost unknown chặn, notChecked/checking/stale/error không Confirm. Message nêu dữ liệu/check và activity liên quan.
- **UX composition đề xuất:** Unknown dùng dashed/neutral theo DS, không success; recovery Check lại/Sửa tiếp khi hợp policy. Coverage không thêm taxonomy/severity mới hoặc bỏ required checks.
- **New state/section candidate:** Required hours/cost unknown có thể khác nội dung trên existingunknown; stale ack tách validity từ check state về mặt logic, chưa enum mới. Travel detail chỉ khi scope/data/contract đủ.
- **DS reuse targets:** FeedbackBanner122:216; ActionButton122:166; FocusedTopBar140:586.
- **Review dependencies:** [TR-03](task07-technical-dependency-review.md#tr-03), [TR-07](task07-technical-dependency-review.md#tr-07), [TR-08](task07-technical-dependency-review.md#tr-08).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-08"></a>

### DX-08 / DH-08 — trips, empty, reading, readError

- **Existing target node IDs:** [trips `144:846`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [empty `144:1698`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1698), [reading `144:1869`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1869), [readError `144:1747`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747).
- **Categories / branch classification:** Reuse Existing; Update Required; New State Required; Pending Technical Contract; Conditional; D1, D2, D3, D4, D5.
- **Requirement trace:** [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21), [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22), [FEAT-23](../design/m03-ux-flow-screen-specification.md#feat-23), [FEAT-24](../design/m03-ux-flow-screen-specification.md#feat-24); [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024), [FR-026](prd-functional-requirements.md#fr-026), [FR-027](prd-functional-requirements.md#fr-027); [US-019](user-stories.md#us-019), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022); VI-1, VI-4. AC chi tiết ở [DH-08](task07-design-handoff.md#dh-08)/story nguồn.
- **Planned delta:** Danh sách/empty/loading/read-error đúng record, legacy không tương thích rõ, giữ dữ liệu và retry. Snapshot provenance/read state không gọi AI lại.
- **UX composition đề xuất:** Core list/select/open đơn giản; mixed-record partial recovery là proposal TR-09, chưa UIofficial. Rename/delete Should không tự gán title bounds hoặc current-after-delete.
- **New state/section candidate:** Existingempty/readError reuse; mixed recovery/rename/delete dialogs chỉ candidate sau review, không frame mới đã tạo.
- **DS reuse targets:** DestinationCard125:245 hoặc existing trip row composition; FeedbackBanner122:216; ActionButton122:166; BottomNavigation124:156.
- **Review dependencies:** [TR-09](task07-technical-dependency-review.md#tr-09), [TR-12](task07-technical-dependency-review.md#tr-12).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-09"></a>

### DX-09 / DH-09 — saving, saved, saveError

- **Existing target node IDs:** [saving `144:1453`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1453), [saved `144:1479`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1479), [saveError `144:1800`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800).
- **Categories / branch classification:** Reuse Existing; Update Required; Pending Technical Contract; D1, D2, D3.
- **Requirement trace:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21), [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22); [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024); [US-013](user-stories.md#us-013), [US-019](user-stories.md#us-019); VI-1. AC chi tiết ở [DH-09](task07-design-handoff.md#dh-09)/story nguồn.
- **Planned delta:** Manual Save/new-vs-update intent, busy/doublepress lock, success sau actual write, error giữ current/record và retry không duplicate. Proposal ack guard vẫn áp dụng ở boundary.
- **UX composition đề xuất:** Success/error copy nêu kết quả thực, không tự overwrite opened record vì initial generation mới. CTA retry không tạo ack hoặc success sớm.
- **New state/section candidate:** Reuse3states; target-record/lifecycle không chọn trước PD-08/09. Không autosave/undo/cloud mới.
- **DS reuse targets:** ActionButton122:166 busy/disabled; FeedbackBanner122:216; FocusedTopBar140:586.
- **Review dependencies:** [TR-05](task07-technical-dependency-review.md#tr-05), [TR-09](task07-technical-dependency-review.md#tr-09).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-10"></a>

### DX-10 / DH-10 — offline

- **Existing target node IDs:** [offline `144:1639`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1639).
- **Categories / branch classification:** Reuse Existing; Update Required; Pending Technical Contract; D1, D2, D3, D4.
- **Requirement trace:** [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22), [FEAT-25](../design/m03-ux-flow-screen-specification.md#feat-25); [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025); [US-020](user-stories.md#us-020); VI-1. AC chi tiết ở [DH-10](task07-design-handoff.md#dh-10)/story nguồn.
- **Planned delta:** Đọc snapshot local/source/freshness/coverage và giới hạn dữ liệu; không AIoffline/check mạng/refresh ngầm.
- **UX composition đề xuất:** Banner offline không chặn đọc record đã có; không gọi snapshot đã lưu là xác minh hiện tại. Device connectivity/insets không suy từ Figma.
- **New state/section candidate:** Reuse existingoffline; native cold-start/airplane-mode evidence sau implementation, không đạt chỉ bằng ảnh.
- **DS reuse targets:** FeedbackBanner122:216; TimelineCard122:254; BottomNavigation124:156.
- **Review dependencies:** [TR-09](task07-technical-dependency-review.md#tr-09), [TR-10](task07-technical-dependency-review.md#tr-10).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

<a id="dx-11"></a>

### DX-11 / DH-11 — personal, privacy, help, credits

- **Existing target node IDs:** [personal `144:772`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-772), [privacy `144:954`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954), [help `144:903`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-903), [credits `144:1009`](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009).
- **Categories / branch classification:** Reuse Existing; Update Required; Pending Technical Contract; Conditional; D1, D2, D3, D4, D5.
- **Requirement trace:** [FEAT-28](../design/m03-ux-flow-screen-specification.md#feat-28), [FEAT-29](../design/m03-ux-flow-screen-specification.md#feat-29); [FR-030](prd-functional-requirements.md#fr-030), [FR-031](prd-functional-requirements.md#fr-031); [US-025](user-stories.md#us-025), [US-026](user-stories.md#us-026); VI-4. AC chi tiết ở [DH-11](task07-design-handoff.md#dh-11)/story nguồn.
- **Planned delta:** Guest5 tabs giữ, không auth. Privacy phân biệt lưu local, backend generation và provider processing; payload tối thiểu, key server; Help giải thích budget/estimate/unknown/retry/offline. Attribution ảnh tách sourcePOI.
- **UX composition đề xuất:** Đề xuất3nhóm disclosure bằng existingSectionHeading/PersonalRow; provider/retention copy ghi pending nội bộ, không claim toàn bộdata local hoặc thời gian xóa. SupportingCould không giảm privacyNFR bắt buộc cho AI.
- **New state/section candidate:** Không screen mới; external links trongcredits hiện có giữlicense, không thêm service/chat. Chỉ publishrealAIprivacy sau actualdataflowreview.
- **DS reuse targets:** PersonalRow122:275; SectionHeading124:315; TextAction122:266; BottomNavigation124:156.
- **Review dependencies:** [TR-10](task07-technical-dependency-review.md#tr-10), [TR-11](task07-technical-dependency-review.md#tr-11), [TR-12](task07-technical-dependency-review.md#tr-12).
- **Execution / verification:** Xem kết quả theo DX tại [§8](#task07-execution-evidence). Screenshot/visual đã review; contract-dependent interactions chưa khóa, native và click-through chưa PASS.

## 4. Luồng giá trị và ranh giới

```text
Home -> Input -> Generation -> GenerationChecking -> Timeline -> Manual Save -> Trips/Reopen
                                      | rejected/error/unknown -> retry/back
Initial soft proposal -> đọc range/warning -> ACK preview -> Save visual only [contract pending]
Current -> Draft -> Check -> Review -> Confirm demo -> Updated
                  | soft -> ACK preview -> Confirm visual only [contract pending]
                  | hard/error/unknown/stale -> blocked -> sửa/kiểm lại
Cancel/Reject -> Discard prompt -> tiếp tục sửa hoặc bỏ draft
```

Luồng above là Figma walkthrough/mẫu; không có engine validation/identity/persistence thật. Preview acknowledgment không đóng PD/AC. Danh sách node và QA ở §8.

## 5. Components và states

Giữ35 frame gốc và8 state đại diện, ba reusable compositions; không Feature/FR/route/token mới. Inventory ở §8/handoff.

## 6. Execution checklist

- [x] PO cấp quyền design; archive35 frame trước sửa; official IDs giữ nguyên.
- [x] Dùng lại DS2.1, token/style/component; render/critique đủ43 frame, sửa lỗi thấy được.
- [x] Nhãn dữ liệu mẫu/unknown, source ảnh khác POI verification; không tự thêm Could.
- [x] Audit graph, active tabs, blocked-action boundaries; lưu evidence.
- [ ] Actual Present click-through; runtime/native/keyboard/text scaling/safe area.
- [ ] Contract/data và chín incomplete AC đủ điều kiện final development handoff.
- [ ] M01 nghiệm thu visual/Week3 cuối.

## 7. Design Quality Review

Áp dụng mobile-uiux-pro-max (hierarchy, spacing, states, accessibility) và figma-use/generate-design, ưu tiên đọc requirement và DS có sẵn. Không thêm gradient/glass/shadow/card để lấp chỗ trống; không chấm điểm cao khi chưa có evidence. Critique/fix/retest và các phép kiểm thực tế ở §8.

<a id="task07-execution-evidence"></a>

## 8. Kết quả Task07B/C — snapshot 01/12/2026

Nguồn quyền: [PO-2026-12-01-01](decision-log.md#po-2026-12-01-01). Official page `143:1625` giữ35 node gốc và thêm8 state đại diện, tổng43 frame; không thêm feature/route. [Archive trước sửa](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=189-2136) giữ35 frame. [Figma official](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626).

| Nhóm | Thực hiện / critique và sửa trực tiếp | Trạng thái và giới hạn |
| --- | --- | --- |
| DX-01 Home/Explore/Detail | Giữ ảnh có attribution; bố cục editorial, bỏ banner dư; thêm nguồn/giá/giờ chưa xác minh; search và no-results chỉ mẫu Should | DESIGN COMPLETED phần approved; search DESIGN PROPOSED/conditional; verified POI BLOCKED DATA |
| DX-02 Planner | Năm required, optional không tự chọn; helper budget gọn, lỗi chữ; buffer4px quanh content bảo vệ focus; bỏ mức người1–10 khỏi copy vì boundary chưa chốt | Visual reviewed; date/people-change/bounds còn contract/AC pending; keyboard/native NOT RUN |
| DX-03 Generation | Tách tạo/đối chiếu/rejected/error/unknown; copy giữ input/current, retry/back rõ; không claim AI thật | DESIGN COMPLETED mẫu; request identity/late-result/quota/provider BLOCKED TECHNICAL/DATA |
| DX-04 Timeline/Cost | Tách dự toán2.6–2.9triệu khỏi input3triệu; thêm breakdown, scope/unknown; bỏ card viền lặp, Save chính/Edit phụ | DESIGN COMPLETED mẫu; ledger/provenance/persistence contract pending |
| DX-04 Initial soft | Ba state chưa đọc/đã đọc/stale, range2.7–3.4triệu, cảnh báo vượt400nghìn ở mức cao; ack riêng, lối điều chỉnh input; Save không là ack | DESIGN PROPOSED; Save sau ack chỉ hiển thị, chưa nối apply/save vì PD-04/TR-05 |
| DX-05/06 Draft/Review | Diff phẳng, Cũ/Mới có nhãn; ack draft riêng; tiêu đề Draft bị cắt đã xuống dòng và render lại | Approved visual completed; checked-soft Confirm chưa nối, atomicity/revision chưa kiểm runtime |
| DX-07 Blockers | Checking/Hard/Unknown/Stale/Error khác thông điệp; unknown viền đứt; không active Confirm cho blocker | Visual reviewed; boundary/taxonomy/required coverage chưa tự chốt |
| DX-08/09 Trips/Save | Giữ read/loading/empty/save-error/retry; sửa ảnh empty đè chữ và tiêu đề Saved bị cắt; không migrate/overwrite dữ liệu cũ | Visual completed; mixed recovery/rename/delete-active còn BLOCKED TECHNICAL/AC, không tạo thêm Could |
| DX-10 Offline | Nêu chỉ đọc lịch local, AI mới cần mạng; giữ nút mở lịch | Visual completed; offline cold-start/device NOT RUN |
| DX-11 Personal/Privacy/Help | List phẳng, guest; giải thích local và tương lai backend/provider, không bịa retention; Help theo tác vụ | Visual completed; provider-specific privacy BLOCKED DATA/AC100 |

### Node mới và khả năng sử dụng

| State | Node | Liên kết nguồn nghiệp vụ |
| --- | --- | --- |
| generationChecking | `197:1506` | DH-03 / US-007, US-008 |
| generationRejected | `197:1518` | DH-03 / FR-007/008 |
| initialSoft | `197:1530` | DH-04 / US-013 / AC-049..055 |
| initialSoftAcknowledged | `197:1561` | DH-04 / cùng proposal intent, không contract approved |
| initialSoftStale | `197:1592` | DH-04 / invalidate acknowledgment |
| draftSoftAcknowledged | `197:1623` | DH-06 / US-016 / AC-066..070 |
| costBreakdown | `197:1641` | DH-04 / US-010 / FR-012..014 |
| exploreNoResults | `197:1672` | DH-01 / US-002 / AC-005, Should conditional |

Thêm đúng3 reusable compositions ở DS page: FactRow `190:591`, CostSummary `190:594`, AcknowledgmentRow `190:599`. Không thêm token/style/ActionButton variant; dùng lại58 semantic variables/8 Roboto styles. Palette, typography và component contracts giữ nguyên. FactRow/Ack minHeight48, CostSummary112; ActionButton default56/min48, TextField default64/min48 và focus72/min48 được đọc trực tiếp. Đây là geometry thiết kế, không runtime touch/safe-area proof.

### Evidence và QA thực tế

- Tổng quan43 frame (evidence review lưu local; không thuộc bộ tài liệu publish), Before/After Timeline–Draft–Privacy (evidence review lưu local; không thuộc bộ tài liệu publish), inventory (evidence review lưu local; không thuộc bộ tài liệu publish), structural audit (evidence review lưu local; không thuộc bộ tài liệu publish).
- Screenshot Figma35before/43after lưu PNG trong thư mục evidence; đã nhìn đủ5 contact sheets và xem riêng các màn được sửa. Sau phát hiện, sửa/rerender title clipping, empty media collision, no-results copy, unsupported people limit và thiếu lối sửa initial proposal. Không lấy sốframe/token làm điểm thẩm mỹ.
- Visual critique: hierarchy dự toán/CTA rõ hơn; giảm card/diff viền; nhãn warning/unknown khác hình và chữ; ảnh chỉ ở discovery/trips/generation, không chen vào Review. Planner/Draft dài cần cuộn, viewport chặn tràn vào CTA/nav; ảnh tĩnh không chứng minh thao tác cuộn thực tế.
- Structural QA:232 destination references,0 missing destinations;120 tab instances được nối/active-self bỏ reaction; font thực tế chỉRoboto. Kiểm tra graph happy path, retry/back/discard/save/reopen và acknowledgment preview. Hidden inherited edit/save links trên4 node đã xóa.
- Cost breakdown dùng BACK để quay về đúng Timeline/Updated/Reopened đã mở, không đẩy mọi ngữ cảnh về Timeline gốc.
- Nhánh đủ dependency có graph: Home→Input→Generation→GenerationChecking→Timeline→Draft→Checking→Review→Updated→Saving→Saved→Reopened. Delay2s kế thừa walkthrough Figma, không quyết định timeout/latency backend.
- Initial ack và draft-soft ack chỉ nối qua lại representative frames;5 Save/Confirm controls tại boundary đều0reaction, gồm enabled-look sau ack. Không khóa contract hay giả vờ persistence. No-results/rejected/soft states có thể mở trực tiếp từ canvas; chưa có engine phân nhánh thật.
- Focus half-width: ảnh thực tế (evidence review lưu local; không thuộc bộ tài liệu publish) kiểm TextField hai cột với buffer4px; viền focus không bị cắt. Fixture QA tạm đã xóa khỏi Figma, không tăng số màn official. Đây không kiểm keyboard/native focus order.
- **Click-through: NOT RUN/BLOCKED TOOLING** — computer-use không khởi tạo được kernel (`The system cannot find the path specified`). Structural traversal không là interaction PASS. Native/VoiceOver/TalkBack/textscale200%/keyboard/safe-area/offline cold-start/AI evaluation: NOT RUN. Không chạy lại source validators vì source không đổi; không nâng evidence cũ.

### Bàn giao và dừng

Task07B hoàn thành phần visual đủ điều kiện, Task07C hoàn thành render/critique và structural audit; actual click-through và nhánh phụ thuộc contract/data chưa nghiệm thu. Chín AC incomplete, QR-02/03, TE và G1–G8 giữ nguyên. M01 review chất lượng trực quan và dependency disposition trước nghiệm thu cuối Week3; chưa Week4. Không commit/push hoặc thay đổi GitHub.


<a id="ds3-execution"></a>

## 9. DS3 full redesign — current execution

[PO-2026-12-01-03](decision-log.md#po-2026-12-01-03) thay visual constraints bằng Electric Getaway. §§1–8 là lịch sử; DX01–11/requirements không đổi.43 official targets, mapping/QA/pending tại [handoff](task07-design-handoff.md#ds3-current-handoff).

Discovery dùng ảnh/mosaic; Planner tập trung form; Timeline có trục thời gian; Draft/Review dùng fields/diff phẳng; recovery không mở thêm tác vụ. Library là main/instance editable.43PNG/5contact sheets, Before/After và graph audit ở [evidence](../design/evidence/ds3-2026-12-01/frame-map.json). Present luồng chính đã chạy; technical/native/AC/release vẫn pending đúng phạm vi.
