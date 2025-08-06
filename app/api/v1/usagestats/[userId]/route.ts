import { Usage } from "@/app/models/Usage";
import { SubscriptionServices } from "../../lib/SubscriptionService";
import connectDB from "../../lib/mongodb";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ userId: string } >}) {
   await connectDB()
  // For example, fetch data from your DB here    
  const  userId  =( await params).userId;    
  if (!userId) {
    return Response.json(
      { error: 'User ID is required' },
      { status: 400 }
    );
  }
  try {
    const subscribeService = SubscriptionServices.getInstance();
      const usage = await subscribeService.getUsageStats(userId);
    
    if (!usage) {
      return Response.json(
        { error: 'API key not found' },
        { status: 404 }
      );
    }
    const remainingCredits = await subscribeService.getRemainingCredits(userId);
    console.log('Usage  found:', Usage.length);

    return Response.json({ usage ,remainingCredits});
  } catch (error) {
    console.error('API key retrieval error:', error);
    return Response.json(
      { error: 'Failed to retrieve API key' },
      { status: 500 }
    );
  }
}
