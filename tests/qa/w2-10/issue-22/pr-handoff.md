---
status: draft
updated: 2026-11-21
task: W2-10 / Issue #22
---

# Bàn giao PR — W2-10 / #22

Nguồn: [Issue #22](evidence/I22-20261121-001/issue-22-source.md), D02/D04/D06/D07/D09–D13 và [PO21](../../../product/decision-log.md#po-2026-11-21-01). Đợt này bàn giao hồ sơ chuẩn bị và kết quả kiểm tra kỹ thuật; runtime Android vẫn NOT RUN.

## Phạm vi commit

Chỉ stage `docs/testing/w2-10/issue-22/`, gồm:

- README, test matrix, handoff, issues, QA Report và demo checklist.
- PR handoff và description.
- Sổ executions, các execution001–006 và evidence tương ứng.
- .gitattributes trong thư mục này: Markdown dùng LF, raw evidence giữ nguyên bytes và chỉ miễn kiểm khoảng trắng cuối dòng/dòng trắng cuối file trong evidence.

Các file lịch sử, raw output và snapshot task được giữ nguyên. Execution005 ghi việc rà soát/biên tập trước push; kết quả/hash của execution004 thuộc thời điểm kiểm tra trước khi biên tập, không bị ghi đè.

Giữ ngoài commit này: hai file QA cũ đang sửa, `docs/testing/issue10`, thư mục skill mới và `package-lock.json` ở gốc. File package-lock là thay đổi có sẵn trước lượt rà soát này, không thuộc hồ sơ W2-10.

## Title và description

Title:

```text
docs(qa): prepare rolling QA and handoff for issue #22
```

Dùng nguyên nội dung [pr-description.md](pr-description.md) làm description. Dùng **Refs #22**; chưa dùng từ khóa tự đóng Issue vì runtime và nghiệm thu còn thiếu. Request reviewer **@B1t-Phun**; M09 review repro/environment, M08 review copy/mock.

## Kiểm tra và stage

Chạy từ gốc repository. Branch phải là M10-w2-10-issue-22. Nếu staged list đã có file ngoài scope, xem lại riêng trước khi commit; không dùng git add . hoặc git add docs/testing.

```powershell
git branch --show-current
git status --short
git diff --cached --name-only
git add -- docs/testing/w2-10/issue-22/
git diff --cached --name-only
git diff --cached --check
git diff --cached --stat
git diff --cached -- docs/testing/w2-10/issue-22/
```

Review staged diff đúng nội dung và phạm vi rồi tự commit/push:

```powershell
git commit -m "docs(qa): prepare rolling QA and handoff for issue #22"
git push -u origin M10-w2-10-issue-22
```

## Mở PR về main

Sau khi push, mở [trang compare](https://github.com/AITravel-Team/ai-travel/compare/main...M10-w2-10-issue-22?expand=1), dán title/description và request reviewer. Nếu máy đã có GitHub CLI và đăng nhập thì có thể dùng:

```powershell
gh pr create --base main --head M10-w2-10-issue-22 --title "docs(qa): prepare rolling QA and handoff for issue #22" --body-file docs/testing/w2-10/issue-22/pr-description.md --reviewer B1t-Phun
```

Chưa kiểm tra gh/auth hoặc tạo PR trong lượt rà soát này. Không tự merge.

## Nội dung cần reviewer xem

- [Matrix](test-matrix.md): 40 case/99 biến thể, mapping đủ 22/45 cũ; expected approved/pending tách rõ.
- [QA Report](qa-report.md): Node storage 12/12 tại execution002; source validator có finding tại execution003; Android chưa chạy.
- [Handoff](handoff.md): build/fixture/trigger cần nhận và kết quả môi trường theo thời điểm.
- [Issues](issues.md): SPEC004 còn lệch tài liệu, các câu hỏi và blocker; chưa có fix/runtime retest.
- [Execution005](executions/I22-20261121-005.md): kiểm tra hồ sơ sau biên tập, liên kết và bảo toàn lịch sử.
- [Execution006](executions/I22-20261121-006.md): sửa định dạng Markdown, kiểm staged diff và đối chiếu bytes evidence trong Git index với file gốc.

Mọi tin nhắn M02/M09/#22 vẫn là bản nháp. Chưa commit, push, comment hoặc đổi trạng thái GitHub trong lượt này.
