import { NextRequest } from "next/server";
import { withCors } from "../../lib/cors";
import { startCronJob } from "../lib/utils/cron";

let cronStarted = false;

export function GET(request: NextRequest) {
 if (!cronStarted) {
    startCronJob();
    cronStarted = true;
    console.log('✅ Cron job initialized.');
  } else {
    console.log('⏳ Cron already running.');
  }


  return withCors(request, { message: "Cron job started" }, 200);
}
