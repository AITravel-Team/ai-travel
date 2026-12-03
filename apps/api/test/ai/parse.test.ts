/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 * Trạng thái chạy: NOT RUN (apps/api chưa có package.json).
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit 47372adf4ade85849b8b60d5f462f8cb47de7dc2)
 * - docs/product/acceptance-criteria.md: AC-024, AC-025, AC-027 (L410-L468)
 * - docs/product/decision-log.md: P02 (L531), PO-2026-11-21-01 (L341-L363)
 *
 * Các mục PENDING (chưa tự chốt, không triển khai ngoài phạm vi CONFIRMED):
 * - `date` (Day.date): nguồn và quy tắc ánh xạ ngày — PENDING (draft v0.2 L100-L105, L185)
 * - `Activity.id`: quyền cấp phát / nguồn sinh Activity.id cho candidate — PENDING (draft v0.2 L114, L183)
 * - `wrapper` (adapter result envelope): cấu trúc bọc kết quả chính thức — PENDING (draft v0.2 L28, L129, L188)
 * - `dạng reason`: cấu trúc chi tiết trường `reason` của REFUSAL — PENDING (draft v0.2 L139, L188)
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
            startTime: '08:30',
            endTime: '10:30',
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
            startTime: '16:00',
            endTime: '19:30',
            description: 'Dạo bộ khu phố cổ và Chùa Cầu.',
            reason: 'Phù hợp khung giờ chiều tối.',
          },
        ],
      },
    ],
  });
}

describe('parseModelOutput (DRAFT — NOT RUN)', () => {
  it('returns PARSE_ERROR for empty or whitespace-only output', () => {
    for (const raw of ['', '   ', '\n\t']) {
      const res = parseModelOutput(raw, { tripDays: 2 });
      assert.equal(res.kind, 'FAILURE');
      if (res.kind === 'FAILURE') {
        assert.equal(res.errorCode, 'PARSE_ERROR');
      }
    }
  });

  it('returns PARSE_ERROR for malformed JSON and does not repair markdown fences', () => {
    const broken = '{"days": [';
    const res1 = parseModelOutput(broken, { tripDays: 2 });
    assert.equal(res1.kind, 'FAILURE');
    if (res1.kind === 'FAILURE') {
      assert.equal(res1.errorCode, 'PARSE_ERROR');
    }

    const fenced = '```json\n' + makeValidCandidateJson() + '\n```';
    const res2 = parseModelOutput(fenced, { tripDays: 2 });
    assert.equal(res2.kind, 'FAILURE');
    if (res2.kind === 'FAILURE') {
      assert.equal(res2.errorCode, 'PARSE_ERROR');
    }
  });

  it('returns SCHEMA_MISMATCH when required fields are missing', () => {
    const missingDays = JSON.stringify({});
    const res1 = parseModelOutput(missingDays, { tripDays: 2 });
    assert.equal(res1.kind, 'FAILURE');
    if (res1.kind === 'FAILURE') {
      assert.equal(res1.errorCode, 'SCHEMA_MISMATCH');
    }

    const emptyDays = JSON.stringify({ days: [] });
    const res2 = parseModelOutput(emptyDays, { tripDays: 2 });
    assert.equal(res2.kind, 'FAILURE');
    if (res2.kind === 'FAILURE') {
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
              startTime: '08:30',
              endTime: '10:30',
              description: 'Mô tả',
              // missing reason
            },
          ],
        },
      ],
    });
    const res3 = parseModelOutput(missingActivityField, { tripDays: 2 });
    assert.equal(res3.kind, 'FAILURE');
    if (res3.kind === 'FAILURE') {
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
                startTime: '08:00',
                endTime: '09:00',
                description: 'Mô tả',
                reason: 'Lý do',
              },
            ],
          },
        ],
      });
      const res = parseModelOutput(payload, { tripDays: 1 });
      assert.equal(res.kind, 'FAILURE');
      if (res.kind === 'FAILURE') {
        assert.equal(res.errorCode, 'SCHEMA_MISMATCH');
      }
    }
  });

  it('returns SCHEMA_MISMATCH when startTime or endTime is not strict HH:mm', () => {
    for (const badTime of ['9:00', '24:00', '12:60', '12:5', 'noon', '']) {
      const payload = JSON.stringify({
        days: [
          {
            [CANDIDATE_DAY_NUMBER_FIELD]: 1,
            activities: [
              {
                poiId: 'poi-dn-01',
                name: 'Địa điểm A',
                startTime: badTime,
                endTime: '10:00',
                description: 'Mô tả',
                reason: 'Lý do',
              },
            ],
          },
        ],
      });
      const res = parseModelOutput(payload, { tripDays: 1 });
      assert.equal(res.kind, 'FAILURE');
      if (res.kind === 'FAILURE') {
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
                startTime: '08:00',
                endTime: '09:00',
                description: 'Mô tả',
                reason: 'Lý do',
              },
            ],
          },
        ],
      });
      const res = parseModelOutput(payload, { tripDays: 3 });
      assert.equal(res.kind, 'FAILURE');
      if (res.kind === 'FAILURE') {
        assert.equal(res.errorCode, 'SCHEMA_MISMATCH');
      }
    }
  });

  it('returns REFUSAL branch for valid refusal and rejects refusal with candidate attached', () => {
    const validRefusal = JSON.stringify({
      kind: 'REFUSAL',
      reason: 'Không đủ POI phù hợp trong whitelist cho 3 ngày.',
    });
    const res1 = parseModelOutput(validRefusal, { tripDays: 3 });
    assert.equal(res1.kind, 'REFUSAL');
    if (res1.kind === 'REFUSAL') {
      assert.equal(res1.reason, 'Không đủ POI phù hợp trong whitelist cho 3 ngày.');
    }

    const refusalWithCandidate = JSON.stringify({
      kind: 'REFUSAL',
      reason: 'Thiếu dữ liệu.',
      candidate: { days: [] },
    });
    const res2 = parseModelOutput(refusalWithCandidate, { tripDays: 3 });
    assert.equal(res2.kind, 'FAILURE');
    if (res2.kind === 'FAILURE') {
      assert.equal(res2.errorCode, 'SCHEMA_MISMATCH');
    }
  });

  it('returns CANDIDATE branch for valid structured output and preserves poiId', () => {
    const res = parseModelOutput(makeValidCandidateJson(), { tripDays: 2 });
    assert.equal(res.kind, 'CANDIDATE');
    if (res.kind === 'CANDIDATE') {
      assert.equal(res.candidate.days.length, 2);
      assert.equal(res.candidate.days[0][CANDIDATE_DAY_NUMBER_FIELD], 1);
      assert.equal(res.candidate.days[0].activities[0].poiId, 'poi-dn-01');
      assert.equal(res.candidate.days[1][CANDIDATE_DAY_NUMBER_FIELD], 2);
      assert.equal(res.candidate.days[1].activities[0].poiId, 'poi-ha-01');
    }
  });
});
