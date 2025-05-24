// app/api/auth/signout/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const response = NextResponse.json({ message: 'Signed out successfully' });

  // Clear cookie by setting it to expire in the past
  response.cookies.set('auth_token', '', {
    path: '/',
    expires: new Date(0),
    httpOnly: true,
    secure: true,
    sameSite: 'none',
  });

  return response;
}
