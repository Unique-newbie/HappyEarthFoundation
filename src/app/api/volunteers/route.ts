import { NextResponse } from 'next/server';

// In-memory store (replace with database later)
const volunteers: Array<{
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  availability: string;
  message: string;
  createdAt: string;
  status: string;
}> = [];

export async function GET() {
  return NextResponse.json({ volunteers, total: volunteers.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, location, skills, availability, message } = body;

    if (!name || !email || !phone) {
      return NextResponse.json({ error: 'Name, email, and phone are required' }, { status: 400 });
    }

    const volunteer = {
      id: `vol_${Date.now()}`,
      name,
      email,
      phone,
      location: location || '',
      skills: skills || [],
      availability: availability || 'flexible',
      message: message || '',
      createdAt: new Date().toISOString(),
      status: 'pending',
    };

    volunteers.push(volunteer);
    return NextResponse.json({ success: true, volunteer }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
