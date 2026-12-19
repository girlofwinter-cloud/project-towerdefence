// B-366b Randfälle (Tester): kaputte Spielstände, Akt II ohne Mondlicht.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeProgress } from '../src/progress.js';
import { activeDailyCosmetics, isDailyRewardUnlocked } from '../src/cosmetics.js';

test('B-366b: kaputte daily/cosmetics.daily-Werte stürzen nicht ab, nichts frei', () => {
  for (const daily of [null, 5, 'x', [], { alva: 'ja', pennantColor: 7 }]) {
    const p = sanitizeProgress({ maps: {}, daily: { streak: 'x', badges: 'x' }, cosmetics: { night: {}, daily } , dailyLineSeen: 42 });
    const a = activeDailyCosmetics(p);
    assert.deepEqual([a.alva, a.fireflies, a.moonlight, a.pennant], [false, false, false, null]);
    assert.equal(isDailyRewardUnlocked(p, 'alva'), false);
  }
  assert.doesNotThrow(() => activeDailyCosmetics(sanitizeProgress(undefined)));
});

