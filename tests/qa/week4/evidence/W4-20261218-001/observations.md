# W4-20261218-001 — observations

Runs `auth-chat-run1`–`run7` failed on harness defects (locators, navigation, timing). They are kept as history and not counted toward the result.

- `wait_label` matches `content-desc`, but the "Xin chào, {username}" heading only has `text`. The harness now waits on page source.
- The register form also contains the words "chế độ khách". The Personal check now uses the title "Đi theo cách", and the guest check uses "Bạn đang dùng chế độ khách".
- The first `Khám phá …` label on Explore is the category chip "Khám phá địa phương". CHAT-02 now opens "Khám phá Phố cổ Hội An" by name.

| Run | Key | AUTH-01…06 | CHAT-01 | CHAT-02 | CHAT-03 | CHAT-04 |
| --- | --- | --- | --- | --- | --- | --- |
| run8 | key 1 | PASS | PASS | BLOCKED (403) | BLOCKED (403) | BLOCKED (403) |
| run9 | key 2 | PASS | PASS | PASS | PASS | FAIL (env, Gemini 503) |
| run10 | key 2 | PASS | PASS | PASS | PASS | PASS |

The suite recorded the run8 CHAT cases as FAIL; they are reclassified BLOCKED because the provider rejected every request.

**QA-W4-OBS-01 (environment):** the first key's Google project has no free tier. Gemini returned `403 PERMISSION_DENIED`: "The Gemini API free tier is not available for this project". The user supplied a second key, which works. That key is stored only in the gitignored `apps/api/.env`.

**QA-W4-OBS-02 (environment):** in run9, the CHAT-04 retry reached the API after the network was restored. The API returned `502 AI_CHAT_FAILED`, and the log shows `PROVIDER_FAILURE`. Five direct Gemini calls straight afterwards returned four `503 UNAVAILABLE` ("model is currently experiencing high demand") and one `200`. After about 90 seconds, Gemini returned `200` on 4 of 5 calls, and run10 passed every case. The app showed the error and "Thử lại" as designed; no app defect was found.

## AI content, assessed manually against release `catalog150-planner71-20261211-v2` (run10)

| Case | Answer | Catalog data | Assessment |
| --- | --- | --- | --- |
| CHAT-02 | Phố cổ Hội An: open 08:00–17:00 (estimate); 80.000–120.000 VND per person (estimate) | Hours 480–1020 daily, `estimated`; cost 80000–120000 per person, `estimated` | Matches the data and is labelled as an estimate |
| CHAT-03 | Declines and redirects to Đà Nẵng/Hội An places | Weather is outside the catalog | Out-of-scope refusal |
| CHAT-04 | Chùa Linh Ứng Sơn Trà: open 08:00–17:00 (estimate) | Hours 480–1020, `estimated` | Matches |

Each check covers a single answer; this does not establish the quality of the model in general.
