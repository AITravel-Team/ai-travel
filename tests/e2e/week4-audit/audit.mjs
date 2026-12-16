/** W4-10/#44: dependency-free QA document/traceability checks; no app edits. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const qa = 'tests/qa/week4';
// QA records moved from docs/testing (16/12/2026). Historical manifests keep old paths; map them, never rewrite evidence.
const movedFiles = { 'docs/testing/issue10': 'tests/qa/w2-10/issue-22/assignment-2026-11-21.md' };
const current = (p) => movedFiles[p] ?? p.replace(/^docs\/testing\//, 'tests/qa/');
const startedAt = new Date().toISOString();
const output = process.argv[2];
if (!output) throw new Error('Usage: node tests/e2e/week4-audit/audit.mjs <new-output.json>');
const resolvedOutput = path.resolve(root,output);
if (!resolvedOutput.startsWith(path.resolve(root,`${qa}/evidence`)+path.sep)) throw new Error('Output must be QA evidence');
const auditExecution = path.basename(path.dirname(resolvedOutput));
// Reserve a new artifact before checking self-referencing links. Never overwrite an earlier run.
fs.writeFileSync(resolvedOutput,JSON.stringify({status:'RUNNING',startedAt})+'\n',{flag:'wx'});
const normalize = (p) => p.replaceAll('\\', '/');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const json = (p) => JSON.parse(read(p).replace(/^\uFEFF/, ''));
const hash = (p) => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, p))).digest('hex');
const ids = (text, prefix) => [...new Set(text.match(new RegExp(`${prefix}-\\d{3}`, 'g')) ?? [])].sort();
function walk(dir) {
  if (!fs.existsSync(path.join(root, dir))) return [];
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => {
    if (['node_modules', '__pycache__', '.expo', '.git'].includes(e.name)) return [];
    const f = `${dir}/${e.name}`;
    return e.isDirectory() ? walk(f) : [f];
  });
}
function blocks(text, pattern) {
  const matches = [...text.matchAll(pattern)];
  return matches.map((m, i) => ({ id: m[1], body: text.slice(m.index, matches[i + 1]?.index ?? text.length) }));
}
const acs = blocks(read('docs/product/acceptance-criteria.md'), /^### (AC-\d{3}) /gm);
const cases = blocks(read(`${qa}/test-cases/test-cases.md`), /^### (TC-W4-\d{3}) /gm);
const matrix = read(`${qa}/traceability/ac-traceability-matrix.md`);
const rtm = read('docs/product/requirements-traceability.md');
const frDefinitions = blocks(read('docs/product/prd-functional-requirements.md'), /^### (FR-\d{3}) /gm);
const storyDefinitions = blocks(read('docs/product/user-stories.md'), /^## (US-\d{3}) /gm);
const nativeDir = `${qa}/evidence/W4-20261203-002`;
const native = json(`${nativeDir}/native-summary.json`);
const checks = [];
function check(name, ok, details = null) { checks.push({ name, status: ok ? 'PASS' : 'FAIL', details }); }
const incomplete = acs.filter((a) => /Spec Readiness[^\n]*INCOMPLETE_EXPECTED/.test(a.body)).map((a) => a.id).sort();
// AC-018/022/065/083 were specified in the AC document by PO-2026-12-08-01. AC-036/089/092/100/109 have QA expected
// from PO-2026-12-13-01/02 but the AC document still marks them incomplete until M01 syncs it.
const expectedIncomplete = [36, 89, 92, 100, 109].map((n) => `AC-${String(n).padStart(3, '0')}`);
check('111 unique source AC', acs.length === 111 && new Set(acs.map((a) => a.id)).size === 111);
check('111 unique parent case headings', cases.length === 111 && new Set(cases.map((a) => a.id)).size === 111);
check('incomplete AC in AC document match the known list',JSON.stringify(incomplete) === JSON.stringify(expectedIncomplete), incomplete);
check('32 FR and 28 US definitions present', frDefinitions.length === 32 && storyDefinitions.length === 28);
const attempts = fs.readdirSync(path.join(root,nativeDir),{withFileTypes:true}).filter(e=>e.isDirectory())
  .flatMap(e=>{const p=`${nativeDir}/${e.name}/results.json`;return fs.existsSync(path.join(root,p))?json(p):[];});
const attemptCounts=Object.fromEntries(['PASS','FAIL','NOT RUN'].map(s=>[s,attempts.filter(a=>a.status===s).length]));
check('W4-002 native history recomputed from raw attempts',attempts.length===42&&JSON.stringify(attemptCounts)===JSON.stringify(native.attemptCounts),{attempts:attempts.length,counts:attemptCounts});
const latestById=new Map();for(const a of attempts.sort((a,b)=>a.startedAt.localeCompare(b.startedAt)))latestById.set(a.id,a);
check('W4-002 native latest statuses recomputed, no history erased',latestById.size===38&&native.latest.every(n=>latestById.get(n.id)?.status===n.status));
const currentNativeFile=`${qa}/evidence/${auditExecution}/remaining-004/results.json`;
if(fs.existsSync(path.join(root,currentNativeFile))){
  const currentAttempts=json(currentNativeFile);
  const currentCounts=Object.fromEntries(['PASS','FAIL','NOT RUN'].map(s=>[s,currentAttempts.filter(a=>a.status===s).length]));
  check(`${auditExecution}: current native attempts recomputed`,currentAttempts.length===7&&JSON.stringify(currentCounts)===JSON.stringify({'PASS':4,'FAIL':1,'NOT RUN':2}),{attempts:currentAttempts.length,counts:currentCounts});
  const mergedLatest=new Map(native.latest.map(a=>[a.id,a]));for(const a of currentAttempts)mergedLatest.set(a.id,a);
  const currentLatestCounts=Object.fromEntries(['PASS','FAIL','NOT RUN'].map(s=>[s,[...mergedLatest.values()].filter(a=>a.status===s).length]));
  check(`${auditExecution}: latest native variant groups recomputed`,mergedLatest.size===44&&JSON.stringify(currentLatestCounts)===JSON.stringify({'PASS':41,'FAIL':1,'NOT RUN':2}),{groups:mergedLatest.size,counts:currentLatestCounts});
}
const records = [];
for (const ac of acs) {
  const trace = ac.body.split('\n').find((l) => l.includes('Story / FR / BR:')) ?? '';
  const frs = ids(trace, 'FR'); const stories = ids(trace, 'US');
  const tc = cases.find((c) => c.id === ac.id.replace('AC-', 'TC-W4-'));
  const tcTrace = tc?.body.split('\n').find((l) => l.includes('Truy v')) ?? '';
  const expected = ac.body.match(/^\*\*Then\*\* (.+)$/m)?.[1]?.trim();
  const caseExpected = tc?.body.match(/^- \*\*Expected:\*\* (.+)$/m)?.[1]?.trim();
  check(`${ac.id}: parent and source trace agree`, !!tc && ids(tcTrace, 'AC').includes(ac.id)
    && JSON.stringify(ids(tcTrace, 'FR')) === JSON.stringify(frs)
    && JSON.stringify(ids(tcTrace, 'US')) === JSON.stringify(stories), { frs, stories });
  check(`${ac.id}: expected preserved`, !!expected && caseExpected === expected);
  check(`${ac.id}: runnable design fields`, !!tc && ['Given:', 'When:', 'Fixture/', 'Bước chạy:', 'Điều kiện:'].every((s) => tc.body.includes(s)));
  check(`${ac.id}: matrix row links to case`, matrix.split('\n').some((l) => l.startsWith('| [AC-') && l.includes(`[${ac.id}]`) && l.includes(`[${tc?.id}]`)));
  check(`${ac.id}: authoritative RTM associations`, stories.every((us) => rtm.split('\n').some((l) => l.startsWith(`| [${us}]`) && l.includes(`[${ac.id}]`) && frs.every((fr) => l.includes(`[${fr}]`)))));
  const features = [...new Set(frs.flatMap((fr) => (frDefinitions.find((d) => d.id === fr)?.body.split('\n').find((l) => l.includes('**Feature ID:')) ?? '').match(/FEAT-\d{2}/g) ?? []))].sort();
  check(`${ac.id}: story definition agrees`, stories.every((us) => {
    const line=storyDefinitions.find((d)=>d.id===us)?.body.split('\n').find((l)=>l.includes('**Functional Requirement IDs:')) ?? '';
    return frs.every((fr)=>line.includes(fr));
  }) && features.length > 0);
  const observed = native.latest.filter((n) => n.ac === ac.id);
  for (const n of observed) check(`${n.id}: result evidence exists and agrees`, fs.existsSync(path.join(root, nativeDir, n.evidence))
    && json(`${nativeDir}/${n.evidence}`).status === n.status);
  records.push({ ac: ac.id, caseId: tc?.id, fr: frs, us: stories, features,
    vi: tcTrace.match(/VI-[1-4]/)?.[0], spec: incomplete.includes(ac.id) ? 'INCOMPLETE_EXPECTED' : 'SPECIFIED_LOGICAL',
    design: incomplete.includes(ac.id) ? 'BLOCKED_EXPECTED' : 'DESIGNED', acceptanceExecution: 'NOT RUN',
    dependency: tc?.body.split('\n').find((l) => l.includes('Điều kiện:'))?.replace(/^- \*\*Điều kiện:\*\* /, ''),
    nativeSubsets: observed.map(({id,status,evidence}) => ({id,status,evidence:`${nativeDir}/${evidence}`})) });
}
const allFr = [...new Set(records.flatMap((r) => r.fr))];
const allUs = [...new Set(records.flatMap((r) => r.us))];
check('32 FR and 28 US in AC-to-case mapping', allFr.length === 32 && allUs.length === 28);
const viCounts = Object.fromEntries([1,2,3,4].map((n) => [`VI-${n}`, records.filter((r) => r.vi === `VI-${n}`).length]));
check('four VI denominators', JSON.stringify(Object.values(viCounts)) === '[48,19,22,22]', viCounts);
const features = [...new Set(rtm.match(/FEAT-\d{2}/g) ?? [])].sort();
check('29 features accounted for', features.length === 29 && ['FEAT-15','FEAT-20'].every((id) => rtm.split('\n').some((l) => l.includes(`[${id}]`) && /DEFERRED/.test(l))));
check('parent cases still NOT RUN', cases.every((c) => c.body.split('\n').find((l) => l.includes('Actual / evidence /'))?.includes('NOT RUN')));
check('no identical parent GWT scenarios', new Set(cases.map((c) => ['Given:', 'When:', 'Expected:'].map((k) => c.body.split('\n').find((l) => l.startsWith(`- **${k}**`))).join('\n'))).size === 111);
const docs = walk(qa).filter((f) => f.endsWith('.md') && !f.startsWith(`${qa}/evidence/`)
  || (f.endsWith('.md') && /\/evidence\/(?:README\.md|[^/]+\/README\.md)$/.test(f)));
docs.push('tests/e2e/android-api37/README.md', 'tests/e2e/week4-audit/README.md');
let localLinks = 0; const brokenLinks = [];
function anchors(text) {
  const out = [...text.matchAll(/<a\s+id="([^"]+)"/g)].map((m) => m[1]);
  const counts = new Map();
  for (const m of text.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const slug = m[1].trim().toLowerCase().replace(/<[^>]*>/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const n = counts.get(slug) ?? 0; counts.set(slug, n+1); out.push(n ? `${slug}-${n}` : slug);
  }
  return out;
}
for (const doc of docs) {
  for (const m of read(doc).matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = m[1].replace(/^<|>$/g, ''); if (/^(?:https?:|mailto:)/.test(target)) continue;
    if (target.includes('<') || target.includes('>')) continue;
    localLinks++; const [link, anchor] = target.split('#');
    const absolute = path.resolve(root, path.dirname(doc), decodeURIComponent(link));
    const rel = normalize(path.relative(root, absolute));
    if (!fs.existsSync(absolute)) brokenLinks.push({doc,target,reason:'missing file'});
    else if (anchor && absolute.endsWith('.md') && !anchors(read(rel)).includes(decodeURIComponent(anchor))) brokenLinks.push({doc,target,reason:'missing anchor'});
  }
}
check('active Markdown file/anchor links', brokenLinks.length === 0, {localLinks, brokenLinks});
const historicLinkFindings=[];let historicLinks=0;
const historicDocs=walk('tests/qa/w2-10').filter(f=>f.endsWith('.md'))
  .concat(walk(`${qa}/evidence`).filter(f=>f.endsWith('.md')&&f.includes('/harness-source-')));
for(const doc of historicDocs){
  for(const m of read(doc).matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)){
    const target=m[1];if(/^(https?:|mailto:)/.test(target)||target.includes('<'))continue;
    historicLinks++;const [link,anchor]=target.split('#');const absolute=path.resolve(root,path.dirname(doc),decodeURIComponent(link));
    if(!fs.existsSync(absolute))historicLinkFindings.push({doc,target,reason:'missing file'});
    else if(anchor&&absolute.endsWith('.md')&&!anchors(fs.readFileSync(absolute,'utf8')).includes(decodeURIComponent(anchor)))historicLinkFindings.push({doc,target,reason:'missing anchor'});
  }
}
const packageFile=`${qa}/evidence/${auditExecution}/review-files.json`;
const review=json(packageFile);const allowed=(f)=>[`${qa}/`,'apps/mobile/tests/','apps/api/test/','tests/e2e/'].some(p=>f.startsWith(p));
check('review package within allowlist and files exist',review.files.every(f=>allowed(f)&&fs.existsSync(path.join(root,f))),{files:review.files.length,png:review.files.filter(f=>f.endsWith('.png')).length});
check('unrelated startup captures omitted from review package',!review.files.some(f=>/\/(native-smoke|native-launch-[234]|a11y-precondition(?:-2)?|expo-menu)\.png$/.test(f)));
for(const dir of fs.readdirSync(path.join(root,qa,'evidence'),{withFileTypes:true}).filter(e=>e.isDirectory())){
  const record=`${qa}/executions/${dir.name}.md`;
  check(`${dir.name}: execution record and index exist`,fs.existsSync(path.join(root,record))&&read(record).includes(`execution_id: ${dir.name}`)&&fs.existsSync(path.join(root,qa,'evidence',dir.name,'README.md')));
}
const before = json(`${qa}/evidence/W4-20261203-003/manifest-before.json`);
const beforeByCurrent = new Map(Object.entries(before.files).map(([f,h]) => [current(f),h]));
const protectedFiles = [...beforeByCurrent].filter(([f]) => f.startsWith('tests/qa/w2-10/')
  || (f.startsWith(`${qa}/evidence/`) && !f.endsWith('/README.md'))
  || f.startsWith('apps/mobile/src/') || f.startsWith('apps/mobile/app/') || f.startsWith('apps/api/')
  || ['apps/mobile/expo-env.d.ts','apps/mobile/package.json','package.json','pnpm-lock.yaml','package-lock.json','AGENTS.md',current('docs/testing/issue10')].includes(f));
const changes = protectedFiles.filter(([f,h]) => !fs.existsSync(path.join(root,f)) || hash(f) !== h.sha256).map(([f]) => f);
const live = json(`${qa}/evidence/W4-20261203-003/live-log-observation.json`);
const appended = changes.filter((f) => {
  if (f !== current(live.file) || !fs.existsSync(path.join(root, f))) return false;
  const bytes = fs.readFileSync(path.join(root, f)); const old = beforeByCurrent.get(f);
  return bytes.length >= old.bytes && crypto.createHash('sha256').update(bytes.subarray(0,old.bytes)).digest('hex') === old.sha256;
});
check('protected originals retained; only documented live emulator append permitted', changes.every((f) => appended.includes(f)),
  {files:protectedFiles.length,byteIdentical:protectedFiles.length-changes.length,documentedLiveAppend:appended,unexpectedChanges:changes.filter((f)=>!appended.includes(f))});
const sourceInventory = walk('apps/mobile/tests').concat(walk('apps/mobile/src').filter((f) => f.endsWith('.test.mjs')),walk('apps/api/test'),walk('tests/e2e'))
  .filter((f) => !f.endsWith('.pyc')).map((f) => ({path:f,sha256:hash(f),bytes:fs.statSync(path.join(root,f)).size,
    acMentions:ids(read(f),'AC'),testTitles:[...read(f).matchAll(/\b(?:test|it)\(\s*['"`]([^'"`]+)['"`]/g)].map((m) => m[1])}));
const report = {startedAt,finishedAt:new Date().toISOString(),cwd:root,command:[process.execPath,...process.argv.slice(1)],
  exitCode:checks.some(c=>c.status==='FAIL')?1:0,execution:auditExecution,baseline:before.head,
  limits:'Structural traceability checks, not product acceptance or proof of assertion completeness. W4-002 history and W4-003 protected-file manifest remain historical inputs; current W4-004 native counts are recomputed from raw when present.',
  totals:{features:features.length,fr:allFr.length,us:allUs.length,ac:acs.length,parentCases:cases.length,incomplete:incomplete.length,viCounts,nativeW4_002:native.latestCounts},
  records, sourceInventory, historicalLinks:{checked:historicLinks,findings:historicLinkFindings,disposition:'Read-only historical findings; do not rewrite Week2 or captured snapshot Markdown. These are not new active-document link failures.'},
  checks, summary:{pass:checks.filter((c) => c.status==='PASS').length,fail:checks.filter((c) => c.status==='FAIL').length}};
fs.writeFileSync(resolvedOutput,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({output,...report.summary,localLinks,totals:report.totals,failures:checks.filter((c)=>c.status==='FAIL')},null,2));
process.exitCode = report.summary.fail ? 1 : 0;
