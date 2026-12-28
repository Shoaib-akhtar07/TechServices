// Meter the actual bytes, including requests with no Content-Length.
export function boundedBody(request, limit) {
  let total = 0;
  const stream = request.body?.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      total += chunk.byteLength;
      if (total > limit) throw new RangeError("Body limit exceeded");
      controller.enqueue(chunk);
    },
  }), { signal: request.signal });
  return { body: new Response(stream, { headers: request.headers }), exceeded: () => total > limit };
}
