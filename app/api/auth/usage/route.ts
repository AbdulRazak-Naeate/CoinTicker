import { NextRequest } from 'next/server';
import { User, SubscriptionPlan, IUser } from '../../../models/User';
import connectDB from '../../lib/mongodb';
import { SubscriptionServices } from '../../lib/SubscriptionServices';

export async function GET(request: NextRequest) {
  await connectDB();
  
  const userId = request.headers.get('x-user-id');
  if (!userId) {
    return Response.json(
      { error: 'User ID is required' },
      { status: 400 }
    );
  }

  try {
    const userDoc = await User.findById(userId);
    if (!userDoc) {
      return Response.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    const user = userDoc.toObject() as IUser;

    const subscriptionService = SubscriptionServices.getInstance();
    const [usageStats, remainingCredits] = await Promise.all([
      subscriptionService.getUsageStats(userId),
      subscriptionService.getRemainingCredits(userId)
    ]);

    const limits: Record<SubscriptionPlan, string | number> = {
      free: 100,
      pro: 5000,
      enterprise: 'Unlimited'
    };

    return Response.json({
      currentPlan: user.subscriptionPlan,
      planLimit: limits[user.subscriptionPlan],
      remainingCredits,
      usage: {
        ...usageStats,
        remaining: remainingCredits
      }
    });
  } catch (error) {
    console.error('Usage stats error:', error);
    return Response.json(
      { error: 'Failed to fetch usage statistics' },
      { status: 500 }
    );
  }
}