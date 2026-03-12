import { NextResponse } from 'next/server';

// In-memory store (replace with database later)
const contactMessages: Array<{
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}> = [];

export async function GET() {
  return NextResponse.json({ messages: contactMessages, total: contactMessages.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const newMessage = {
      id: `msg_${Date.now()}`,
      name,
      email,
      subject: subject || 'No Subject',
      message,
      createdAt: new Date().toISOString(),
      read: false,
    };

    contactMessages.push(newMessage);
    return NextResponse.json({ success: true, message: newMessage }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
