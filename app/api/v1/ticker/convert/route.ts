import { NextRequest, NextResponse } from "next/server";
import { Ticker } from "../ticker";
import { withRateLimit } from "@/middleware/withRateLimit";
import path from "path";
import fs from 'fs/promises';
import { withCors } from "../../../lib/cors";


export const GET = withRateLimit(async function GET(request: NextRequest) {


  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to") || "PI";
  const amountParam = searchParams.get("amount");
  const productAmount = amountParam ? parseFloat(amountParam) : 0;

  // early input validation
  if (!from) return NextResponse.json({ error: "Missing from currency" }, { status: 406 });
  if (!to) return NextResponse.json({ error: "Missing to currency" }, { status: 405 });
  if (productAmount <= 0) return NextResponse.json({ error: "Invalid product amount" }, { status: 403 });

  try {
    const ticker = new Ticker("64883", "GHS", 345);
    //const rates = await ticker.getRates();

    const CACHE_PATH = path.resolve(process.cwd(),'lib/cache/tickerCache.json');

    const content = await fs.readFile(CACHE_PATH, 'utf-8');
    const rates = JSON.parse(content).response;

    //console.log(rates);
   // return NextResponse.json(rates, { status: 200 });
    const piPrice = (await ticker.getPiPrice()) || 0;
    let rate;
    if (from === 'PI') {
      rate = rates.find((r: { name: string; }) => r.name === to);
    } else {
      rate = rates.find((r: { name: string; }) => r.name === from);
    }
    if (!rate) return NextResponse.json({ error: "Currency not found" }, { status: 404 });
    if (rate.value <= 0) return NextResponse.json({ error: "Invalid fiat value" }, { status: 402 });
    if (piPrice <= 0) return NextResponse.json({ error: "Invalid pi price" }, { status: 401 });

    const convertedPiValue = await ticker.convertCurrentPiValueinProvidedFiat(rate.value, piPrice); // Convert current Pi value equivalent to provided fiat
    const convertFiattoPi = await ticker.convertFiattoPi(productAmount, convertedPiValue);
    const convertPitoFiat   = await ticker.convertPitoFiat(productAmount, convertedPiValue);
    /* return NextResponse.json({
      from,
      to,
      amount: productAmount,
      amountToPi: convertedAmountToPi,
      ["Pi-USD"]: piPrice,
      [`USD-${from}`]: rate.value,
    }); */
    if (from === 'PI') {
      return withCors(request, {
        from,
        to,
        Pi: productAmount,
        amount: convertPitoFiat,
      }, 200);
    } else if (to === 'PI') {
      return withCors(request, {
        from,
        to,
        amount: productAmount,
        Pi: convertFiattoPi,
      }, 200);
    } else {
      // Always return a NextResponse to satisfy the type signature
      return withCors(request, { error: "Invalid conversion parameters" }, 400);
    }
    
  } catch (err) {
    console.error(err);
    return withCors(request, { error: "Error fetching data" }, 500);
  }
});
