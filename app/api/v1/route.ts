import { NextRequest } from "next/server";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(request: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
  // For example, fetch data from your DB here
    return new Response('Hello, Next.js!')

}