import path from "path";
import { Ticker } from "../../ticker/ticker";
import { NextRequest } from "next/server";
import fs from 'fs/promises';
import { withCors } from "@/app/api/lib/cors";

export async function GET(request: NextRequest, { params }: { params: Promise<{ fiat: string }> }) {
    const { fiat } = await params;
    const currency = fiat.toUpperCase();


  try {
    const ticker = new Ticker("64883", "GHS", 345);

    const CACHE_PATH = path.resolve(process.cwd(),'lib/cache/tickerCache.json');

    const content = await fs.readFile(CACHE_PATH, 'utf-8');
    const rates = JSON.parse(content).response;

    interface Rate {
      fiat: string;
      [key: string]: string;
    }

    const rate = rates.find((r: Rate) => r.name === currency);
    const piPrice = (await ticker.getPiPrice()) || 0;
  
    console.log(rate)
      // Always return a NextResponse to satisfy the type signature
      return withCors(request, { rate: rate, piPrice: piPrice }, 200);

    
  } catch (err) {
    console.error(err);
    return withCors(request, { error: "Error fetching data" }, 500);
  }
};

