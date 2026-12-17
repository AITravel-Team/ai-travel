/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 * Trạng thái chạy: PASS (verified via native test runner).
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit bb23c82)
 * - docs/product/acceptance-criteria.md: AC-024, AC-025, AC-027 (L410-L468)
 * - docs/product/decision-log.md: P02 (L531), PO-2026-11-21-01 (L341-L363)
 *
 * Các mục PENDING (chưa tự chốt, không triển khai ngoài phạm vi CONFIRMED):
 * - `date` (Day.date): nguồn và quy tắc ánh xạ ngày — PENDING REVIEW (draft v0.2 L40, L137-L142, L159, L239, L263)
 * - `Activity.id`: quyền cấp phát / nguồn sinh Activity.id cho candidate — PENDING (draft v0.2 L35, L116-L120, L153, L240)
 * - `wrapper` (adapter result envelope): cấu trúc bọc kết quả chính thức — PENDING (draft v0.2 L40, L65-L67, L186, L196, L244, L261)
 * - `dạng reason` / tính bắt buộc của `reason` (REFUSAL & candidate) — PENDING (draft v0.2 mục 8-10: L66, L80-L82, L158, L194-L196, L244)
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseModelOutput } from '../../src/ai/structured-output/parse';
import { CANDIDATE_DAY_NUMBER_FIELD } from '../../src/ai/structured-output/types';

function makeValidCandidateJson(): string {
  return JSON.stringify({
    days: [
      {
        [CANDIDATE_DAY_NUMBER_FIELD]: 1,
        activities: [
          {
            poiId: 'poi-dn-01',
            name: 'Ngũ Hành Sơn',
            start: '08:30',
            end: '10:30',
            description: 'Tham quan cụm núi đá vôi và chùa Linh Ứng.',
            reason: 'Phù hợp buổi sáng tại Đà Nẵng.',
          },
        ],
      },
      {
        [CANDIDATE_DAY_NUMBER_FIELD]: 2,
        activities: [
          {
            poiId: 'poi-ha-01',
            name: 'Phố cổ Hội An',
            start: '16:00',
            end: '19:30',
            description: 'Dạo bộ khu phố cổ và Chùa Cầu.',
            reason: 'Phù hợp khung giờ chiều tối.',
          },
        ],
      },
    ],
  });
}

