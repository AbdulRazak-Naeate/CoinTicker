import { NextRequest, NextResponse } from 'next/server';

import mongoose from 'mongoose';
import connectDB from '@/api/v1/lib/mongodb';
import { APIKey } from '@/models/APIKey';
import { SubscriptionService } from '@/lib/SubscriptionService';
import { Usage } from '@/models/Usage';
import { User } from '@/models/User';


export async function RateLimitMiddleware(request: NextRequest) {
   await connectDB();
  const apiKey = request.headers.get('x-api-key');
         console.log('API Key:', apiKey);
  if (!apiKey) {
    return NextResponse.json({ error: 'API key required' }, { status: 401 });
  }

  const keyDoc = await APIKey.findOne({ key: apiKey, isActive: true }).populate('userId');
  
  if (!keyDoc) {
    return NextResponse.json({ error: 'Invalid API key' }, { status: 401 });
  }

  const user = await User.findById(keyDoc.userId);

  const subscriptionService = SubscriptionService.getInstance();
  

  try {
    // Get current usage within last 24 hours
    /* const currentUsage =  */await subscriptionService.getCurrentUsage(user._id.toString());
    const remainingCredits = await subscriptionService.getRemainingCredits(user._id.toString());

    if (remainingCredits <= 0) {
      return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
    }

    // Track this request
    await Usage.create({
      userId: new mongoose.Types.ObjectId(user._id),
      apiKeyId: keyDoc._id,
      timestamp: new Date(),
      endpoint: request.url,
      responseTime: 0, // Placeholder for response time
      statusCode: 200, // Placeholder for status code
      requestParams: Object.fromEntries(request.nextUrl.searchParams.entries())})

    // Add rate limit headers
    const headers = new Headers();
    headers.set('X-RateLimit-Limit', subscriptionService.getPlanLimit(user.subscriptionPlan).toString());
    headers.set('X-RateLimit-Remaining', remainingCredits.toString());
    headers.set('X-RateLimit-Reset', new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString());

    return NextResponse.next({
      headers
    });

  } catch (error) {
    console.error('Rate limit error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}