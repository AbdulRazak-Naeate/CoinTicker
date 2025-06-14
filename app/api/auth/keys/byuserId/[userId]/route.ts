import { APIKey } from "@/app/models/APIKey";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
    // For example, fetch data from your DB here    
    const userId  = (await params).userId;    
    if (!userId) {
        return Response.json(
            { error: 'User ID is required' },
            { status: 400 }
        );
    }
    try {
        const apiKey = await APIKey.findOne({ userId: userId });
      
        /* if (!apiKey) {
            return Response.json(
                { error: 'API key not found' },
                { status: 404 }
            );
        } */
        console.log('API key found:', apiKey);

        return Response.json({ apiKey });
    } catch (error) {
        console.error('API key retrieval error:', error);
        return Response.json(
            { error: 'Failed to retrieve API key' },
            { status: 500 }
        );
    }
}