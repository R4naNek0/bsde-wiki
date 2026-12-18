import { generated } from '../lib/data';

export function GET() {
  return Response.json(generated.searchIndex);
}
