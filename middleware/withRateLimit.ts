// /middleware/withRateLimit.ts
import { NextRequest, NextResponse } from 'next/server';
import { APIKey } from '@/app/models/APIKey';
import { SubscriptionService } from '@/app/lib/SubscriptionService';
import { withLogger } from './logger';
import connectDB from '@/app/api/lib/mongodb';

export function withRateLimit(
  handler: (req: NextRequest, context: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context: any) => {
    await connectDB();
        const { searchParams } = new URL(req.url);

      const apiKey = searchParams.get('key'); // getAoumt of product/service in fiat/stable coin

    //const apiKey = req.headers.get('x-api-key');
    if (!apiKey) {
      return NextResponse.json({ error: 'API key required' }, { status: 401 });
    }

    const keyDoc = await APIKey.findOne({ key: apiKey, isActive: true }).populate('userId');
    if (!keyDoc) {
      return NextResponse.json({ error: 'Invalid API key' }, { status: 401 });
    }

    const user = keyDoc.userId;
    const subscriptionService = SubscriptionService.getInstance();

    try {
      await subscriptionService.getCurrentUsage(user._id.toString());
      const remainingCredits = await subscriptionService.getRemainingCredits(user._id.toString());
      console.log('Remaining credits:', remainingCredits);

      if (remainingCredits <= 0) {
        return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
      }
      console.log('User:',  subscriptionService.getPlanLimit(user.subscriptionPlan));
      // Wrap handler with logger
      const loggedHandler = withLogger(
        async (req: NextRequest) => {
          const response = await handler(req, context);
          response.headers.set(
            'X-RateLimit-Limit',
            subscriptionService.getPlanLimit(user.subscriptionPlan).toString()
          );
          response.headers.set('X-RateLimit-Remaining', remainingCredits.toString());
          response.headers.set('X-RateLimit-Reset', new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString());
          return response;
        },
        user._id,
        keyDoc._id
      );

      return await loggedHandler(req);
    } catch (error) {
      console.error('Rate limit error:', error);
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
  };
}
