# Các lượt thực hiện QA Week4

Mỗi bản ghi dưới đây có baseline, môi trường, actual và liên kết bằng chứng. Đọc [QA Report](../reports/qa-report.md) để xem tổng hợp và các phần còn chờ.

| Execution | Nội dung |
| --- | --- |
| [W4-20261216-002](W4-20261216-002.md) | Gate PR #64 theo skill `ai-travel-mobile-qa`: 13 claim; automated exit 0; native 10 PASS/1 FAIL tái lập; red-green assertion discard PASS; validator UI FAIL 0/100 (heuristic). |
| [W4-20261216-001](W4-20261216-001.md) | Main `5e6e141`, Planner DS3: 16/300/105 test PASS; storage TC-077/079 PASS, TC-084 warm PASS; TC-013-A37-02 FAIL (`QA-W4-OBS-04`); sửa harness cho DS3. |
| [W4-20261203-005](W4-20261203-005.md) | Triage đúng một keyboard case: 2 retest FAIL ở harness/render, 1 NOT RUN do Appium/IME; không tạo PASS mới. |
| [W4-20261203-004](W4-20261203-004.md) | 2 regression cross-module, 87 test Node, typecheck và Android API 37 retest; 44 variant groups latest 41 PASS/1 FAIL assertion/2 NOT RUN. |
| [W4-20261203-003](W4-20261203-003.md) | Audit/tổ chức hồ sơ, 4 regression mới, 85 test Node và typecheck; không native rerun. |
| [W4-20261203-002](W4-20261203-002.md) | Lượt native nền: frontend AI Travel mock, 38 nhóm assertion với kết quả cuối lúc đó 37 PASS, 1 NOT RUN; kèm regression Node và typecheck. |
| [W4-20261203-001](W4-20261203-001.md) | Required-field logic, 81 test Node và 12 biến thể có actual/evidence; nối matrix tới case. |
| [W4-20261202-003](W4-20261202-003.md) | Thiết kế case, regression và kiểm tra điều kiện chạy. |
| [W4-20261202-002](W4-20261202-002.md) | Hồ sơ dựng lại từ raw: mapping, 66→72 test Node; chưa native. |
| [W4-20261202-001](W4-20261202-001.md) | Hồ sơ dựng lại từ raw: readiness, 66 test Node và kiểm môi trường/tài liệu. |
| [PLAN-API37-20261203-001](PLAN-API37-20261203-001.md) | Hồ sơ chuẩn bị dựng lại từ raw; không tính là lượt test ứng dụng. |

Các kết quả Node, Android và kiểm tra tài liệu có phạm vi riêng; không cộng chúng thành số AC được nghiệm thu. Dùng [mẫu execution](../templates/execution.md) cho lượt mới, giữ nguyên bản ghi và bằng chứng cũ.
