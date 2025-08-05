import { startCronJob } from "../lib/utils/cron";

let cronStarted = false;

export function GET() {
 if (!cronStarted) {
    startCronJob();
    cronStarted = true;
    console.log('✅ Cron job initialized.');
  } else {
    console.log('⏳ Cron already running.');
  }


  return new Response('Cron started');
}
