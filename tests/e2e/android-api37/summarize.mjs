import fs from 'node:fs';
import path from 'node:path';

// Derive counts from immutable result files; retain failed and NOT RUN attempts.
const [evidence, catalog] = process.argv.slice(2);
if (!evidence || !catalog) throw new Error('Expected evidence directory and new case catalog path');
const rows = [];
for (const run of fs.readdirSync(evidence)) {
  const results = path.join(evidence, run, 'results.json');
  if (fs.existsSync(results)) {
    for (const result of JSON.parse(fs.readFileSync(results, 'utf8'))) rows.push({ ...result, run });
  }
}
rows.sort((a, b) => a.startedAt.localeCompare(b.startedAt));
const latestMap = new Map();
for (const row of rows) latestMap.set(row.id, row);
const latest = [...latestMap.values()].sort((a, b) => a.id.localeCompare(b.id));
const counts = items => items.reduce((result, row) => {
  result[row.status] = (result[row.status] || 0) + 1;
  return result;
}, { PASS: 0, FAIL: 0, 'NOT RUN': 0 });
const dates = [...new Set(rows.map(row => {
  const file = path.join(evidence, row.run, 'run-manifest.json');
  return JSON.parse(fs.readFileSync(file, 'utf8')).inputDate;
}))];
const summary = {
  createdAt: new Date().toISOString(), execution: path.basename(evidence),
  scope: 'Native UI assertion groups against legacy mock; not complete AC acceptance',
  attempts: rows.length, attemptCounts: counts(rows), uniqueVariants: latest.length,
  latestCounts: counts(latest), sourceAcCount: new Set(latest.map(row => row.ac)).size,
  sourceAcs: [...new Set(latest.map(row => row.ac))].sort(),
  startupErrorsExcludedFromCaseCounts: [
    'native-flow-suite', 'native-gate-suite', 'native-gate-precondition-corrected',
    'native-accessibility-suite', 'native-accessibility-form-precondition',
  ],
  attemptsByRun: [...new Set(rows.map(row => row.run))].map(run => {
    const group = rows.filter(row => row.run === run);
    return { run, variants: group.length, counts: counts(group) };
  }),
  latest: latest.map(row => ({ id: row.id, ac: row.ac, status: row.status, run: row.run,
    evidence: `${row.run}/${row.id}/result.json`, limits: row.limits })),
};
fs.writeFileSync(path.join(evidence, 'native-summary.json'), `${JSON.stringify(summary, null, 2)}\n`, { flag: 'wx' });
const relEvidence = path.relative(path.dirname(catalog), evidence).replaceAll('\\', '/');
let md = `# W4-10 — Biến thể native API 37 đã đưa vào lượt chạy\n\n`;
md += `Execution: ${path.basename(evidence)}. ${latest.length} biến thể/nhóm assertion dẫn về ${summary.sourceAcCount} AC gốc; ${rows.length} lượt thực hiện gồm cả các lần chạy lại. `;
md += `Kết quả cuối theo biến thể: ${summary.latestCounts.PASS} PASS, ${summary.latestCounts.FAIL} FAIL, ${summary.latestCounts['NOT RUN']} NOT RUN. Đây không phải số AC nghiệm thu.\n\n`;
const qaRoot = path.resolve(path.dirname(catalog), '..');
const relPlan = path.relative(path.dirname(catalog), path.join(qaRoot, 'planning/android-api37-test-plan.md')).replaceAll('\\', '/');
md += `Nguồn: [case gốc](test-cases.md), [kế hoạch](${relPlan}), [baseline/build](${relEvidence}/baseline-manifest.json), [raw summary](${relEvidence}/native-summary.json), [lịch sử collector/harness](${relEvidence}/collector-notes.md).\n\n`;
md += `Dữ liệu dùng chung: frontend mock FX-01, hook FX-02/error và FX-03/unknown có sẵn; khu vực Đà Nẵng–Hội An, ngày ${dates.join(', ')} theo ngày điểm đến +1 của lượt này, 2 ngày, 3 người, 300000 VND/người = 900000 VND nhóm, optional trống. Biến thể biên/đổi tiền có dữ liệu riêng trong bước và actual. Không dùng đây làm fixture release M02.\n\n`;
md += `Môi trường: Android 17/API 37, emulator-5554, Expo Go 58.0.5 + Metro, app Expo 58.0.26; commit/source hashes xem baseline. Không có APK offline hoặc API/AI thật trong lượt này.\n\n`;
md += `PASS áp dụng đúng assertion đã ghi; giữ giới hạn từng mục. Một số expected của kịch bản rộng hơn phần có observer; ví dụ required input ban đầu chỉ kiểm disabled/lỗi chữ, không tự suy mọi field khác hoặc số request. Case tích hợp gốc chưa được nâng thành PASS.\n\n`;
for (const row of latest) {
  const file = `${relEvidence}/${row.run}/${row.id}/result.json`;
  md += `<a id="${row.id.toLowerCase()}"></a>\n## ${row.id} — ${row.title}\n\n`;
  md += `- **Truy vết:** ${row.trace}; [case gốc](test-cases.md#${row.case.toLowerCase()}).\n`;
  md += `- **Điều kiện/Given:** ${row.given}.\n`;
  md += `- **When / bước thực hiện của runner:**\n`;
  row.steps.forEach((step, index) => { md += `  ${index + 1}. ${step}\n`; });
  md += `- **Then / expected của biến thể:** ${row.expected}.\n`;
  md += `- **Actual / kết quả:** **${row.status}**; [actual chi tiết](${file})`;
  if (row.evidence?.includes('after.png')) md += `, [ảnh](${relEvidence}/${row.run}/${row.id}/after.png)`;
  md += `.\n- **Giới hạn:** ${row.limits}.\n`;
  if (row.error) md += `- **Lý do chưa đạt/chưa chạy:** ${row.error.replaceAll('\n', ' ')}.\n`;
  const history = rows.filter(item => item.id === row.id);
  if (history.length > 1) md += `- **Lịch sử:** ${history.map(item => `[${item.status} — ${item.run}](${relEvidence}/${item.run}/${item.id}/result.json)`).join(' → ')}. Không ghi đè lần trước.\n`;
  md += '\n';
}
fs.writeFileSync(catalog, md, { flag: 'wx' });
console.log(JSON.stringify({ attempts: summary.attempts, unique: summary.uniqueVariants, latest: summary.latestCounts }));
