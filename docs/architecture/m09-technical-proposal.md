---
status: approved-with-evidence-dependencies
updated: 2026-12-04
owner: M09
reviewers: M01, M02, M06, M07
note: Phương án kỹ thuật nền cho mobile prototype. AsyncStorage và route mapping đã được M01 đồng ý; các contract cụ thể chỉ được mở sau owner review.
---

# M09 — Phương án kỹ thuật mobile

> Mục 1–11 là **HISTORICAL — Week2**. Đọc [phương án Week4](#week4-local-completion-proposal) cho hướng triển khai mới; các quyết định kỹ thuật mới vẫn chờ duyệt.

## 1. Phạm vi

Tài liệu mô tả nền kỹ thuật của `apps/mobile` cho MVP theo Decision Log: nhập nhu cầu có cấu trúc, sinh lịch trình (mock), chỉnh sửa bản nháp, lưu và mở lại trên thiết bị.

Không nằm trong phạm vi (theo D03/D04/D07/D10): đăng nhập, đồng bộ cloud, cộng tác, chatbot ngân sách, offline AI, bản đồ.

Tài liệu này không tạo yêu cầu mới. Quyết định PO-2026-11-20-01/02 được áp dụng trực tiếp cho lưu trữ và luồng xác nhận.

## 2. Công nghệ

Theo `apps/mobile/package.json` và README của repo.

| Hạng mục | Lựa chọn |
|---|---|
| Framework | React Native + Expo, TypeScript |
| Điều hướng | expo-router (theo file trong `src/app/`) |
| Lưu trữ cục bộ | `@react-native-async-storage/async-storage` (JSON) |
| Quản lý repo | pnpm workspaces + Turborepo |
| Môi trường | Node.js 24.x, pnpm 11.25.0 |

Dữ liệu trong giai đoạn này là mock/fixture, không gọi API hay database thật (D05: AI sẽ gọi qua backend ở giai đoạn sau).

## 3. Cấu trúc thư mục

```
apps/mobile/src/
  app/
    trip-input.tsx          route SC-01, SC-02
    timeline.tsx            route SC-03, SC-04, SC-05
    saved-trips.tsx         route SC-06
  components/
    PlaceholderScreen.tsx   màn tạm, thay khi M06/M07 bàn giao
  contracts/
    types.ts                kiểu dữ liệu theo Mock Data Schema v0.3
  services/storage/
    tripStorage.ts          lưu/đọc lịch đã xác nhận
```

Các file sẵn có của nhóm không bị sửa ngoài phạm vi này.

## 4. Route mapping

Đề xuất ba route đã được M01 đồng ý cho nền prototype:

| Route | Màn | Owner | Ghi chú |
|---|---|---|---|
| `/trip-input` | SC-01 Trip Input, SC-02 Mock Generation | M06 | SC-02 là state sau khi gửi form |
| `/timeline` | SC-03 Timeline, SC-04 Draft Editing, SC-05 Review & Confirmation | M07 | Bản nháp không đổi lịch hiện hành trước xác nhận |
| `/saved-trips` | SC-06 Save & Reopen | M06 | Mở lịch đã lưu và cung cấp trạng thái đọc/lưu |

`/` vẫn là Foundation. Truyền id lịch trình giữa các route bằng query param khi cần.

## 5. Lưu trữ cục bộ

AsyncStorage, JSON, key `@ai_travel_saved_trips` đã được M01 đồng ý cho prototype Tuần 2.

- Giá trị là mảng `LocalRecord`: `{ schemaVersion, itinerary, savedAt, saveStatus }`.
- API duy nhất: `tripStorage.list()`, `get(id)`, `save(itinerary)`, `clear()`.
- Module khác không gọi `AsyncStorage` hay tự dùng key.
- `save` chỉ nhận lịch đã xác nhận (committed).
- Lưu thủ công từ Timeline theo PO-2026-11-20-01/02; không lưu khi bản nháp chưa xác nhận.
- Cho phép mở lịch đã lưu local khi mất mạng. D07 không biến luồng sinh/chỉnh AI thành offline.
- Đọc phải kiểm tra từng record và `schemaVersion`. Record sai cấu trúc hoặc version không hỗ trợ ném lỗi, không âm thầm bỏ qua hoặc ghi đè.
- Các thao tác lưu được tuần tự hóa để tránh hai cập nhật đồng thời mất dữ liệu.
- Lỗi đọc/ghi được ném ra để SC-06 hiển thị `read-error` / `write-error`.
- Không có chức năng xóa từng lịch và khôi phục; chưa thuộc phần được duyệt này.
- Không bao gồm đồng bộ cloud, chia sẻ hoặc khôi phục sau gỡ app/đổi máy.

## 6. Contracts

`src/contracts/types.ts` dịch từ Mock Data Schema v0.3 (owner M02). Consumer không tự sửa interface; thay đổi đi qua owner, kèm version và changelog.

Các chi tiết contract chưa được owner duyệt vẫn để mở tại interface tương ứng. Không suy ra hoặc đổi policy trong scope này.

## 7. Chính sách PO đã đồng bộ

- D12: ngân sách chuyến đi theo tổng ngân sách, có cơ sở tính theo người hoặc cả nhóm.
- D13/D09: thay đổi chỉ áp dụng sau khi người dùng xác nhận; Timeline chỉ lưu lịch đã xác nhận bằng thao tác thủ công.
- Chính sách ngân sách và conflict đã được PO-2026-11-20-01/02 duyệt. Các chi tiết hiển thị và contract được owner tương ứng xác nhận trước tích hợp.
- Bất kỳ thay đổi nào trái với Decision Log không được tự bổ sung ở tài liệu này.

## 8. Quy tắc tích hợp và review

Chạy ở thư mục gốc repo.

| Kiểm tra | Lệnh | Lỗi trả về |
|---|---|---|
| Type khớp contracts | `pnpm typecheck` | Module sai (M04–M07) |
| Không gọi API/DB thật | `git grep -nE "fetch\|axios\|firebase" -- apps/mobile/src` | M06/M07; M02 nếu nằm trong fixture |
| Chỉ lưu qua `tripStorage` | `git grep -n "AsyncStorage" -- apps/mobile/src` (chỉ được thấy trong `tripStorage.ts`) | M06 |
| Chưa xác nhận không áp dụng | sửa ở draft rồi thoát mà không xác nhận thì lịch hiện hành không đổi | M07 |
| Chạy được | `pnpm dev`, mở lần lượt các route | báo kèm bước tái hiện |

## 9. Việc chờ quyết định còn lại

| # | Nội dung | Người quyết | Ảnh hưởng |
|---|---|---|---|
| 1 | Xóa/khôi phục lịch đã lưu | M01 | `tripStorage` |
| 2 | Chi tiết contract owner duyệt | M02 và owner sử dụng | M06/M07 |
| 3 | Kiểm thử thiết bị, mở lại local offline | M10 | SC-06 |

## 10. Hướng dẫn chạy

```bash
git clone https://github.com/AITravel-Team/ai-travel.git
cd ai-travel
pnpm install --frozen-lockfile
cd apps/mobile
pnpm dev
```

- Mở `/trip-input`, `/timeline`, `/saved-trips` trên web.
- Kiểm tra kiểu: `pnpm typecheck` ở gốc hoặc `apps/mobile`.
- Xóa dữ liệu đã lưu khi test: gọi `tripStorage.clear()`.

Môi trường đã chạy thử: Windows, Expo web. Chưa kiểm tra Android/iOS.

## 11. Changelog

| Ngày | Thay đổi | Trạng thái |
|---|---|---|
| 2026-11-20 | Route 3 màn, AsyncStorage, contract v0.1 | proposed |
| 2026-11-20 | Đồng bộ quyết định PO lưu thủ công/offline và tăng validation, tuần tự lưu | proposed |


## Đồng bộ PO-2026-11-21-01

[Bốn baseline](../product/decision-log.md#po-2026-11-21-01) approved đúng phạm vi. Contract chung thêm Activity.name, canonical budget.groupTotalVnd/VND, Conflict object và draft/check revision; generation unknown tách check. Storage schema "0.2" bắt buộc name/groupTotalVnd/currency; "0.1" thiếu trường bị báo lỗi và giữ nguyên, không tự migrate/xóa/ghi đè. Migration/recovery bản cũ vẫn pending; schema validation không phải kiểm chứng ràng buộc nghiệp vụ. Không thêm UI hoặc tự mở toàn bộ Day 3. Kết quả kiểm tra 20/11 phản ánh commit cũ; phải chạy lại cho diff này.



<a id="week4-local-completion-proposal"></a>
## Week4 Technical Specification — 04/12/2026

**PO APPROVED FOR LOCAL IMPLEMENTATION — 04/12/2026**, theo [PO-2026-12-04-01](../product/decision-log.md#po-2026-12-04-01). Data/account/native evidence và owner review vẫn là dependencies. Phần mô tả audit dưới đây giữ snapshot trước triển khai; trạng thái thực thi mới xem báo cáo local Week4. Giữ nguyên 29 Features, 32 FR, 28 US, 111 AC và 4 Value Increments. Không thay PRD hoặc contract đang pending.

### A. Executive summary và nguồn

Ưu tiên VI-1: Input → real AI/backend → independent validation → proposal/Timeline → acknowledgment nếu soft budget warning → manual save/reopen offline. Tiếp theo VI-2 Draft → Check → Review → Confirm/Discard. Should/Could của VI-3/4 chỉ kích hoạt sau quyết định và dependency tương ứng.

MySQL8 + mysql2/SQL migrations được PO duyệt cho triển khai local tại PO-2026-12-04-01. Gemini là provider ưu tiên để xác minh account/model, không mặc định model trong skeleton còn khả dụng hoặc free tier đủ. Không thay AI thật bằng mock để tuyên bố đạt MVP.

Snapshot: main/HEAD `9054cd5eb913105375bc0528c8858984174045f0`; local branch `feat/week4-backup-completion-20261204`. #53/#55 còn mở lúc audit; tận dụng source local không đồng nghĩa merged.

Nguồn: [Decision Log](../product/decision-log.md), [MVP Scope](../product/week-03-mvp-scope.md), [FR](../product/prd-functional-requirements.md), [User Stories](../product/user-stories.md), [AC](../product/acceptance-criteria.md), [Value Flow](../product/story-map-and-value-flow.md), [Technical Review](../product/task07-technical-dependency-review.md), [Design Handoff](../product/task07-design-handoff.md), [DS3](../design/design-system.md), [UX](../design/m03-ux-flow-screen-specification.md), [POI](../../data/poi/README.md). Nghiệp vụ đã duyệt có ưu tiên hơn proposal này; không sửa requirements để hợp thức hóa code.

Phân biệt Approval / Implementation / Dependency readiness / Verification. NOT RUN là verification, không phải readiness. Audit trước phê duyệt ghi NOT GRANTED; PO-2026-12-04-01 hiện đã cho local implementation, chưa push.

### B. Architecture, ownership và P01–P10

```text
Expo RN TypeScript / DS3
  + pure domain apply/confirm/save guards → AsyncStorage 0.2
  | HTTP /v1, không provider key
NestJS controllers → application orchestration
  + Catalog repository → MySQL published immutable snapshots
  + M08 adapter → provider (enabled/config/quota gate)
  + M03 independent validators → findings + ledger + target identity
```

Không import apps/mobile từ API hoặc ngược lại. Đề xuất pure domain workspace package sau M03/M09 review. M03 sở hữu domain types/rules; M09 wire DTO/repository/orchestration; M08 prompt/parser/adapter/evaluation, không quyết verdict cuối. M02 data/provenance/seed input; M09 transaction import. Shared contracts một owner PR M03, reviewer M09/M06/M07/M08, tránh sửa chồng chéo.

| ID | Scope | Owner / reviewer | Dependency | Technical acceptance / risk | Readiness |
|---|---|---|---|---|---|
| P01 | SQL/snapshot | M09 / M02,M03 | D01 | atomic publish, immutable hash; mutable release bị chặn | BLOCKED |
| P02 | Dataset | M02 / M08,M10 | rights/field evidence | không seed research thành VERIFIED | BLOCKED |
| P03 | API | M09 / M03,M06,M07 | D02,P01 | DTO union/error/correlation contract tests | CONDITIONAL |
| P04 | Orchestration | M09+M08 / M03,M10 | P02,P03,P05 | whitelist + independent required validation | BLOCKED |
| P05 | AI config | M08 / M09,M01 | D03/account | disabled không network, server-only secrets | BLOCKED |
| P06 | Cancel/idempotency | M09+M03 / M06,M10 | D02,D04 | stale/duplicate không mutation | CONDITIONAL |
| P07 | State/ack | M03 / M06,M07,M09 | D04 | guard ở domain boundary, không chỉ UI | CONDITIONAL |
| P08 | Cost/hours | M03+M02 / M07,M10 | D05/evidence | required unknown khác zero, range/basis tests | BLOCKED |
| P09 | Storage | M06 / M03,M10 | P07 | read-error giữ bytes, queue, native retest | CONDITIONAL |
| P10 | Evaluation | M08+M10 / M01,M09 | dataset/account | locked manifest + raw evidence | BLOCKED |

CONDITIONAL không cấp quyền bypass dependency. M04 theme/fonts, M05 shared components; M01 Discovery, M06 Planner/Trips, M07 Timeline/Draft/Review sử dụng chung. M10 test xuyên suốt. Giữ allowlist Issue; sửa shared file phải phối hợp owner.

### C. P01/P02 — schema và dataset

| Table | Columns/constraints đề xuất |
|---|---|
| schema_migrations | version VARCHAR(64) PK; checksum CHAR(64) NOT NULL; applied_at DATETIME(3) UTC |
| poi_identity | poi_id VARCHAR(64) PK; stable ID không tái sử dụng |
| dataset_releases | release_id VARCHAR(64) PK; manifest_sha256 CHAR(64) UNIQUE NOT NULL; state DRAFT/PUBLISHED; created_at, published_at UTC; published bắt buộc published_at |
| dataset_release_poi | release_id + poi_id composite PK/FKs; snapshot JSON NOT NULL; snapshot_sha256 CHAR(64) NOT NULL; index(poi_id,release_id) |

```text
poi_identity 1 --- * dataset_release_poi * --- 1 dataset_releases
                        immutable full snapshot
```

Snapshot chứa toàn bộ facts/evidence dùng validation; không join facts mutable theo poi_id. Mọi query pin release; proposal/check echo version/hash. Thay facts tạo release mới, không update/delete published rows. M09 thực thi repository guards/DB permissions và test enforcement; tài liệu không tự bảo đảm immutability.

Import: validate toàn bộ → canonical JSON/hash SHA256 → transaction insert release/snapshots → verify manifest → seal published → commit; lỗi rollback cả release. Same ID/hash no-op, same ID/different hash reject. SQL migration checksum; một operator chạy tuần tự, không auto-migrate mỗi boot. Backup/restore test trước migration; chưa chạy DB task này.

Required publish: ID/name/region, field evidence/source/checkedAt, rights/license review, release/hash. Required dùng trong lịch: đủ duration/hours/cost basis cho required checks. Catalog record không đủ scheduling có thể hiển thị với trạng thái rõ, không gắn verified toàn bộ.

Hours: Asia/Ho_Chi_Minh, weekday1..7, interval minutes start0..1439/end1..1440, endDayOffset0/1; dated exception CLOSED hoặc replacement đầy đủ. UNKNOWN khác CLOSED. Overnight evaluator xét ngày trước và exceptions; activity vẫn start<end trong ngày theo phạm vi hiện hành. Khoảng [start,end), kết thúc đúng giờ đóng cửa được phép. Reject interval zero/overlap. Không có hours không nghĩa mở24h.

Coordinates/duration/cost có thể unknown, không bịa. Evidence có source, field scope, checkedAt, rights và validUntil được reviewer xác định theo field; hết hiệu lực → unknown cho required check. Không tự đặt TTL chứng cứ chung. Bốn research candidates và ba Discovery fixtures chưa có approved ID mapping hoặc operational verification; M02/M03 phải đối soát trước seed. Không bịa số POI tối thiểu: coverage căn cứ pilot đã khóa.

### D. P03 — API specification proposal

Prefix `/v1`; UTF8 JSON, trip date ISO local; metadata UTC ISO. Không cho client truyền key/model/system prompt hoặc verdict làm authority.

| Endpoint | Request | Response/errors |
|---|---|---|
| GET /catalog | optional published datasetVersion, cursor, limit |200 items/version/hash/nextCursor;400 invalid;409 incompatible;503 no release |
| GET /catalog/:poiId | exact ID + version |200 projection/evidence;404 không fallback POI khác |
| POST /itineraries/proposals | requestId, datasetVersion, canonical tripInput |200 proposal/refusal/blocked;422 invalid;409 duplicate mismatch;429 quota;503 unavailable;504 timeout |
| POST /itineraries/checks | requestId, targetKind/ID/revision/base ID, version, snapshot/hash |200 full validation kể cả hard/unknown;422 shape;409 incompatible;503 unavailable |

Tên wire fields/enum là đề xuất M03/M09, phải map canonical types trước code. Transport bounds đề xuất64KiB body, catalog limit1..50/default20; không phải quota AI. Unknown request fields reject để phát hiện drift.

Ví dụ envelope minh họa, không phải acceptance fixture hoặc dữ liệu địa điểm:

```json
{"requestId":"example-01","outcome":"refusal","reason":"Không đủ dữ liệu phù hợp để tạo lịch an toàn."}
```
```json
{"requestId":"example-02","outcome":"blocked","datasetVersion":"example-release","validation":{"status":"unknown","conflicts":[],"requiredChecks":[{"code":"REQUIRED_COST_UNKNOWN","status":"unknown","message":"Thiếu dữ liệu dự toán","activityIds":[]}],"costLedger":null}}
```
```json
{"requestId":"example-03","error":{"code":"INPUT_INVALID","message":"Kiểm tra lại thông tin.","retryable":false,"fieldErrors":[{"path":"tripInput.budget.basis","code":"REQUIRED"}]}}
```

Proposal response bắt buộc requestId/outcome, proposalId/revision, datasetVersion, snapshotHash, itinerary đủ ngày và validation(checkId,targetId,revision,hash,status,conflicts,ledger). ready/soft-only mới có usable proposal. Check request gửi toàn snapshot; server tự hash và validate, không tin giá/ack/status client. Check response echo identity, checkId mới và tất cả conflicts/evidence. Discriminated union tránh ready nhưng thiếu validation. HTTP status200 không tự nghĩa lịch usable. Lỗi không lộ provider key/raw prompt/stack.

### E. P04/P05/P06 — AI pipeline và request lifecycle

```text
Input → pin published release → controlled whitelist prompt
→ provider structured candidate/refusal → strict parser
→ exact POI mapper → independent date/day/time/opening/cost checks
→ ready/soft proposal hoặc blocked/refusal/error → mobile domain guard
```

Không tin AI tự phê duyệt. Reject foreign POI, duplicate activity ID, thiếu/thừa ngày, sai calendar date/time, overlap; derive cost/facts từ dataset. Required unknown/error/hard chặn, soft-only review/ack. Giữ đầy đủ findings thay vì status che mất hard conflict. Travel-time chỉ khi conditional scope/data đủ. POI description là untrusted content, không instruction. Legacy validateDraft chưa chứng minh opening/budget/travel checks.

AI_ENABLED=false default; provider/model bắt buộc config và account verification. Đề xuất timeout15s, retry tối đa1 với transient network/429/5xx nếu còn deadline/quota, jitter500–1000ms và Retry-After trong deadline. Không retry refusal/invalid output/4xx input/validation fail. Output token cap, daily quota và cost ceiling phải có account evidence; thiếu config thì BLOCKED, không đoán free tier. Đề xuất một live request/process, excess overload thay queue vô hạn. Public deployment cần abuse/security review; guest/IP không bảo đảm danh tính.

Key server-only, không EXPO_PUBLIC/Git/log. Không lưu raw prompts/responses mặc định; log requestId/status/duration đã redacted. Privacy không nói “mọi dữ liệu chỉ local” khi gửi provider. Task này không gọi AI/billing.

Idempotency: requestId + canonical payload hash + datasetVersion. Same ID/hash replay result; running trả retryable conflict; same ID/different hash409. Đề xuất in-process100 entries/5min; restart/expiry có thể gọi lại, **không exactly-once**. Client giữ active request/epoch/target/revision/hash; cancel/abort best effort, không chứng minh provider dừng hoặc hết phí. Late/duplicate/unmounted/wrong-target response không mutate current/draft/storage. Retry không kế thừa ack. Không dùng Redis/enterprise queue cho demo một process.

### F. P07 — state machine và acknowledgment

```text
INPUT → GENERATING → VALIDATING → blocked/refusal/error
                              → INITIAL PROPOSAL ready/soft
 ready → Timeline → Manual Save
 soft → Timeline → explicit Ack → Accept → Manual Save
CURRENT → Draft(n) → Checking → Review → Confirm → CURRENT mới
 data changed → Draft(n+1), notChecked, invalidate ack
 Cancel/Reject → Discard prompt → Continue Editing hoặc Discard
```

Initial proposal tách current, không auto-promote khi generation success. No-soft giữ manual save, không ép ack. Initial soft ack riêng Timeline, không tạo draft giả. Đề xuất Accept có domain guard; no-soft manual Save có guard promotion. Không overwrite saved record khi chỉ sinh lịch mới.

Ack tuple đề xuất targetKind/targetId/revision/snapshotHash/checkId/datasetVersion. Data/check/target/version đổi vô hiệu ack dù revision không đổi. Save không tạo ack. Sửa tiếp không tăng revision nếu dữ liệu không đổi. Representation vẫn pending M03/M09.

| Mutation | Domain guard ngoài UI |
|---|---|
| Accept initial soft | latest matching validation, soft-only, exact ack; không required hard/error/unknown |
| Confirm draft | base current ID đúng; có changes hợp lệ; latest matching revision/hash; ready hoặc soft+ack |
| Save | accepted validated immutable snapshot; không draft pending; không duplicate write/implicit ack |
| Discard | explicit confirmation; giữ current/saved, xóa draft/check/ack liên quan |
| Apply async | active request/target/revision/hash/version khớp |

Server độc lập validate; pure mobile domain guard bảo vệ local mutation. Đây không phải server authorization chống client bị sửa độc hại; guest local MVP không cloud write. Không cần tự thêm signed receipt/auth system. Clone snapshot trước async work. Legacy MockCheck thiếu checkId/ack, gate Week2 soft-only không ack chưa đáp ứng Balanced MVP; cần compatibility adapter khi migration, không silently bypass production guard.

### G. P08 — cost ledger

Integer safe VND; low/high ranges từ evidence, không model invented price.

```text
line.low/high = unit.low/high × explicit quantity
known subtotal = sum(complete known lines)
complete total = subtotal chỉ khi đủ required coverage
budget soft warning = complete total.high > groupTotalVnd
```

Person quantity=travelerCount; group quantity1 chỉ khi evidence áp dụng đúng group size; item/vehicle cần explicit verified quantity, không giả một xe. Free=0 chỉ có evidence, missing=null/unknown. Thiếu bound/basis/quantity không [0,0]. Coverage ghi included/excluded/unknown; subtotal không tự thành total. Required cost unknown chặn, ack không bypass.

Synthetic example:100000..120000/person×2 +50000..70000/group hợp lệ =250000..310000. Budget300000 → soft nếu coverage hoàn chỉnh; required transport unknown → blocked unknown. Không phải giá thực tế. Không round trước compare; display per-person/day có thể approximate nhưng canonical group total giữ nguyên. Reject overflow/negative/NaN/reversed bounds/non-VND. Daily breakdown là conditional Should. Presentation rounding M03/M07 review, không tự tạo policy mới.

### H. P09 — storage/offline

Giữ schema0.2/key @ai_travel_saved_trips, không nhét ack vào schema khi chưa migration approval. Current memory/draft session/saved snapshot riêng. Reopen không chứng minh revalidation hiện hành. Existing Promise queue theo instance: cần singleton để không hai queue overwrite. Snapshot clone trước save; await write rồi báo success; failure giữ current.

0.1/malformed/incompatible read-error giữ bytes, không auto-clear/migrate/overwrite. Save không ghi đè kho khi đọc thất bại. AsyncStorage setItem/unit tests không chứng minh power-loss atomicity. Native QA force-stop/relaunch, offline cold-start, concurrent read/save, invalid schema recovery. Offline chỉ đọc saved/assets, không generate/check mới; web reload không thay native evidence.

### I. P10 — evaluation và gates

Khóa12 cases×3 attempts trước evaluation: input/dataset/prompt hashes, model/config, code commit, expected/rubric, held-out assignment. M08/M10 khóa phân bổ held-out trước output; không tune held-out. Case coverage1/2/3days/budget/whitelist/data gaps theo dataset thực tế. Thiếu quota36 calls báo partial/BLOCKED, không giảm mẫu rồi PASS.

Parser/schema/whitelist/required checks/ack stale là invariants; invalid không apply. Relevance/usability/latency/cost thresholds PENDING evidence/PO review. Report numerator/denominator, refusal/error và raw redacted execution; parser success khác itinerary quality. Timeout/429/injection deterministic tests tách live pilot, không fake live attempts.

M10 native VI1/VI2, DS3 Vietnamese fonts/focus clipping/minHeight48/scaling/offline/recovery và DS3-P01. Giữ9 AC incomplete, QR02/03,G1–G8; spec approval không release readiness.

### J. Development và handoff

Node24.x/pnpm11.25 theo manifest. API hiện foundation/health + skeleton, chưa MySQL/catalog/orchestration. MySQL8 local, Docker optional nếu đã có; chưa install. Env proposal server: PORT,DATABASE_HOST/PORT/NAME/USER/PASSWORD,AI_ENABLED=false,AI_PROVIDER,AI_MODEL,AI_API_KEY,AI_TIMEOUT_MS=15000,AI_MAX_RETRIES=1,token cap/quota/cost config cần xác minh. Mobile chỉ EXPO_PUBLIC_API_URL, không key. Chưa tạo .env.example.

Lệnh hiện có: pnpm typecheck; pnpm --filter @ai-travel/api test; pnpm --filter @ai-travel/api build; pnpm --filter @ai-travel/mobile test:week2. Migration/seed/validator scripts **chưa có**, phải bàn giao sau implementation, không giả lệnh chạy được. Web loopback; Android emulator10.0.2.2; phone LAN IP máy/cùng mạng; configure listen/CORS allowlist đúng, không public service ngầm.

Sau duyệt: M03/M09 contracts và M02 data trước; M04/M05 foundations song song. M09 Catalog/repository và M08 disabled/config adapter song song theo boundary. Tích hợp VI1 thin slice ngay rồi VI2, M10 test xuyên suốt. VI3/4 theo capacity/evidence. CI offline tests/typecheck/build không live key; live pilot/native job riêng. Expo export không native PASS.

### K. Decision Register

| ID | Preferred / alternative / trade-off | Owner quyết định | Chặn |
|---|---|---|---|
| D01 | mysql2 +4table immutable snapshots / ORM thêm abstraction và migration surface | M01/M09; M02/M03 review | DB/seed |
| D02 | /v1 strict discriminated DTO + bounds / permissive nhanh nhưng drift | M03/M09; M01 ghi nhận | HTTP integration |
| D03 | verify Gemini account/model; disabled default;15s/retry1/concurrency1 tuning / provider khác sau review | M08/M09/M01 | live AI; approval không thay quota evidence |
| D04 | proposal tách current, ack tuple, local domain guard, cache100/5min / persistent session tăng complexity | M03/M09/M01 | ack/confirm integration |
| D05 | explicit ledger coverage + interval semantics / approximation không được gọi verified | M02/M03/M07/M01 | required budget/opening |
| D06 | VI1/VI2 first, conditional scope chọn riêng; locked pilot / mở toàn29 tăng risk | M01/M08/M10; owner capacity | release/conditional promises |

Không thể PO-approve thay bằng chứng rights/data/model/quota/native/pilot/capacity. Không tự hứa deadline.

### L. Historical — critique trước phê duyệt và triển khai

P1 xử lý trong spec: immutable release, ack ngoài Save, stale invalidation, unknown khác0. **Source chưa được sửa theo spec**, nên không đóng finding implementation. P1 còn pending DTO/lifecycle/data/account; P2 cache không xuyên restart/multi-instance và storage durability chưa chứng minh. PM critique: giữ value flow, không bổ sung chatbot/auth/cloud; không đồng nhất prototype/frame/PR merged với requirement acceptance.

Readiness: P01/P02/P04/P05/P08/P10 BLOCKED; P03/P06/P07/P09 CONDITIONAL. Technical choices pending; source implementation mới NOT STARTED; runtime/native/live verification của đặc tả NOT RUN. Quyền task docs-only.

Nguồn đã đối chiếu: AGENTS root/mobile/API; manifests; mobile types/candidateMapping/responseCorrelation/calendarDate/validation/confirmationGate; PrototypeProvider/Generation/TripInput/storage core; API bootstrap/AI adapter/parser/evaluation; POI provenance; requirements và design links §A. Chỉ cập nhật tài liệu này, không requirements/Decision Log/source/Figma/vendor. Không install/migrate/AI call/GitHub/commit/push/merge. Chờ PO duyệt D01–D06 và technical owners review trước implementation.

### M. Implementation snapshot — sau phê duyệt, 04/12/2026

- Local source: shared domain rules + /v1 endpoints + immutable catalog repository/importer/migration scripts + configured provider gate + mobile API client/proposal/ack/draft checks. Source/tests không đồng nghĩa accepted native/live release.
- Đặc tả D01–D06 đã có PO approval; technical owner review và các điều kiện evidence chưa tự đóng.
- Required cost coverage có excluded items vẫn fail closed, không gọi subtotal là full total. Dated CLOSED exception chặn toàn ngày.
- Discovery đọc API snapshot có field evidence/price basis; legacy numeric price không được suy thành VND. API failure không fallback fixture.
- AI retry hiện0 (không vượt max1); chưa có reliable transient classification nên không tự retry live request. Quota/idempotency chỉ process-local; chưa có billing guarantee.
- P01 source đã có, MySQL migration/trigger NOT RUN (Docker daemon chưa chạy). P02 validator/publisher có, operational release BLOCKED M02 evidence. P03/06/07 source+local tests có, owner/native integration còn chờ. P04/05 source gated, live account/data readiness BLOCKED. P08 rules+synthetic tests có, operational cost/hours evidence BLOCKED. P09 existing storage giữ0.2, web reopen có thể test, native cold-start NOT RUN. P10 live pilot/quality metrics NOT RUN.
- Kết quả test cập nhật ở docs/testing/week4/README.md. Không thay requirements, không đóng AC/gates, không push.

### N. Local phase implementation — task tiếp theo ngày04/12/2026

Nguồn [PO-2026-12-04-02](../product/decision-log.md#po-2026-12-04-02). Shared canonical types và request/response/Catalog guards tại packages/domain; legacy mobile/M08 imports alias/re-export, không app-to-app imports. Conflict severity chỉhard/soft; requiredChecks lưuunknown/error. Blocked/refusal không tạo proposal identity; strict union/ledger/hash/correlation kiểm response trước nhận lịch. Ví dụ envelope ở phần cũ chỉ minh họa; source guards là representation local để owner review, không coi costLedger:null là successful contract fixture.

DB migration/publish có guard dedicatedlocal/mysql8; server9.2.0 hiện có không được dùng để mutation. AI activation thêm free-tier confirmation, RPM/rolling quota/prompt-size guard, noauto-retry; prompt nhận date/duration/cost basis/exception facts, independent validation vẫn là authority. Provider errors redacted. Receipt/current transition atomic trong reducer; save chụp snapshot trước queue/hash await.

Dataset readiness inventory4candidates/3fixtures có audit hash,0reviewReady. Không tạo operational seed từ fixture; facts/rights/coverage còn BLOCKED. Pilot lock tool yêu cầu reviewed12×3/held-out/config/dataset/source hashes, chỉ LOCKED_NOT_EXECUTED, không thay live runner/evaluation acceptance. Owner technical review,9incompleteAC/QR02/03/G1–G8/DS3-P01 không tự đóng. Chi tiết evidence và hướng dẫn PO tại apps/api/README.md và docs/testing/week4/README.md.
