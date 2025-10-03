import { sendEmail } from "../lib/EmailService";

export async function POST(req: Request) {
    
const result = await sendEmail(
            'abdulrazakneate@gmail.com',
            'API Key Low Credits Warning',
            `${'Testing'}
            <div style='font-family:sans-serif;background:#f9f9f9;padding:32px;'>
              <h2 style='color:#0a2540;'>API Key Usage Alert</h2>
              <p>Dear Abdul Razak,</p>
              <p>Your API key <b></b> is running low on credits.</p>
              <p><b>90%</b> of your monthly quota remains.</p>
              <p>Please consider upgrading your plan or monitoring your usage to avoid service interruption.</p>
              <hr style='margin:24px 0;border:none;border-top:1px solid #eee;'>
              <p style='font-size:12px;color:#888;'>This is an automated message from CoinTicker.</p>
            </div>`
          );
    return new Response(JSON.stringify(result), { status: 200 });
}