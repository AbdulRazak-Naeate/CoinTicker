import { Order } from "@/app/models/Order";
import { NextResponse,NextRequest } from "next/server";

export async function GET(req: NextRequest,params: { params: Promise<{ userId: string }> }) {

    const { userId } = await params.params;
    console.log('Fetching transactions for user:', userId);

    const response = await Order.find({ user: userId });
    return NextResponse.json(response);
}