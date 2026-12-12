import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadComponent} from './renderHost.mjs';
const {itineraryOrigin}=loadComponent('src/features/itinerary/itineraryOrigin.ts');
test('saved Groq and fallback retain origin without a validation receipt',()=>{
 assert.equal(itineraryOrigin('groq-123'),'Đề xuất bởi Groq');
 assert.match(itineraryOrigin('fallback-sample-123'),/Không phải kết quả AI/);
});
test('missing receipt never becomes a mock or an invented Gemini claim',()=>{
 assert.match(itineraryOrigin('legacy-id'),/Chưa có thông tin nguồn tạo/);
 assert.doesNotMatch(itineraryOrigin('legacy-id'),/mẫu|Gemini/);
 assert.equal(itineraryOrigin('server-id',true),'Đề xuất bởi Gemini');
 assert.equal(itineraryOrigin('337b8748-6db1-4ea5-bfdc-edd640aad688',false,'gemini'),'Đề xuất bởi Gemini');
 assert.match(itineraryOrigin('uuid-1',false,'algorithm'),/Không phải kết quả AI/);
});
