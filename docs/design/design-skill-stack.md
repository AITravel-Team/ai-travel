---
artifact: design-skill-stack-integration-audit
version: "0.2"
updated: 2026-12-01
status: stack_accepted_pilot_pending_PO_visual_review
figma_writes_authorized: Home_143_1626_and_Explore_143_1644_only
source_code_writes_authorized: false
---

# Design Skill Stack — Impeccable integration và read-only critique

## 1. Kết quả và provenance

Task nguồn: M01 “UPGRADE DESIGN SKILL STACK”. Cài project-local tại [`.agents/skills/impeccable/`](../../.agents/skills/impeccable/SKILL.md) trong worktree `ai-travel-week3-kb-sync`, branch `docs/week3-shared-knowledge-base`, HEAD `3c89134349eccdd9fada480517b1e215e6416113`. Không cài global hoặc vào repository-main; chưa commit/push/merge. Các thay đổi Week3 có trước được bảo toàn.

- Repository: [pbakaus/impeccable](https://github.com/pbakaus/impeccable/tree/d0a9235405a0e7878f6dc674679806d580fd5d8e).
- Package/skill version **4.12.1**, commit **`d0a9235405a0e7878f6dc674679806d580fd5d8e`**, engine manifest **0.1.33**; đây là ba định danh khác nhau.
- Source bundle: `.agents/skills/impeccable`, 69 upstream files; cài bằng skill-installer với pinned SHA, chỉ copy bundle, không chạy `npx impeccable install`.
- [UPSTREAM.json](../../.agents/skills/impeccable/UPSTREAM.json) ghi SHA-256 từng file nguồn và các adaptation. [SKILL.upstream.md](../../.agents/skills/impeccable/SKILL.upstream.md) giữ entrypoint gốc; `SKILL.md` là project adapter, `agents/openai.yaml` có metadata Codex đã chỉnh. References/scripts khác giữ nguyên.
- Giữ [Apache-2.0 LICENSE](../../.agents/skills/impeccable/LICENSE) và [NOTICE](../../.agents/skills/impeccable/NOTICE.md) cùng commit. NOTICE ghi iOS/Android references phái sinh nguồn MIT. Không lấy fonts/browser-extension assets vào app. Các license/notice hiện có của PM Skills và Mobile UI/UX không thay đổi.

Đã đọc README, entrypoint, cây files, package/engine manifests, license/notice, hook configuration/transformer, launcher Windows/POSIX và các điểm tải/chạy engine; đọc các playbook critique/rubric/layout/typeset/distill/bolder/polish và platform guidance liên quan. Browser bundle/minified library được kiểm kê và rà các điểm thực thi/kết nối, **không tuyên bố audit bảo mật đầy đủ mọi dòng hoặc binary**. Không build upstream hoặc chạy test suite/runtime của nó.

## 2. Dependencies, hooks và giới hạn thực thi

| Thành phần upstream | Quan sát | Disposition ở dự án |
| --- | --- | --- |
| Markdown playbooks | Dùng được như hướng dẫn, không cần package app mới | Đã tích hợp |
| Engine launcher | Windows `.cmd`/POSIX tìm binary/cache/PATH; có thể tải engine0.1.33 và kiểm checksum | File được giữ nguyên nhưng chưa chạy; không tải binary/cache |
| npm CLI/build | CLI yêu cầu Node>=18.19; repo build có Bun/Rust, optional native engine packages và dev dependencies AI SDK/browser tooling | Không thêm vào package.json/lockfile, không npm/pnpm install upstream, không build |
| Design hooks | PostToolUse/Stop có khả năng chạy detector; upstream installer có thể ghi provider configs | Không copy `.codex/hooks.json`, `.agents/hooks.json`, provider config hoặc đăng ký subagent |
| Live mode | DOM/browser injection, local-server, có tùy chọn chạy validation project; README mô tả fallback agent với bypass flags và inherited environment | Không kích hoạt, không inject, không start server; không chạy Apply |
| Context/init/document/doctor | Engine có thể ghi PRODUCT.md/DESIGN.md/sidecar, sửa drift hoặc tạo context artifacts | Adapter dùng trực tiếp KB hiện có; không chạy các lệnh này |
| Telemetry/catalog/update | README có cơ chế catalog/telemetry/update của executable tooling | Không chạy engine/installer/telemetry hoặc fetch catalog trong task này; không tuyên bố đã đổi global telemetry settings |

Giới hạn được thực thi bằng task scope và project entrypoint, **không phải sandbox kỹ thuật khiến các scripts không thể chạy**. Nếu muốn bật engine/hook/live về sau, cần task riêng, kiểm tra effects và quyền trước. Không áp dụng chỉ dẫn bypass approvals của upstream.

## 3. Shared Knowledge Base và trách nhiệm

```text
Research/Persona/Pain -> Product Decisions -> Feature/FR/US/AC/Flow
                                      -> DS3.0 -> Figma targets/evidence
    Mobile UI/UX: mobile usability/accessibility/state/platform
    Impeccable: composition/type/layout/anti-slop/critique
    Figma MCP: read/render, write only when authorized
    Week4 RN/QA: authorized implementation and real-device verification
```

Đọc [AI Context](../product/ai-context.md), [Decision Log](../product/decision-log.md), [Shared Context Rules](../../AGENTS.md#shared-context-rules), [KB index](README.md#knowledge-base-week3), requirements/flow liên quan và [DS3.0](design-system.md#design-system-v30). Electric Getaway/43 màn đã nghiệm thu; exploration kết thúc theo PO-2026-12-01-05. Chỉ critique trong phạm vi task; không tự redesign hoặc lặp sửa prototype thiếu bằng chứng mới. DS2.1 và kết quả pilot bên dưới là historical. Không tạo PRODUCT.md/DESIGN.md, KB hay yêu cầu song song; không cấp quyền code Week4 từ skill hoặc việc merge PR.

Xung đột được giải quyết theo PO/Shared Context Rules hiện hành: DS giữ palette/type/tokens/components, generic recommendations không tự thay. Ví dụ iOS reference ưu tiên SF/17pt không tự thay Roboto/type scale đại diện đang duyệt; nguyên tắc distill “smart defaults” không được tự chọn sở thích/phương tiện; không bỏ required warnings, explicit acknowledgment hoặc discard confirmation để giảm bước. Guideline “≤4 choices” không là lý do xóa Bottom Navigation5 mục đã duyệt. Những vấn đề này được nêu/review theo phạm vi, không tự đổi product.

## 4. Compatibility và mode routing

| Mode | Figma application | Expo/React Native application | Web-specific / giới hạn |
| --- | --- | --- | --- |
| critique | Screenshot, hierarchy, composition, density; dùng native Assessment A/rubric | Review màn thật sau khi có task/native capture | DOM detector/overlay không đánh giá Figma hoặc native TSX |
| layout | Auto Layout, spacing variables, grouping, scroll/CTA boundaries | Flexbox/gap/constraints, dynamic insets | Không chép CSS grid/container-query/browser viewport thành RN APIs |
| typeset | Existing text styles, role contrast, wrapping/measure | Theme/Text, font scaling và native fallback | rem/ch/text-wrap/@font-face là web-specific; không thêm font |
| distill | Bỏ visual redundancy/containers dư trong phạm vi | Giảm view dư khi được cấp quyền code | Không xóa nghiệp vụ/check/ack hoặc tự chọn input defaults |
| bolder | Tăng điểm nhấn một section bằng DS hiện có | Cùng ngôn ngữ visual trong shared components | Không thay brand, palette/type hoặc thêm effects đại trà |
| polish | Optical alignment, clipping, component consistency; render lại | Test states, keyboard, safe areas, scaling/OS thực | Detector clean hoặc screenshot không phải native PASS |

Đây là **một skill** `$impeccable` với argument/mode, không sáu command tools mới. Ví dụ: `$impeccable critique Home và Explore — read-only`. Ở lượt integration ban đầu, sáu mode được đối chiếu playbook/đường dẫn và chỉ critique chạy thử. Pilot sau PO approval đã áp dụng cả sáu mode trong phạm vi2màn; kết quả hiện hành ở [§7](#task07b-pilot-results). Impeccable không có Figma writer tích hợp riêng; sử dụng Figma MCP hiện có để thi hành khi được phép. Không tự chạy detect trên native source rồi coi kết quả rỗng là clean.

## 5. Read-only critique — Home và Explore

**Method: design review only (detector not applicable, native platform).** Assessment A chạy inline cho mobile-native prototype, không dùng subagents/Assessment B. Hai screenshot Figma được lấy trực tiếp ngày01/12/2026, frame390×900: [Home143:1626](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), [Explore143:1644](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644). Đây là thử nghiệm playbook đã adapt, không full upstream executable pipeline.

**Design specificity:** có nhận diện điểm đến và palette nhất quán; ảnh Hội An/Mỹ Khê tạo ngữ cảnh tốt. Home vẫn khá giống trang giới thiệu du lịch chung: một hero, lời dẫn, hai thumbnail; lợi ích lập lịch theo nhu cầu/ngân sách chưa được biểu đạt mạnh bằng bố cục. Explore là nơi chọn điểm, nên density nội dung hữu ích cần ưu tiên hơn cấu trúc hero. Không cần thay palette hoặc làm lại DS.

**Điểm tốt:** CTA Home rõ và ở vùng dưới; nền trắng/teal, type roles và nav có nhãn đồng nhất; không nhiều card lồng/gradient/shadow vô nghĩa. Ảnh là nội dung địa điểm, không minh họa trang trí tùy tiện. Không thấy cắt chữ ở hai viewport được render.

### Heuristics — chỉ phần quan sát được

| # | Tiêu chí | Home | Explore | Căn cứ / giới hạn |
| --- | --- | --- | --- | --- |
|1 | System status |3 |3 | Active tab có nền/nhãn; chưa kiểm loading thực |
|2 | Real-world language |3 |3 | Tiếng Việt rõ, tên điểm đến quen; AI Planner còn nhãn Anh |
|3 | Control/freedom |n/a |n/a | Không bấm Back/Cancel hoặc route trong task này |
|4 | Consistency |3 |3 | Palette/type/nav đồng nhất ở hai ảnh |
|5 | Error prevention |n/a |n/a | Không đánh giá engine/search validation từ ảnh tĩnh |
|6 | Recognition |2 |2 | Home thumbnail không có tên hiện cùng ảnh; Explore phần đầu cho ít điểm để so sánh |
|7 | Efficiency |n/a |n/a | Không đo task completion, gesture hoặc native keyboard |
|8 | Aesthetic/minimalism |2 |3 | Home lặp cùng ảnh Hội An; Explore gọn nhưng phần dẫn hơi chiếm diện tích |
|9 | Recovery |n/a |n/a | Error/retry ngoài target và chưa chạy tương tác |
|10 | Help |n/a |n/a | Help ngoài hai frame; không coi thiếu trên Home là sản phẩm không có Help |
| | **Tổng phần tĩnh** |**13/20** |**14/20** | Nhận định chuyên môn theo rubric, không điểm usability/accessibility hoặc gate nghiệm thu |

### Priority findings và hướng cải thiện — chưa áp dụng

1. **[P2] Home lặp cùng ảnh Hội An ở hero và thumbnail trái.** Thêm ít thông tin nhưng tăng cảm giác template/lặp. `distill/layout`: chỉ giữ một vai trò ảnh nổi trội, thumbnail đi kèm tên điểm và mục đích rõ trong scope catalog hiện có; không tự thêm ảnh/claim chưa có quyền.
2. **[P2] Explore dành nhiều chiều cao đầu màn cho headline/region/search/lời dẫn.** Ở390×900 chỉ thấy thông tin đầy đủ điểm đầu; ảnh điểm thứ hai ở sát nav, tên/nội dung dưới fold. `layout`: rút gọn phần dẫn và điều chỉnh nhịp khoảng cách bằng DS hiện có để người xem nhanh so sánh điểm đến. Đây không là lỗi mất dữ liệu đã chứng minh; scroll chưa test.
3. **[P2] Chức năng lập lịch theo ngân sách trên Home chưa nổi bật bằng ảnh và lời giới thiệu chung.** Minh Anh/Hoàng Nam có thể chưa thấy rõ khác biệt với một app xem điểm đến. `clarify/typeset/bolder`: làm rõ lợi ích đã được PO duyệt bằng hierarchy/copy ngắn, không hứa giá/AI thật khả dụng khi prototype còn sample.
4. **[P2] Các thumbnail Home thiếu nhãn điểm đến nhìn thấy ngay; CTA search Explore trông sẵn sàng trong khi contract chỉ là proposal.** `polish/harden`: kiểm nhãn nhận diện và ranh giới demo khi PO cho refinement. Search-proposal là giới hạn đã ghi nhận Task07, không phát hiện backend lỗi mới hoặc yêu cầu mở search ngay.

**Cognitive load:** một primary CTA rõ trên Home; không có wall-of-actions. Năm nav destinations là cấu trúc approved, không tự coi vượt4 là vi phạm. Vấn đề chính là lượng nội dung mới trên diện tích hiển thị và ảnh lặp, không phải thiếu thêm tính năng.

**Persona lens:** Jordan (mới dùng) nhận ra CTA Home nhưng thumbnail chưa giúp gọi tên lựa chọn; Casey (đang di chuyển) phải cuộn để xem thông tin điểm thứ hai; Minh Anh/Hoàng Nam từ [persona reference](../research/personas.md) cần hiểu giá trị lập lịch/ngân sách, nhưng persona vẫn là nguồn nghiên cứu đề xuất với giới hạn survey, không test người dùng đã thực thi. Không bịa thời gian hoàn thành, phản hồi hoặc tỷ lệ thành công.

**Emotional journey:** ảnh tạo cảm hứng; thumbnail lặp khiến phần giữa Home ít khám phá mới; CTA tạo kết thúc rõ. Explore có tính liên tục hình ảnh nhưng giá trị thông tin đến chậm. Chưa quan sát quá trình tương tác nên không kết luận retention/conversion.

Không đổi Figma/source theo các findings. Thứ tự cải thiện đề nghị sau PO acceptance: distill/layout trong phạm vi Home/Explore → typeset/clarify nếu cần → polish và render so sánh. Bolder chỉ dùng cho điểm nhấn cụ thể, không redesign toàn bộ.

### Run notes

- Context: đọc KB trực tiếp theo adapter; không chạy launcher/context download. Không có PRODUCT.md/DESIGN.md mới.
- Evidence: screenshot mới từ Figma MCP, không mutate. Snapshot390×900; chưa tablet/long text/Dynamic Type/interaction/native/device test.
- Detector, browser visibility/overlay/live-server, slug/storage/trend: không áp dụng trong controlled native read-only mode; không có server hoặc temp injection cần cleanup. Không báo detector PASS.
- Critique được lưu trong báo cáo task này theo yêu cầu, không ghi `.impeccable/critique` hoặc tạo source requirements song song. Chưa thực hiện refinement findings.
- **Questions skipped: read-only run.**

## 6. Validation và PO acceptance gate

Kiểm tra cấu trúc `SKILL.md`/frontmatter, metadata `agents/openai.yaml`, mode reference paths, provenance và toàn vẹn skill cũ. `skill-creator/quick_validate.py` chưa chạy thành công vì runtime thiếu PyYAML; dùng parser js-yaml sẵn có để kiểm YAML và assertions schema/naming/description/paths, không cài thêm dependency. Không gọi fallback này là full upstream test suite.

Codex discovery ở lần tích hợp đầu chỉ được kiểm cấu trúc. Sau PO approval/pilot, đã gọi Codex app-server `skills/list` với `forceReload:true` tại worktree `ai-travel-week3-kb-sync`: tìm thấy name `impeccable`, scope `repo`, `enabled:true`, đúng path SKILL.md. Evidence đã lọc (historical evidence giữ local). Đây là actual Codex discovery sau rescan, không khẳng định metadata của chat đang mở tự hot-reload; không chạy model hoặc Impeccable engine.

Stack đã được PO nghiệm thu tại [PO-2026-12-01-02](../product/decision-log.md#po-2026-12-01-02); Home/Explore pilot được giao riêng. Chờ PO nghiệm thu trực quan pilot trước rollout. Việc cài skill không chốt technical contract/dataset/provider và không đóng các AC/gates pending.

### Kết quả validation thực thi

- PASS: YAML/schema tên/description, metadata Codex/default prompt `$impeccable`, sáu mode reference paths và local links trong entrypoint/báo cáo.
- PASS: `node --check` đối với năm JavaScript bundle/helper được cài; đây chỉ syntax check, không chạy browser/engine hoặc security certification. Windows/POSIX launcher chưa runtime-test.
- PASS: đối chiếu hash 69 skill cũ (68 PM/PO + 1 Mobile UI/UX), không file mất. Tổng folder skill hiện70. Trong các file tồn tại trước task, chỉ Design README được thêm đoạn liên kết; AGENTS/Research/PRD/FR/US/AC/DS/source/config/package/lockfile giữ nguyên byte.
- PASS: 68 upstream resources được kiểm hash, gồm entrypoint gốc được lưu ở SKILL.upstream.md; metadata openai.yaml là adaptation có ghi nhận. Thêm74file gồm bundle/provenance/license/adapter và báo cáo; không tạo project hooks/provider config hoặc dependency mới.
- Screenshot mới của Home (historical evidence giữ local) và Explore (historical evidence giữ local) giống byte với evidence Task07 hiện có, nên tái sử dụng hai ảnh, không tạo bản sao trong repo. Việc này xác nhận ảnh lưu phù hợp lần render hiện tại, không chứng minh mọi node Figma giữ nguyên bằng hash toàn file.
- PASS: `git diff --check`; working branch và HEAD giữ nguyên, toàn bộ thay đổi chưa commit. Cài bằng helper không chạy upstream installer/hooks/engine. Logs/hash snapshot lưu ngoài repo ở `local-audit-output`.
- BLOCKED: official quick validator thiếu PyYAML; đã kiểm schema bằng js-yaml có sẵn, không cài thêm package. Ở lượt integration ban đầu host discovery và refinement chưa thực hiện. Hiện Codex discovery sau forceReload đã xác nhận và sáu playbook áp dụng theo §7; executable detector/live/hooks và native/runtime/accessibility vẫn NOT RUN.

<a id="task07b-pilot-results"></a>

## 7. Task07B Home/Explore visual pilot — 01/12/2026

**Phạm vi:** [PO-2026-12-01-02](../product/decision-log.md#po-2026-12-01-02). Giữ original IDs: [Home143:1626](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), [Explore143:1644](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644). [Archive trước pilot214:2255](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=214-2255) chỉ chứa2frame Before, không là baseline official song song. Chưa PO visual acceptance hoặc rollout.

Before/After cùng viewport390×900 (historical evidence giữ local) · Home comparison (historical evidence giữ local) · Explore comparison (historical evidence giữ local).

| Playbook / thay đổi thực tế | Lý do thiết kế và critique sau sửa |
| --- | --- |
| critique | Native Assessment A/rubric, đọc PRD FR001/002/028, US001/002/023, AC001/002/004/005/093/094 và DS; không detector web. Trước: Home lặp ảnh, thumbnail thiếu tên; Explore phần đầu dài, hai ảnh lớn cùng topology |
| layout | Home: intro/value → một hero Hội An → hàng Mỹ Khê → CTA; Explore: heading ngắn/search → panorama Hội An → hàng Mỹ Khê. Nhịp hình ảnh thay đổi có mục đích, không website3cards thu nhỏ |
| distill | Ẩn thumbnail Hội An trùng, section dẫn/lặp region và banner dư; giữ source/sample disclosure. Explore vẫn mở Detail, Planner qua CTA/nav, không bỏ requirement hoặc thêm filter |
| typeset | Giữ8Roboto styles; title28/36, section22/28, body16/24, label14/20, caption12/16. Dùng phân vai/line break/proximity thay vì thêm font/scale. Hai tên điểm đọc được cùng ảnh |
| bolder | Một ảnh Hội An làm trọng tâm; Mỹ Khê thành hàng ảnh–chữ phân cấp phụ. Giá trị thời gian/ngân sách/lịch mẫu xuất hiện ngay dưới headline; không gradient/pill/shadow/new palette |
| polish | Render đầu phát hiện ảnh nested instance không co, đè chữ. Sửa composition photo containment rồi render lại: hết overlap, CTA/nav không bị che. Không nghiệm thu bản lỗi từ metadata |

**Composition hỗ trợ:** `217:107` là main composition scope pilot, hai instances `217:115`/`217:123`, dùng ảnh license có sẵn, DS radius/style/spacing. Nằm ngoài screen bounds trên page prototype; không sửa/publish DS library, không new semantic token/variant hoặc technical contract. Không detach/chỉnh DS main component; những layer cũ không dùng được giữ hidden trong2frame đã archive để đối chiếu.

**Critique sau sửa:** Home không còn ảnh lặp, giá trị lập lịch rõ hơn và hai điểm đến có vai trò khác nhau. Explore đưa cả tên/mô tả hai điểm vào viewport, giảm cấu trúc lặp. Còn giới hạn: dùng2ảnh có sẵn nên chưa có art-direction asset mới; search vẫn visual proposal/0query reaction; nhãn nav và body dài cần text scaling/native QA. Không dùng vẻ ngoài nút/search để claim feature đã hoạt động. Không tự cho điểm usability tăng khi chưa test người dùng.

**Visual checks:** Hai lần layout quan trọng đã render/quan sát; bản lỗi được loại khỏi handoff cuối. Ảnh final không thấy chữ cắt/đè ảnh/CTA che. Home content608 trong viewport612; Explore636 trong688 ở canvas390×900. Mỗi màn có đúng2visible photo fills khác hash, fontRoboto; hình chỉ là content photos, phần UI còn editable. DS collection/style/library giữ snapshot;41frame official khác không đổi trong các properties đã đối chiếu. Structured preservation evidence (historical evidence giữ local) ghi rõ trường kiểm và giới hạn hash, không giả full-file digest.

**Flow/guard:** Home CTA→Input, hero→Hội An Detail, hàng Mỹ Khê→Mỹ Khê Detail. Explore giữ Detail links/Planner và5tabs; không tạo lịch khi chỉ bấm Home CTA. Search không thêm query/filter, no-results hoặc service call; contract pending vẫn nguyên. Đã đối chiếu destinations cấu trúc, actual click-through/native/VoiceOver/TalkBack/DynamicType/safe-area runtime NOT RUN. Contrast roles giữ DS2.1, không tái gán PASS accessibility toàn sản phẩm từ hai ảnh.

**Direction đề nghị nếu PO chấp thuận:** giữ typography/palette, ưu tiên nội dung địa điểm thật; một ảnh chủ đạo và hàng phụ cho discovery; Planner tập trung form; Timeline/Review giữ mật độ thông tin tác vụ, không bê hero/ảnh vào mọi màn. Distill trước, polish sau; không rollout chỉ vì pilot có2frame đẹp hơn.

**Dừng:** trình PO đánh giá trực quan hai màn. Không source/requirements/Research/DS-token edits, không hooks/engine/live, không GitHub/commit/push/merge hoặc rollout41frame còn lại. Không đóng AC/technical/data/release gates từ pilot.
