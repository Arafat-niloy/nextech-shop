import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request) {
  const { email, password } = await request.json();

  if (email === 'admin@example.com' && password === '123456') {
    const cookieStore = await cookies();

    cookieStore.set('auth_token', 'logged-in', { httpOnly: true, path: '/' });

    cookieStore.set('user_session', 'true', { path: '/' }); 
    
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ success: false }, { status: 401 });
}