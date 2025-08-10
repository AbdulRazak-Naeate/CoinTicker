/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '../../lib/mongodb';
import { platformAPIClient } from '../../services/platformApiClient';
import { SubscriptionServices } from '../../lib/SubscriptionServices';
import { User } from '@/app/models/User';



export async function POST(request: NextRequest) {
  
    
    await connectDB();
   
     let body: any = {};
    try {
      body = await request.json();
    } catch (error : any) {
      console.log("Error parsing JSON body:", error);
      return new Response(JSON.stringify({ error: error.message || "Invalid or empty JSON body" }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const authResult = body.authResult;
    console.log("authResult : "+authResult)
  try {
    /* const { email, password, piWallet } = await request.json();

    if (!email || (!password && !piWallet)) {
      return Response.json(
        { error: 'Email and either password or Pi Wallet are required' },
        { status: 400 }
      );
    } */

      
  
 
         
        if (!authResult) {
          return new Response(JSON.stringify({ error: "Invalid request" }), { status: 400, headers: { 'Content-Type': 'application/json' } });
        }
        
        
        
          // Verify the user's access token with the /me endpoint:
           await platformAPIClient(`/v2/me`, { headers: { 'Authorization': `Bearer ${authResult.accessToken}` } });
         // console.log(me);
        } catch (err) {
          console.log(err);
          return new Response(JSON.stringify({ error: "Invalid access token" }), { status: 404, headers: { 'Content-Type': 'application/json' } });
        } finally {
        
             new Response(JSON.stringify({ message: 'Unexpected error occurred' }), {
              status: 500,
              headers: { 'Content-Type': 'application/json' },
            });
          
        }
        
      const userExists = await User.findOne({ uid: authResult.user.uid });

      if (userExists) {

        const response = NextResponse.json({
          userId: userExists._id,
          uid: userExists.uid,
          scopes: userExists.scopes,
          username: userExists.username,
          email: userExists.email,
          apiKey:userExists.apiKey,
          subscriptionPlan: userExists.subscriptionPlan,
          
          }, { status: 200 });

            /*    const response = NextResponse.json({ error: 'User already exists' }, { status: 400, headers: { 'Content-Type': 'application/json' } });   */
            response.cookies.set("auth_token", authResult.accessToken, {
            httpOnly: false,
            secure: true/* process.env.NODE_ENV === "production" */,
            path: "/",
            maxAge: 60 * 60 * 24,
            sameSite: "none",
              });
              return response;
      }
      const user = await createUser(authResult)
      
    const subscriptionService = SubscriptionServices.getInstance();

    const apiKey = await subscriptionService.createApiKey(user._id.toString());

    const response = NextResponse.json({
      userId: user._id,
      uid: user.uid,
      scopes: user.scopes,
      username: user.username,
      email: user.email,
      apiKey:apiKey,
      subscriptionPlan: user.subscriptionPlan,
      
    }, { status: 200 });
    
    response.cookies.set("auth_token", authResult.accessToken, {
      httpOnly: true,
      secure: true/* process.env.NODE_ENV === "production" */,
      path: "/",
      maxAge: 60 * 60 * 24,
      sameSite: "none",
    });

    response.cookies.set("api_key", apiKey, {
      httpOnly: true,
      secure: true/* process.env.NODE_ENV === "production" */,
      path: "/",    
      maxAge: 60 * 60 * 24,
      sameSite: "none",
    });

    return response
  
}


const createUser = async(auth: { user: { credentials: unknown; username: string; uid: string; }; accessToken: string; scopes:[]})=> {

  const cred = auth.user.credentials as { scopes: [] };
  const scopes = cred.scopes;
  const uid = auth.user.uid;
  const username = auth.user.username;
  const email = 'null';
   
    const user = await User.create({
          uid,
          scopes,
          username,
          email,
          subscriptionPlan: 'free'
          });

  return user
}