import 'server-only';
import { secureEndpoint } from '@/lib/repositories/submissions';
export type NotificationStatus = 'queued' | 'unconfigured' | 'failed';
export interface NotificationService {
  notify(id: string, kind: string): Promise<NotificationStatus>;
}
export class WebhookNotifier implements NotificationService {
  async notify(id: string, kind: string): Promise<NotificationStatus> {
    if (!process.env.NOTIFICATION_URL || !process.env.NOTIFICATION_TOKEN)
      return 'unconfigured';
    try {
      const response = await fetch(
        secureEndpoint(process.env.NOTIFICATION_URL),
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.NOTIFICATION_TOKEN}`,
            'Idempotency-Key': id,
          },
          body: JSON.stringify({ id, kind }),
          signal: AbortSignal.timeout(5000),
          redirect: 'error',
          cache: 'no-store',
        },
      );
      return response.ok ? 'queued' : 'failed';
    } catch {
      return 'failed';
    }
  }
}
