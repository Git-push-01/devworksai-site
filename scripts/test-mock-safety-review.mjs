import assert from 'node:assert/strict';
import { createServer } from 'vite';

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

try {
  const { mockSafetyReview } = await vite.ssrLoadModule('/src/lib/mockSafetyReview.ts');
  const possible = mockSafetyReview(true);
  const other = mockSafetyReview(false);
  assert.deepEqual(possible.map((item) => item.element), [
    'Identifiable patient',
    'Identifiable reporter',
    'Suspect product',
    'Adverse experience',
  ]);
  assert.deepEqual(possible.map((item) => item.status), [
    'Not established', 'Not established', 'Mentioned in example', 'Mentioned in example',
  ]);
  assert.ok(other.every((item) => item.status === 'Not established'));
  assert.ok([...possible, ...other].every((item) => item.evidence));
  console.log('Mock case-element review examples passed.');
} finally {
  await vite.close();
}
