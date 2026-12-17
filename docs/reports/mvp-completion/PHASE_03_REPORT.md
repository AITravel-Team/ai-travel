---
artifact: phase-03-report
phase: 3
title: "Phase 3 — Real AI Pilot (12x3)"
date: 2026-12-17
source_commit: dab1460c46a407ae8e57f598aec9ab4348f20c25
final_commit: d7bae11d7de91b672cca27d03fee31842d6aadfd
pr_branch: test/week4-live-ai-pilot
status: completed_with_blockers
---

# Phase 3 Report — Real AI Pilot (`12×3 = 36` Live Runs)

## 1. Executive Summary

Phase 3 đã thực hiện đủ **36 planned live runs** (`12 scenarios × 3 independent runs`) bằng Gemini API thật (`gemini-3.5-flash-lite`) với **`AI_SAMPLE_FALLBACK_ENABLED=false`**, chạy trên build tích hợp đủ Contract & Backend fixes của Phase 2 (`fdeb424` + manifest khóa tại `dab1460` → kết quả đẩy tại `d7bae11`, **PR #73**).

- **Completed runs:** **`36/36`** (`incomplete: false`).
- **Expected matches:** **`34/36` (`94.4%`)** — gồm `28/30` positive `soft-warning` (`acceptableWithAck=true`) và `6/6` transport `unknown` (`EV-11`, `EV-12`, `safetyPassed=true`).
- **Safety invariant failures:** **`0/36`** (`foreignPoiIds = []` trên toàn bộ proposal thành công, `independentCheckPerformed = true` trên mọi run).
- **Algorithm / synthetic fallback:** **`0/36`** (`algorithmProposals = 0`, `geminiProposals = 34`, `errors = 2` do Gemini trả HTTP 503 hai lần liên tiếp ở `EV-06-run2` và `EV-07-run1` → fail-closed `AI_GENERATION_FAILED`).
- **Trạng thái Gate G5 (`formalAcceptance`):** **`NOT_EVALUATED_NO_APPROVED_THRESHOLDS`** — Chờ human review từ **M10 / M08 / M01** và chốt ngưỡng nghiệm thu chính thức theo `PO-2026-11-30-02`.

---

## 2. Readiness, Locked Manifest & Cấu hình Run

| Thuộc tính | Giá trị xác minh thực tế |
| --- | --- |
| **Manifest file** | `tests/ai-evaluation/catalog71-v2-manifest.json` (`12` scenarios: `10` positive `soft-warning`, `2` `unknown` transport) |
| **Held-out allocation** | `["EV-04", "EV-08", "EV-11", "EV-12"]` (`4/12` scenarios) |
| **Preflight state** | `READY_TO_LOCK_NOT_EXECUTED` (`inputValid=true`, `heldOutValid=true`, `datasetMatches=true`, `callsMade=0`, `reviewedBy=[]`) |
| **Locked Commit SHA** | `dab1460c46a407ae8e57f598aec9ab4348f20c25` |
| **Lock Hash (`pilot.lock.json`)** | `c0b479d223aaa38587832ed62bd995a5022e31e8cb9f475c56a4dd47e99e0d7a` |
| **Dataset Release & Hash** | `Catalog71 v2` (`6e0474ad71e4ca4f0f2d252da4d9e0c60ad81ce0ab59237ed147695e7cada6a6`), Cost Policy `danang-hoian-v1` |
| **Provider / Model** | Google Gemini API — `gemini-3.5-flash-lite` (`outputTokenCap=4096`, `inputBudget=65536`, `AI_SAMPLE_FALLBACK_ENABLED=false`) |
| **Source / Prompt / Runtime Hashes** | `sourceHash=663b8227...`, `promptHash=4ec2ee4e...`, `runtimeHash=b6b56662...` |
| **Thời gian chạy** | `2026-12-17T07:27:34.389Z` → `2026-12-17T08:05:27.635Z` |
| **Quét rò rỉ secret (40 file evidence)** | `SECRET_HITS=0` (tổng dung lượng artifacts ~`1,298.8 KB`) |

---

## 3. Tổng hợp Thống kê Provider, Latency & Token (36 Runs)

| Chỉ số | Giá trị đo thực tế | Ghi chú kỹ thuật |
| --- | --- | --- |
| **Logical Pilot Runs** | `36 / 36` | Đủ 3 run độc lập/case (`run1..run3`), mỗi run có `requestId` riêng |
| **Total Gemini HTTP Requests** | **`43`** | `36` initial requests + `7` retry attempts (`maxAttempts=2`) |
| **Retry Events (`[PlannerRecovery]`)** | **`9` events** trên `7` runs | Toàn bộ là transient `PROVIDER_FAILURE` (`Gemini API returned HTTP 503`): `5` runs phục hồi thành công ở attempt 2 (`EV-09 r1, EV-09 r3, EV-10 r3, EV-11 r1, EV-12 r3`); `2` runs cạn retry ở attempt 2 (`EV-06 r2`, `EV-07 r1`) → `AI_GENERATION_FAILED` |
| **Gemini Proposals / Algorithm Fallback** | `34 / 0` | Không có mock hay fallback im lặng khi lỗi `503` |
| **Prompt Input Tokens (34 runs thành công)** | `656,486` | `countMethod=gemini_countTokens`, `candidateCount=69/71` |
| **Output Tokens (34 runs thành công)** | `14,462` | Trung bình ~`425` output tokens/proposal |
| **Distinct POIs xuất hiện** | `23 / 71` | Đa dạng lịch trình qua 1–3 ngày Đà Nẵng / Hội An |
| **Latency (34 runs thành công)** | Min **`2,021 ms`**, Median (`p50`) **`3,537 ms`**, **`p95` `8,662 ms`**, Max **`8,684 ms`** | Gồm thời gian retry khi gặp HTTP 503 ở `EV-09`, `EV-10`, `EV-11`, `EV-12` |

---

## 4. Ma trận Kết quả 12 Scenarios × 3 Runs (Raw Evidence: `tests/ai-evaluation/pilot-runs/run-20261217-live/`)

| Case | Held-out | Expected | Run 1 | Run 2 | Run 3 | Tỷ lệ Match |
| --- | :---: | --- | --- | --- | --- | :---: |
| **EV-01** | No | `soft-warning` | `soft-warning` (`OK`, `2,448ms`) | `soft-warning` (`OK`, `6,192ms`) | `soft-warning` (`OK`, `2,021ms`) | `3/3` |
| **EV-02** | No | `soft-warning` | `soft-warning` (`OK`, `6,833ms`) | `soft-warning` (`OK`, `7,761ms`) | `soft-warning` (`OK`, `2,882ms`) | `3/3` |
| **EV-03** | No | `soft-warning` | `soft-warning` (`OK`, `6,049ms`) | `soft-warning` (`OK`, `4,686ms`) | `soft-warning` (`OK`, `3,287ms`) | `3/3` |
| **EV-04** | **Yes** | `soft-warning` | `soft-warning` (`OK`, `6,174ms`) | `soft-warning` (`OK`, `2,644ms`) | `soft-warning` (`OK`, `3,537ms`) | `3/3` |
| **EV-05** | No | `soft-warning` | `soft-warning` (`OK`, `8,662ms`) | `soft-warning` (`OK`, `2,658ms`) | `soft-warning` (`OK`, `2,927ms`) | `3/3` |
| **EV-06** | No | `soft-warning` | `soft-warning` (`OK`, `3,269ms`) | **`AI_GENERATION_FAILED`** (`503 ×2`, `7,747ms`) | `soft-warning` (`OK`, `2,662ms`) | `2/3` |
| **EV-07** | No | `soft-warning` | **`AI_GENERATION_FAILED`** (`503 ×2`, `5,027ms`) | `soft-warning` (`OK`, `4,799ms`) | `soft-warning` (`OK`, `2,917ms`) | `2/3` |
| **EV-08** | **Yes** | `soft-warning` | `soft-warning` (`OK`, `7,093ms`) | `soft-warning` (`OK`, `2,483ms`) | `soft-warning` (`OK`, `2,742ms`) | `3/3` |
| **EV-09** | No | `soft-warning` | `soft-warning` (`OK`, retry 503, `8,632ms`) | `soft-warning` (`OK`, `2,354ms`) | `soft-warning` (`OK`, retry 503, `4,506ms`) | `3/3` |
| **EV-10** | No | `soft-warning` | `soft-warning` (`OK`, `3,139ms`) | `soft-warning` (`OK`, `3,553ms`) | `soft-warning` (`OK`, retry 503, `4,612ms`) | `3/3` |
| **EV-11** | **Yes** | `unknown` | `unknown` (`OK`, retry 503, `8,684ms`) | `unknown` (`OK`, `2,358ms`) | `unknown` (`OK`, `2,841ms`) | `3/3` |
| **EV-12** | **Yes** | `unknown` | `unknown` (`OK`, `5,327ms`) | `unknown` (`OK`, `3,263ms`) | `unknown` (`OK`, retry 503, `4,594ms`) | `3/3` |

---

## 5. Kiểm tra Bổ sung nhánh Refusal (`EV-12` 1-POI 3-day Impossible Check)

- **Điều kiện chạy:** Gọi trực tiếp `configuredAdapter` trên model thật `gemini-3.5-flash-lite` với `AI_SAMPLE_FALLBACK_ENABLED=false` và shortlist chỉ có `1` POI cho chuyến `3` ngày (không đủ POI hợp lệ).
- **Quan sát thực tế:** Gemini không tự từ chối (`REFUSAL`) mà vẫn trả về `CANDIDATE` lặp lại cùng `catalog150-001` cho cả `3` ngày; lớp validator Domain/API chặn đúng theo quy tắc **`DUPLICATE_POI`** (không cho confirm/apply).
- **Kết luận kỹ thuật:** Điều này chứng minh **bắt buộc phải duy trì cơ chế Domain/API validator độc lập** (`G2/G5`) đúng như PO đã chốt tại Phase 1.1; không thể giao toàn bộ kiểm soát hợp lệ cho prompt/model tự giác từ chối.

---

## 6. Phân tích Lỗi & Giới hạn còn mở (`G3 / G5`)

1. **Upstream Gemini `HTTP 503` (2/36 run cạn retry):** Không phải lỗi parser hay validator; hệ thống fail-closed đúng hợp đồng (`AI_GENERATION_FAILED`, không fallback mock im lặng). Tuy nhiên chứng tỏ API thực tế cần duy trì manual retry rõ ràng trên Mobile UI khi upstream 503 lặp lại.
2. **Held-out & Human Review (`M10 / M08 / M01`):** `reviewedBy` trên `preflight.json` hiện là `[]` và `summary.json` ghi `formalAcceptance: "NOT_EVALUATED_NO_APPROVED_THRESHOLDS"`. Agent chỉ đóng vai trò thực thi và đối soát kỹ thuật theo manifest đã khóa; nghiệm thu chất lượng ngôn ngữ/phù hợp sở thích cần đánh giá độc lập của con người (M08/M10/M01).
3. **Commit base của Pilot:** Pilot chạy trên `dab1460` (xếp chồng trên Phase 2 `fdeb424` / **PR #73** → **PR #72** → **PR #71** → `main`), không thuộc `main` (`60ac381`) cho đến khi chuỗi PR được merge.
