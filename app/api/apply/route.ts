import { NextResponse } from 'next/server';
import { applicationSchema } from '@/features/application/schema';

// STUB — /api/apply. This handler is deliberately incomplete: it validates the application
// server-side with zod and returns { ok, id }, but it does NOT persist the application or notify
// anyone. No datastore, no email, no SGXMeta account lookup is wired yet. The real integration
// lands in the external-service milestone (E16 OTP / E17 durable store); this exists now so the
// form POSTs to a real, validating endpoint. ponytail: honest stub — replace the body, not the shape.
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Malformed request.' }, { status: 400 });
  }

  const parsed = applicationSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Some answers need another look.' }, { status: 422 });
  }

  // A short, human-quotable reference id. Not persisted (stub) — the real handler will store it.
  const id = `SGX-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
  return NextResponse.json({ ok: true, id });
}
