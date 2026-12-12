/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 * Trạng thái chạy: PASS (verified via native test runner, mock fetchFn — không gọi mạng thật).
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit bb23c82)
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { GeminiProvider } from '../../src/ai/provider/gemini.provider';
import type { AiGenerateRequest } from '../../src/ai/provider/adapter';

function makeRequest(): AiGenerateRequest {
  return {
    input: {
      region: 'Đà Nẵng - Hội An',
      tripDays: 1,
      travelerCount: 2,
      budgetGroupTotalVnd: 1500000,
    },
    poiWhitelist: [
      {
        poiId: 'poi-dn-01',
        name: 'Ngũ Hành Sơn',
        region: 'Đà Nẵng',
      },
    ],
  };
}
it('redacts provider body and thrown network details from failure result', async () => {
  const marker = 'SENSITIVE_TEST_MARKER_NOT_A_SECRET';
  const bodyProvider = new GeminiProvider({
    apiKey: 'synthetic',
    fetchFn: async () => new Response(marker, { status: 503 }),
  });
  assert.ok(!JSON.stringify(await bodyProvider.generate(makeRequest())).includes(marker));
  const networkProvider = new GeminiProvider({
    apiKey: 'synthetic',
    fetchFn: async () => {
      throw new Error(marker);
    },
  });
  assert.ok(!JSON.stringify(await networkProvider.generate(makeRequest())).includes(marker));
});

describe('GeminiProvider (DRAFT — mock fetchFn)', () => {
  it('returns PROVIDER_FAILURE when GEMINI_API_KEY is missing', async () => {
    const prevKey = process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_API_KEY;
    try {
      const provider = new GeminiProvider({ apiKey: '' });
      const res = await provider.generate(makeRequest());
      assert.equal(res.kind, 'ADAPTER_FAILURE');
      if (res.kind === 'ADAPTER_FAILURE') {
        assert.equal(res.errorCode, 'PROVIDER_FAILURE');
      }
    } finally {
      if (prevKey !== undefined) {
        process.env.GEMINI_API_KEY = prevKey;
      }
    }
  });

  it('returns PROVIDER_FAILURE on HTTP error or network timeout', async () => {
    const httpErrorProvider = new GeminiProvider({
      apiKey: 'test-key-not-real',
      fetchFn: async () => new Response('Service Unavailable', { status: 503 }),
    });
    const res1 = await httpErrorProvider.generate(makeRequest());
    assert.equal(res1.kind, 'ADAPTER_FAILURE');
    if (res1.kind === 'ADAPTER_FAILURE') {
      assert.equal(res1.errorCode, 'PROVIDER_FAILURE');
    }

    const timeoutProvider = new GeminiProvider({
      apiKey: 'test-key-not-real',
      timeoutMs: 10,
      fetchFn: async (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            const err = new Error('The operation was aborted.');
            err.name = 'AbortError';
            reject(err);
          });
        }),
    });
    const res2 = await timeoutProvider.generate(makeRequest());
    assert.equal(res2.kind, 'ADAPTER_FAILURE');
    if (res2.kind === 'ADAPTER_FAILURE') {
      assert.equal(res2.errorCode, 'PROVIDER_FAILURE');
      assert.ok(res2.message.includes('timed out'));
    }
  });

  it('parses valid CANDIDATE and REFUSAL JSON responses through parseCandidateItinerary', async () => {
    const candidateProvider = new GeminiProvider({
      apiKey: 'test-key-not-real',
      fetchFn: async () =>
        new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [
                    {
                      text: JSON.stringify({
                        days: [
                          {
                            dayNumber: 1,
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
                      }),
                    },
                  ],
                },
              },
            ],
            usageMetadata: {
              promptTokenCount: 100,
              candidatesTokenCount: 50,
              totalTokenCount: 150,
            },
          }),
          { status: 200 },
        ),
    });

    const telemetry = await candidateProvider.generateWithTelemetry(makeRequest());
    assert.equal(telemetry.result.kind, 'CANDIDATE');
    assert.equal(telemetry.usage?.totalTokenCount, 150);

    const refusalProvider = new GeminiProvider({
      apiKey: 'test-key-not-real',
      fetchFn: async () =>
        new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [
                    {
                      text: JSON.stringify({
                        kind: 'REFUSAL',
                        reason: 'Không đủ POI phù hợp.',
                      }),
                    },
                  ],
                },
              },
            ],
          }),
          { status: 200 },
        ),
    });

    const refusalRes = await refusalProvider.generate(makeRequest());
    assert.equal(refusalRes.kind, 'REFUSAL');
  });
});
