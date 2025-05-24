// app/api/login/route.ts
import { NextRequest,NextResponse} from "next/server";
export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  // Your auth logic here
  const isValid = email === "test@example.com" && password === "password";

  if (!isValid) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set("auth_token", "secure-user-token", {
    httpOnly: true,
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24, // 1 day
  });

  return response;
}
