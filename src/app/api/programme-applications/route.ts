import { handleSubmission } from '@/lib/services/submissions';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  return handleSubmission(request, 'programme-applications');
}
