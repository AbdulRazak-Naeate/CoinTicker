// /middleware/logger.ts
import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { Usage } from '@/app/models/Usage';

export function withLogger(
  handler: (req: NextRequest) => Promise<NextResponse>,
  userId?: mongoose.Types.ObjectId,
  apiKeyId?: mongoose.Types.ObjectId
) {
  return async (req: NextRequest): Promise<NextResponse> => {
    const startTime = Date.now();
    const url = req.url;
    const params = Object.fromEntries(req.nextUrl.searchParams.entries());

    let response: NextResponse;
    let statusCode = 500;

    try {
      response = await handler(req);
      statusCode = response.status;
    } catch (error) {
      console.error('Handler Error:', error);
      response = NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }

    const responseTime = Date.now() - startTime;

    if (userId && apiKeyId) {
      await Usage.create({
        userId,
        apiKeyId,
        timestamp: new Date(),
        endpoint: url,
        responseTime,
        statusCode,
        requestParams: params,
      });

      /* await User.findByIdAndUpdate(userId, {
        lastUsed: new Date(),
        dailyRequestCount: {
          $inc: { count: 1 },
        },
      }); */
    }

    return response;
  };
}
