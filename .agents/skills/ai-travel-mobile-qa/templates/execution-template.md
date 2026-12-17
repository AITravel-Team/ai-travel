---
artifact: qa-execution
execution_id: {W4-YYYYMMDD-NNN}
owner: M10
issue: {44}
baseline: {commit} ({branch/PR})
---

# {Execution ID} — {phạm vi ngắn}

Người thực hiện, ngày (UTC+07), nhánh, commit. Lý do chạy. Không sửa source ứng dụng.

## Claims cần chứng minh

| # | Claim | Lệnh / case | Expected nguồn | Trạng thái |
| --- | --- | --- | --- | --- |
| 1 | {…} | {…} | {AC/D/PO/TC} | PASS / FAIL / BLOCKED / NOT RUN |

## Môi trường

| Mục | Giá trị |
| --- | --- |
| Node / pnpm | |
| Appium / driver / client | |
| Thiết bị | |
| Expo Go / mode | |
| Dữ liệu | |

## Kết quả

| Lệnh / run | Kết quả | Bằng chứng |
| --- | --- | --- |

## Findings

### QA-W4-OBS-{NN}: {tiêu đề}

| Trường | Giá trị |
| --- | --- |
| Nguyên nhân | app finding / harness / environment / dependency |
| Severity (đề xuất) | critical / high / medium / low |
| Category | {…} |
| Màn hình | {…} |
| Case / expected | {TC → AC} |
| Owner đề xuất | {Mxx} |

**Mô tả:** sai khác giữa expected và actual.

**Tái lập:** các bước, kèm `after.png` / XML.

**Triage (giả thuyết):** tham chiếu source nếu có, ghi rõ chưa xác nhận.

## Vẫn NOT RUN / BLOCKED

- {mục} — {lý do} — {owner/điều kiện}

## Khôi phục và gate cuối

Wi-Fi, adb reverse, font scale, hash `expo-env.d.ts`; `git status` không chạm source app; mỗi claim có lệnh + output.

{Issue} chưa DONE. 9 AC incomplete, DS3-P01, QR02/03, G1–G8 giữ mở; release NOT READY.
