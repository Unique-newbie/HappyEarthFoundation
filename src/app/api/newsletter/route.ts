import { NextResponse } from 'next/server';

// In-memory store (replace with database later)
const newsletterSubscribers: Array<{
  id: string;
  email: string;
  createdAt: string;
}> = [];

export async function GET() {
  return NextResponse.json({ subscribers: newsletterSubscribers, total: newsletterSubscribers.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const exists = newsletterSubscribers.find((s) => s.email === email);
    if (exists) {
      return NextResponse.json({ error: 'Already subscribed' }, { status: 409 });
    }

    const subscriber = {
      id: `sub_${Date.now()}`,
      email,
      createdAt: new Date().toISOString(),
    };

    newsletterSubscribers.push(subscriber);
    return NextResponse.json({ success: true, subscriber }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
