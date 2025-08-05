import { User } from "@/app/models/User";
import connectDB from "../lib/mongodb";
import { NextRequest } from "next/server";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(request: Request) {
    // For example, fetch data from your DB here
    const users = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ];
    return new Response(JSON.stringify(users), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
   
  export async function POST(request: Request) {
    // Parse the request body
    const body = await request.json();
    const { name } = body;
   
    // e.g. Insert new user into your DB
    const newUser = { id: Date.now(), name };
   
    return new Response(JSON.stringify(newUser), {
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  
export   async function PUT(request: NextRequest) {
        await connectDB();
    
    const body = await request.json();
    const {userId} = body;
   
    // Update user logic here
    try {
        const user = await User.findByIdAndUpdate(userId, {
          $set: { 
            email: body.email
          }
        }, { new: true });
        if (!user) {
            return new Response(JSON.stringify({ error: "User not found" }), { status: 404, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response(user), { status: 200, headers: { 'Content-Type': 'application/json' } };

    } catch (error) {
        return new Response(JSON.stringify({ error: "Failed to update user", details: String(error) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }   
    
}