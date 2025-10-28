import { NextRequest, NextResponse } from 'next/server';
import { withLogger } from './logger';
import connectDB from '@/api/v1/lib/mongodb';
import { SubscriptionService } from '@/lib/SubscriptionService';
import { APIKey, fingerprintApiKey } from '@/models/APIKey';
import { sendEmail } from '@/api/v1/lib/EmailService';
import { User } from '@/models/User';
import mongoose from 'mongoose';


export function withRateLimit(
  handler: (req: NextRequest, context: unknown) => Promise<NextResponse>
) {
  return async (req: NextRequest, context: unknown) => {
    await connectDB();
        const { searchParams } = new URL(req.url);

      const apiKey = searchParams.get('key'); 

    //const apiKey = req.headers.get('x-api-key');
    if (!apiKey) {
      return NextResponse.json({ error: 'API key required' }, { status: 401 });
    }
  interface APIKeyDocument extends mongoose.Document {
    _id: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    key: string;
    isActive: boolean;
  }
   let keyDoc;
    // Deterministic fingerprint for DB lookup (HMAC)
    const keyFingerprint = fingerprintApiKey(apiKey);
    if(apiKey.startsWith('admin')) {
       keyDoc = await APIKey.findOne({ key: apiKey, isActive: true }).populate('userId') as APIKeyDocument;
    } else {
       keyDoc = await APIKey.findOne({ keyFingerprint: keyFingerprint, isActive: true }).populate('userId') as APIKeyDocument;
    }

      if (!keyDoc) {
        return NextResponse.json({ error: 'Invalid API key' }, { status: 401 });
      }
  
      const user = await User.findById(keyDoc.userId);
    const subscriptionService = SubscriptionService.getInstance();

    try {
      await subscriptionService.getCurrentUsage(user._id.toString());
      const remainingCredits = await subscriptionService.getRemainingCredits(user._id.toString());
      console.log('Remaining credits:', remainingCredits);

      if (remainingCredits <= 0) {
        return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
      }

      const checkAndSendEmail = async () => {
        const balance = remainingCredits / subscriptionService.getPlanLimit(user.subscriptionPlan);
        const percentage = Math.floor(balance * 100);
        const brandHeader = `<div style="background:#0a2540;padding:24px 0;text-align:center;"><img src='https://cointickerapi.com/apple-touch-icon.png' alt='CoinTicker' style='height:40px;'/></div>`;
         
         
        if (percentage <= 50 && percentage > 10) {
          
          await sendEmail(
            user.email,
            'API Key Low Credits Warning',
            `${brandHeader}
            <div style='font-family:sans-serif;background:#f9f9f9;padding:32px;'>
              <h2 style='color:#0a2540;'>API  Usage Alert</h2>
              <p>Dear ${user.name || user.email},</p>
              <p>Your API subscription is running low on credits.</p>
              <p><b>${percentage}%</b> of your monthly quota remains.</p>
              <p>Please consider upgrading your plan or monitoring your usage to avoid service interruption.</p>
              <hr style='margin:24px 0;border:none;border-top:1px solid #eee;'>
              <p style='font-size:12px;color:#888;'>This is an automated message from CoinTicker.</p>
            </div>`
          );
        } else if (percentage <= 10 && percentage > 0) {
          await sendEmail(
            user.email,
            'API Key Critical Credits Warning',
            `${brandHeader}
            <div style='font-family:sans-serif;background:#fff3cd;padding:32px;'>
              <h2 style='color:#856404;'>Critical API Key Usage Alert</h2>
              <p>Dear ${user.name || user.email},</p>
              <p>Your API key subscription is <b>critically low</b> on credits.</p>
              <p>Only <b>${percentage}%</b> of your monthly quota remains.</p>
              <p>Immediate action is recommended to avoid disruption.</p>
              <hr style='margin:24px 0;border:none;border-top:1px solid #eee;'>
              <p style='font-size:12px;color:#888;'>This is an automated message from CoinTicker.</p>
            </div>`
          );
        } else if (percentage <= 0) {
          await sendEmail(
            user.email,
            'API Key Credits Exhausted',
            `${brandHeader}
            <div style='font-family:sans-serif;background:#f8d7da;padding:32px;'>
              <h2 style='color:#721c24;'>API Key Credits Exhausted</h2>
              <p>Dear ${user.name || user.email},</p>
              <p>Your API subscription has <b>exhausted all credits</b> for this period.</p>
              <p>Service is now restricted until your quota resets or you upgrade your plan.</p>
              <hr style='margin:24px 0;border:none;border-top:1px solid #eee;'>
              <p style='font-size:12px;color:#888;'>This is an automated message from CoinTicker.</p>
            </div>`
          );
        }
    };
    await checkAndSendEmail();
    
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
