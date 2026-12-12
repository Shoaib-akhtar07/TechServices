import { buildLlms, markdownResponse } from '@/lib/server/llms';

export const dynamic = 'force-dynamic';

export async function GET() {
  return markdownResponse(await buildLlms({ full: true }));
}
