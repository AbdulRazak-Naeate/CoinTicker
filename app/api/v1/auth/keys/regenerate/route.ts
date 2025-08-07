import connectDB from "@/app/api/v1/lib/mongodb";
import { SubscriptionService } from "@/app/lib/SubscriptionService";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ key: string; userId: string }> }) {  

  await connectDB();    
  const { userId, key } = (await params);

  if (!userId || !key) {
    return Response.json(
      { error: 'User ID and API key are required' },
      { status: 400 }
    );
  }

  try {
    const subscriptionService = SubscriptionService.getInstance();
    const apiKey = await subscriptionService.regenerateApiKey(userId, key);

    return Response.json({ apiKey });
  } catch (error) {
    console.error('API key regeneration error:', error);
    return Response.json(
      { error: 'Failed to regenerate API key' },
      { status: 500 }
    );                  
  }
}