// QA-only disk adapter for W4-10/#44. Never pointed at Android or personal app data.
import fs from 'node:fs';
import { createTripStorage, SAVED_TRIPS_KEY } from '../../../src/services/storage/tripStorageCore.ts';

const request = JSON.parse(fs.readFileSync(0, 'utf8'));
let writes = 0; let removals = 0;
const storage = createTripStorage({
  getItem: async (key) => {
    if (key !== SAVED_TRIPS_KEY) throw Error('Unexpected storage key');
    return fs.existsSync(request.file) ? fs.readFileSync(request.file, 'utf8') : null;
  },
  setItem: async (key, value) => {
    if (key !== SAVED_TRIPS_KEY) throw Error('Unexpected storage key');
    writes++; fs.writeFileSync(request.file, value);
  },
  removeItem: async () => { removals++; throw Error('This QA scenario must never remove data'); },
});
const errors = [];
if (request.action === 'save') {
  for (const itinerary of request.itineraries) await storage.save(itinerary);
} else if (request.action === 'legacy') {
  for (const [operation, run] of [
    ['list', () => storage.list()], ['get', () => storage.get('legacy')],
    ['save', () => storage.save(request.itinerary)],
  ]) {
    try { await run(); errors.push({operation, rejected: false}); }
    catch (error) { errors.push({operation, rejected: true, message: error.message}); }
  }
} else if (request.action !== 'read') throw Error('Unknown QA worker action');
const records = request.action === 'legacy' ? null : await storage.list();
process.stdout.write(JSON.stringify({pid:process.pid,records,writes,removals,errors}));
