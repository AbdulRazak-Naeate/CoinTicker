import { sendEmail } from "../lib/EmailService";

export async function POST() {
    
const result = await sendEmail(
            'abdulrazakneate@gmail.com',
            'API Key Low Credits Warning',
            `${'Testing'}
             <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>API Usage Alert</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 0;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background-color: #0a2540;
            padding: 20px;
            text-align: center;
          }
          .header img {
            max-height: 50px;
          }
          .content {
            padding: 20px;
            background-color: #ffffff;
          }
          .footer {
            text-align: center;
            padding: 20px;
            font-size: 12px;
            color: #666;
          }
        </style>
      </head>
      <body>
        <div class="container">

         <h2 style='color:#0a2540;'>API Key Usage Alert</h2>
              <p>Dear Abdul Razak,</p>
          <h2 style='color:#0a2540;'>API Key Usage Alert</h2>
              <p>Dear Abdul Razak,</p>
              <p>Your API key <b></b> is running low on credits.</p>
              <p><b>90%</b> of your monthly quota remains.</p>
              <p>Please consider upgrading your plan or monitoring your usage to avoid service interruption.</p>
          <div class="footer">
            <p>© ${new Date().getFullYear()} CoinTicker. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `
            
          );
    return new Response(JSON.stringify(result), { status: 200 });
}