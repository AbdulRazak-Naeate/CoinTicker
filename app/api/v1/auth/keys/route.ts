import { NextRequest } from 'next/server';
import connectDB from '../../lib/mongodb';
import { SubscriptionServices } from '../../lib/SubscriptionServices';


export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  // For example, fetch data from your DB here    
  const { id } =(await params);    
  if (!id) {
      return Response.json(
          { error: 'User ID is required' },
          { status: 400 }
      );
  }
  try {
      const subscriptionService = SubscriptionServices.getInstance();
      const apiKey = await subscriptionService.getApiKey(id);
      if (!apiKey) {
          return Response.json(
              { error: 'API key not found' },
              { status: 404 }
          );
      }
      return Response.json({ apiKey });
  } catch (error) {
      console.error('API key retrieval error:', error);
      return Response.json(
          { error: 'Failed to retrieve API key' },
          { status: 500 }
      );
  }
}



export async function POST(request: NextRequest) {
  await connectDB();
  const body = await request.json();
  const  userId = body.userId;

  if (!userId) {
    return Response.json(
      { error: 'User ID is required' },
      { status: 400 }
    );
  }

  try {
    const subscriptionService = SubscriptionServices.getInstance();
    const apiKey = await subscriptionService.createApiKey(userId);

    return Response.json({ apiKey });
  } catch (error) {
    console.error('API key creation error:', error);
    return Response.json(
      { error: 'Failed to create API key' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  await connectDB();
  const { userId, oldKey } = await request.json();

  if (!userId || !oldKey) {
    return Response.json(
      { error: 'User ID and current API key are required' },
      { status: 400 }
    );
  }

  try {
    const subscriptionService = SubscriptionServices.getInstance();
    const newKey = await subscriptionService.regenerateApiKey(userId, oldKey);

    return Response.json({ apiKey: newKey });
  } catch (error) {
    console.error('API key regeneration error:', error);
    return Response.json(
      { error: 'Failed to regenerate API key' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  await connectDB();
  const { userId, key } = await request.json();
   console.log(`userId ${userId}, key ${key}`);

  if (!userId || !key) {
    return Response.json(
      { error: 'User ID and API key are required' },
      { status: 400 }
    );
  }

  try {
    const subscriptionService = SubscriptionServices.getInstance();
    const apiKey =await subscriptionService.deactivateApiKey(userId, key);

    return Response.json({apiKey: apiKey, success: true });
  } catch (error) {
    console.error('API key deactivation error:', error);
    return Response.json(
      { error: 'Failed to deactivate API key' },
      { status: 500 }
    );
  }
}