describe('parseModelOutput (DRAFT — PASS (verified via native test runner))', () => {
  it('returns PARSE_ERROR for empty or whitespace-only output', () => {
    for (const raw of ['', '   ', '\n\t']) {
      const res = parseModelOutput(raw, { tripDays: 2 });
      assert.equal(res.kind, 'ADAPTER_FAILURE');
      if (res.kind === 'ADAPTER_FAILURE') {
        assert.equal(res.errorCode, 'PARSE_ERROR');
      }
    }
  });

  it('returns PARSE_ERROR for malformed JSON and does not repair markdown fences', () => {
    const broken = '{"days": [';
    const res1 = parseModelOutput(broken, { tripDays: 2 });
    assert.equal(res1.kind, 'ADAPTER_FAILURE');
    if (res1.kind === 'ADAPTER_FAILURE') {
      assert.equal(res1.errorCode, 'PARSE_ERROR');
    }

    const fenced = '```json\n' + makeValidCandidateJson() + '\n```';
    const res2 = parseModelOutput(fenced, { tripDays: 2 });
    assert.equal(res2.kind, 'ADAPTER_FAILURE');
    if (res2.kind === 'ADAPTER_FAILURE') {
      assert.equal(res2.errorCode, 'PARSE_ERROR');
    }
  });

  it('returns SCHEMA_MISMATCH when required fields are missing', () => {
    const missingDays = JSON.stringify({});
    const res1 = parseModelOutput(missingDays, { tripDays: 2 });
    assert.equal(res1.kind, 'ADAPTER_FAILURE');
    if (res1.kind === 'ADAPTER_FAILURE') {
      assert.equal(res1.errorCode, 'SCHEMA_MISMATCH');
    }

    const emptyDays = JSON.stringify({ days: [] });
    const res2 = parseModelOutput(emptyDays, { tripDays: 2 });
    assert.equal(res2.kind, 'ADAPTER_FAILURE');
    if (res2.kind === 'ADAPTER_FAILURE') {
      assert.equal(res2.errorCode, 'SCHEMA_MISMATCH');
    }

    const missingActivityField = JSON.stringify({
      days: [
        {
          [CANDIDATE_DAY_NUMBER_FIELD]: 1,
          activities: [
            {
              poiId: 'poi-dn-01',
              name: 'Ngũ Hành Sơn',
              start: '08:30',
              // missing end
            },
          ],
        },
      ],
    });
    const res3 = parseModelOutput(missingActivityField, { tripDays: 2 });
    assert.equal(res3.kind, 'ADAPTER_FAILURE');
    if (res3.kind === 'ADAPTER_FAILURE') {
      assert.equal(res3.errorCode, 'SCHEMA_MISMATCH');
    }
  });

  it('returns SCHEMA_MISMATCH when poiId is empty or whitespace', () => {
    for (const badPoiId of ['', '   ']) {
      const payload = JSON.stringify({
        days: [
          {
            [CANDIDATE_DAY_NUMBER_FIELD]: 1,
            activities: [
              {
                poiId: badPoiId,
                name: 'Địa điểm A',
                start: '08:00',
                end: '09:00',
                description: 'Mô tả',
                reason: 'Lý do',
              },
            ],
          },
        ],
      });
      const res = parseModelOutput(payload, { tripDays: 1 });
      assert.equal(res.kind, 'ADAPTER_FAILURE');
      if (res.kind === 'ADAPTER_FAILURE') {
        assert.equal(res.errorCode, 'SCHEMA_MISMATCH');
      }
    }
  });

  it('returns SCHEMA_MISMATCH when start or end is not strict HH:mm', () => {
    for (const badTime of ['9:00', '24:00', '12:60', '12:5', 'noon', '']) {
      const payload = JSON.stringify({
        days: [
          {
            [CANDIDATE_DAY_NUMBER_FIELD]: 1,
            activities: [
              {
                poiId: 'poi-dn-01',
                name: 'Địa điểm A',
                start: badTime,
                end: '10:00',
                description: 'Mô tả',
                reason: 'Lý do',
              },
            ],
          },
        ],
      });
      const res = parseModelOutput(payload, { tripDays: 1 });
      assert.equal(res.kind, 'ADAPTER_FAILURE');
      if (res.kind === 'ADAPTER_FAILURE') {
        assert.equal(res.errorCode, 'SCHEMA_MISMATCH');
      }
    }
  });

  it('returns SCHEMA_MISMATCH when dayNumber is 0, negative, float, or exceeds tripDays', () => {
    for (const badDay of [0, -1, 1.5, 4]) {
      const payload = JSON.stringify({
        days: [
          {
            [CANDIDATE_DAY_NUMBER_FIELD]: badDay,
            activities: [
              {
                poiId: 'poi-dn-01',
                name: 'Địa điểm A',
                start: '08:00',
                end: '09:00',
                description: 'Mô tả',
                reason: 'Lý do',
              },
            ],
          },
        ],
      });
      const res = parseModelOutput(payload, { tripDays: 3 });
      assert.equal(res.kind, 'ADAPTER_FAILURE');
      if (res.kind === 'ADAPTER_FAILURE') {
        assert.equal(res.errorCode, 'SCHEMA_MISMATCH');
      }
    }
  });

  it('allows optional candidate description/reason when omitted and rejects non-string types', () => {
    const omittedPayload = JSON.stringify({
      days: [
        {
          [CANDIDATE_DAY_NUMBER_FIELD]: 1,
          activities: [
            {
              poiId: 'poi-dn-01',
              name: 'Ngũ Hành Sơn',
              start: '08:30',
              end: '10:30',
            },
          ],
        },
      ],
    });
    const okRes = parseModelOutput(omittedPayload, { tripDays: 1 });
    assert.equal(okRes.kind, 'CANDIDATE');
    if (okRes.kind === 'CANDIDATE') {
      assert.equal(okRes.candidate.days[0]!.activities[0]!.description, undefined);
      assert.equal(okRes.candidate.days[0]!.activities[0]!.reason, undefined);
    }

    for (const badValue of [123, null, {}]) {
      const badDescPayload = JSON.stringify({
        days: [
          {
            [CANDIDATE_DAY_NUMBER_FIELD]: 1,
            activities: [
              {
                poiId: 'poi-dn-01',
                name: 'Ngũ Hành Sơn',
                start: '08:30',
                end: '10:30',
                description: badValue,
              },
            ],
          },
        ],
      });
      const resDesc = parseModelOutput(badDescPayload, { tripDays: 1 });
      assert.equal(resDesc.kind, 'ADAPTER_FAILURE');
      if (resDesc.kind === 'ADAPTER_FAILURE') {
        assert.equal(resDesc.errorCode, 'SCHEMA_MISMATCH');
      }

      const badReasonPayload = JSON.stringify({
        days: [
          {
            [CANDIDATE_DAY_NUMBER_FIELD]: 1,
            activities: [
              {
                poiId: 'poi-dn-01',
                name: 'Ngũ Hành Sơn',
                start: '08:30',
                end: '10:30',
                reason: badValue,
              },
            ],
          },
        ],
      });
      const resReason = parseModelOutput(badReasonPayload, { tripDays: 1 });
      assert.equal(resReason.kind, 'ADAPTER_FAILURE');
      if (resReason.kind === 'ADAPTER_FAILURE') {
        assert.equal(resReason.errorCode, 'SCHEMA_MISMATCH');
      }
    }
  });

  it('requires non-empty string REFUSAL reason per CONTRACT-02 and rejects empty, whitespace, invalid type, missing or attached candidate', () => {
    const validRefusal = JSON.stringify({
      kind: 'REFUSAL',
      reason: 'Không đủ POI phù hợp trong whitelist cho 3 ngày.',
    });
    const res1 = parseModelOutput(validRefusal, { tripDays: 3 });
    assert.equal(res1.kind, 'REFUSAL');
    if (res1.kind === 'REFUSAL') {
      assert.equal(res1.reason, 'Không đủ POI phù hợp trong whitelist cho 3 ngày.');
    }

    const refusalWithoutReason = JSON.stringify({
      kind: 'REFUSAL',
    });
    const resNoReason = parseModelOutput(refusalWithoutReason, { tripDays: 3 });
    assert.equal(resNoReason.kind, 'ADAPTER_FAILURE');
    if (resNoReason.kind === 'ADAPTER_FAILURE') {
      assert.equal(resNoReason.errorCode, 'SCHEMA_MISMATCH');
    }

    for (const badReason of ['', '   ', '\n\t  ', 123, null, {}, [], true]) {
      const invalidReasonRefusal = JSON.stringify({
        kind: 'REFUSAL',
        reason: badReason,
      });
      const resBadReason = parseModelOutput(invalidReasonRefusal, { tripDays: 3 });
      assert.equal(resBadReason.kind, 'ADAPTER_FAILURE');
      if (resBadReason.kind === 'ADAPTER_FAILURE') {
        assert.equal(resBadReason.errorCode, 'SCHEMA_MISMATCH');
      }
    }

    const refusalWithCandidate = JSON.stringify({
      kind: 'REFUSAL',
      reason: 'Thiếu dữ liệu.',
      candidate: { days: [] },
    });
    const res2 = parseModelOutput(refusalWithCandidate, { tripDays: 3 });
    assert.equal(res2.kind, 'ADAPTER_FAILURE');
    if (res2.kind === 'ADAPTER_FAILURE') {
      assert.equal(res2.errorCode, 'SCHEMA_MISMATCH');
    }
  });

  it('returns CANDIDATE branch for valid structured output and preserves poiId', () => {
    const res = parseModelOutput(makeValidCandidateJson(), { tripDays: 2 });
    assert.equal(res.kind, 'CANDIDATE');
    if (res.kind === 'CANDIDATE') {
      assert.equal(res.candidate.days.length, 2);
      assert.equal(res.candidate.days[0]![CANDIDATE_DAY_NUMBER_FIELD], 1);
      assert.equal(res.candidate.days[0]!.activities[0]!.poiId, 'poi-dn-01');
      assert.equal(res.candidate.days[1]![CANDIDATE_DAY_NUMBER_FIELD], 2);
      assert.equal(res.candidate.days[1]!.activities[0]!.poiId, 'poi-ha-01');
    }
  });
});
