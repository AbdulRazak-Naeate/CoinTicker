import { Usage } from "@/app/models/Usage";
import { SubscriptionServices } from "../../lib/SubscriptionService";
import connectDB from "../../lib/mongodb";

export async function GET(request: Request, { params }: { params: { userId: string } }) {
   await connectDB()
  // For example, fetch data from your DB here    
  const { userId } = await params;    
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
    console.log('Usage  found:', Usage.length);

    return Response.json({ usage });
  } catch (error) {
    console.error('API key retrieval error:', error);
    return Response.json(
      { error: 'Failed to retrieve API key' },
      { status: 500 }
    );
  }
}
