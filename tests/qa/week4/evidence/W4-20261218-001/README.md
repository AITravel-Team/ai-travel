# W4-20261218-001 — Evidence index

The conclusion, claims and limits are in the [execution record](../../executions/W4-20261218-001.md).

- **Branch:** `feat/auth-chat-gemini`, based on `29c5338`.
- **Skill:** `ai-travel-mobile-qa`.
- **Environment:** real API with `AUTH_STORAGE=memory` and Gemini free tier, on Android API 37 in Expo Go.

| Content | File |
| --- | --- |
| Automated checks (typecheck ×3, API test, mobile test) | [automated-checks.json](automated-checks.json), `domain-typecheck.*` |
| Identity guard | [identity-check.png](identity-check.png) |
| Observations, AI answer assessment, OBS-01 and OBS-02 | [observations.md](observations.md) |
| run8: AUTH and CHAT-01 PASS; chat BLOCKED by key 1 | [auth-chat-run8/results.json](auth-chat-run8/results.json) |
| run9: 9/10; CHAT-04 FAIL from Gemini 503 | [auth-chat-run9/results.json](auth-chat-run9/results.json) |
| run10: 10/10 PASS | [auth-chat-run10/results.json](auth-chat-run10/results.json) |
| Structural audit | `audit.json` |

Runs `auth-chat-run1`–`run7` failed on harness defects and are kept only on the local machine (see observations).

The evidence contains no API key, token or real personal data. The only password is the test-fixture password in the harness. It belongs to throwaway accounts held in process memory, which disappear when the API stops. The Appium server log is kept locally and not added to the PR.
