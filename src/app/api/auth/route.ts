import { NextResponse } from 'next/server';

// In-memory store (replace with database/NextAuth later)
const users: Array<{
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  createdAt: string;
}> = [
  {
    id: 'admin_1',
    name: 'Admin User',
    email: 'admin@happyearthfoundation.org',
    password: 'admin123', // In production, use hashed passwords
    role: 'admin',
    createdAt: '2025-01-01T00:00:00Z',
  },
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, email, password, name } = body;

    if (action === 'login') {
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
      const { password: _, ...safeUser } = user;
      return NextResponse.json({ success: true, user: safeUser, token: `token_${user.id}_${Date.now()}` });
    }

    if (action === 'register') {
      if (!name || !email || !password) {
        return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
      }
      const exists = users.find((u) => u.email === email);
      if (exists) {
        return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
      }
      const newUser = {
        id: `user_${Date.now()}`,
        name,
        email,
        password,
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      const { password: _, ...safeUser } = newUser;
      return NextResponse.json({ success: true, user: safeUser, token: `token_${newUser.id}_${Date.now()}` }, { status: 201 });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
