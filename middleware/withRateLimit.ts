// /middleware/withRateLimit.ts
import { NextRequest, NextResponse } from 'next/server';
import { APIKey } from '@/app/models/APIKey';
import { SubscriptionService } from '@/app/lib/SubscriptionService';
import { withLogger } from './logger';
import { sendEmail } from '@/app/api/v1/lib/EmailService';
import connectDB from '@/app/api/v1/lib/mongodb';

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
      const checkAndSendEmail = async () => {
        const balance = remainingCredits / subscriptionService.getPlanLimit(user.subscriptionPlan);
        const percentage = Math.floor(balance * 100);
        const brandHeader = `<div style="background:#0a2540;padding:24px 0;text-align:center;"><img src='https://cointicker.com/logo.png' alt='CoinTicker' style='height:40px;'/></div>`;
         
         
        if (percentage <= 50 && percentage > 10) {
          await sendEmail(
            user.email,
            'API Key Low Credits Warning',
            `${brandHeader}
            <div style='font-family:sans-serif;background:#f9f9f9;padding:32px;'>
              <h2 style='color:#0a2540;'>API Key Usage Alert</h2>
              <p>Dear ${user.name || user.email},</p>
              <p>Your API key <b>${apiKey}</b> is running low on credits.</p>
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
              <p>Your API key <b>${apiKey}</b> is <b>critically low</b> on credits.</p>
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
              <p>Your API key <b>${apiKey}</b> has <b>exhausted all credits</b> for this period.</p>
              <p>Service is now restricted until your quota resets or you upgrade your plan.</p>
              <hr style='margin:24px 0;border:none;border-top:1px solid #eee;'>
              <p style='font-size:12px;color:#888;'>This is an automated message from CoinTicker.</p>
            </div>`
          );
        }
      };
    //  await checkAndSendEmail();
      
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
