import assert from 'node:assert/strict';
import { boundedBody } from '../lib/server/bounded.mjs';
for (const bytes of [8, 9]) {
  const req = new Request('http://localhost/', { method: 'POST', body: new ReadableStream({
    start(c) { c.enqueue(new Uint8Array(4)); c.enqueue(new Uint8Array(bytes-4)); c.close(); }
  }), duplex: 'half' });
  const input = boundedBody(req, 8);
  if (bytes === 8) assert.equal((await input.body.arrayBuffer()).byteLength, 8);
  else await assert.rejects(input.body.arrayBuffer());
  assert.equal(input.exceeded(), bytes > 8);
}
const form = new FormData();
form.append('files', new Blob(['%PDF-test']), 'demo.pdf');
const req = new Request('http://localhost/', { method: 'POST', body: form });
assert.equal((await boundedBody(req, 1024).body.formData()).get('files').size, 9);
