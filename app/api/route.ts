import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  // For example, fetch data from your DB here
    return new Response('Hello, Next.js!')

}