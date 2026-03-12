import { NextResponse } from 'next/server';

// In-memory store (replace with database later)
const donations: Array<{
  id: string;
  name: string;
  email: string;
  phone: string;
  pan: string;
  amount: number;
  method: string;
  createdAt: string;
  status: string;
}> = [];

export async function GET() {
  const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
  return NextResponse.json({ donations, total: donations.length, totalAmount });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, amount, phone, pan, method } = body;

    if (!name || !email || !amount) {
      return NextResponse.json({ error: 'Name, email, and amount are required' }, { status: 400 });
    }

    const donation = {
      id: `don_${Date.now()}`,
      name,
      email,
      phone: phone || '',
      pan: pan || '',
      amount: Number(amount),
      method: method || 'Credit Card',
      createdAt: new Date().toISOString(),
      status: 'completed',
    };

    donations.push(donation);
    return NextResponse.json({ success: true, donation }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
