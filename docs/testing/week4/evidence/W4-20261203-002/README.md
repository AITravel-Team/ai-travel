# Evidence Android API 37 — W4-20261203-002

Đọc [execution](../../executions/W4-20261203-002.md), [catalog case/actual](../../test-cases/android-api37-test-cases.md) và [summary](native-summary.json) trước các log chẩn đoán. Kết quả cuối: 37 PASS/1 NOT RUN trong 38 nhóm assertion mock; giữ 42 attempts. Không nghiệm thu toàn AC/native offline/real AI.

| Nhóm | Điểm vào để review | Log kỹ thuật / giới hạn |
| --- | --- | --- |
| Environment | [baseline-manifest.json](baseline-manifest.json), [device-properties](device-properties.json) | AVD/ADB/display/density/font/package probes nằm trong inventory; không phải case PASS |
| Preflight | [project đúng](current-project-confirmation.png), [manifest đúng](expo-manifest-decoded.json) | Ảnh startup khác project và byte-array manifest lỗi chỉ là diagnostics, không chọn gửi PR |
| Setup | [Appium doctor](appium-doctor.json) | install-pnpm/dependencies/appium/driver/python logs và toolchain-locks là provenance setup |
| Automation | [Node stdout](node-regression.stdout.log), [stderr/warning](node-regression.stderr.log), [typecheck](typecheck.json) | 81/81 Node thuộc phiên này; mới nhất 85 thuộc phiên audit khác |
| Native Input | [Catalog](../../test-cases/android-api37-test-cases.md), [run manifest](native-input-001/run-manifest.json) | 21 groups; result/ảnh/XML từng case dẫn từ catalog |
| Native Flow | [Run manifest](native-flow-001/run-manifest.json), [results](native-flow-001/results.json) | 10 groups; chưa raw identity/schema native |
| Native Gate | [Result](native-gate-003/results.json) | Hook sai revision đã chặn; không late network response thực |
| Native Accessibility | [Font 1.0](native-accessibility-003/font-1.0/keyboard-and-error.png), [font 2.0](native-accessibility-005/font-2.0/keyboard-and-error.png) | Giữ NOT RUN các lần font trước; chưa TalkBack/focus/keyboard đầy đủ |
| Native Recovery | [Lần đầu](native-recovery-001/results.json), [retest formatter](native-recovery-002/results.json) | Giữ false FAIL; cancellation vẫn NOT RUN |
| Verification | [verification.json](verification.json), [harness hashes](harness-final-hashes.json) | Kết quả kiểm tại thời điểm cũ; path trong raw snapshot không tự cập nhật sau move |
| Harness Snapshots | [Source hiện hành](../../../../../tests/e2e/android-api37/README.md) | harness-source-initial/final giữ nguyên; source mới không chạy từ snapshot; README snapshot giữ path lúc capture |
| Cleanup | [cleanup.json](cleanup.json), [service-final-check.json](service-final-check.json) | Metro/Appium đã dừng sau phiên; emulator giữ lại, stdout vẫn append và được audit prefix riêng |

[Collector notes](collector-notes.md) giải thích startup/precondition/formatter/exit-code errors. Log rỗng phải đọc kèm metadata và actual. [Inventory phân nhóm/hash](../W4-20261203-003/evidence-index.json) liệt kê raw tại lúc audit; không di chuyển/xóa file.
