import { SubscriptionServices } from "@/app/api/v1/lib/SubscriptionServices";
import { NextRequest } from "next/server";



export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    // For example, fetch data from your DB here    
    const  id  = (await params).id;    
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