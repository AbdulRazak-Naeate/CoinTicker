import connectDB from "@/app/api/v1/lib/mongodb";
import { SubscriptionServices } from "@/app/api/v1/lib/SubscriptionServices";
import { NextRequest } from "next/server";

export async function PATCH(request: NextRequest) {
  await connectDB();
  const { userId, key } = await request.json();

  if (!userId || !key) {
    return Response.json(
      { error: 'User ID and API key are required' },
      { status: 400 }
    );
  }

  try {
    const subscriptionService = SubscriptionServices.getInstance();
    const apiKey = await subscriptionService.activateApikey(userId, key);
    return Response.json({apiKey: apiKey, success: true });
  } catch (error) {
    console.error('API key deactivation error:', error);
    return Response.json(
      { error: 'Failed to deactivate API key' },
      { status: 500 }
    );
  }
}