import { NextRequest,  } from "next/server";
import { withRateLimit } from "@/middleware/withRateLimit";
import path from "path";
import fs from 'fs/promises';
import { Ticker } from "../ticker/ticker";
import { withCors } from "../../lib/cors";


export const GET = withRateLimit(async function GET(request: NextRequest) {


  try {
    const ticker = new Ticker("64883", "GHS", 345);

    const CACHE_PATH = path.resolve(process.cwd(),'lib/cache/tickerCache.json');

    const content = await fs.readFile(CACHE_PATH, 'utf-8');
    const rates = JSON.parse(content).response;

    const piPrice = (await ticker.getPiPrice()) || 0;
  
    
      // Always return a NextResponse to satisfy the type signature
      return withCors(request, { rates: rates, piPrice: piPrice }, 200);

    
  } catch (err) {
    console.error(err);
    return withCors(request, { error: "Error fetching data" }, 500);
  }
});
