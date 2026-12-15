import { NextRequest, NextResponse } from 'next/server';
import { validateContactPayload } from '@/lib/contact-validation';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = validateContactPayload(body);

    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please correct the highlighted fields.',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: `Inquiry received from ${validation.sanitized.name}. Thank you for reaching out regarding "${validation.sanitized.subject}".`,
        receivedAt: new Date().toISOString(),
        inquiry: {
          name: validation.sanitized.name,
          email: validation.sanitized.email,
          subject: validation.sanitized.subject,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Unable to parse contact request payload.',
      },
      { status: 400 }
    );
  }
}
