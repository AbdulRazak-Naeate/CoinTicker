import { NextRequest, NextResponse } from "next/server";
import { Ticker } from "./ticker";
import { withRateLimit } from "@/middleware/withRateLimit";

export const GET = withRateLimit(async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const currency = searchParams.get("currency");
  const amountParam = searchParams.get("amount");
  const productAmount = amountParam ? parseFloat(amountParam) : 0;

  // early input validation
  if (!currency) return NextResponse.json({ error: "Missing currency" }, { status: 400 });
  if (productAmount <= 0) return NextResponse.json({ error: "Invalid product amount" }, { status: 400 });

  try {
    const ticker = new Ticker("64883", "GHS", 345);
    const rates = await ticker.getRates();
    const piPrice = (await ticker.getPiPrice()) || 0;

    const rate = rates.find((r) => r.name === currency);
    if (!rate) return NextResponse.json({ error: "Currency not found" }, { status: 404 });
    if (rate.value <= 0) return NextResponse.json({ error: "Invalid fiat value" }, { status: 400 });
    if (piPrice <= 0) return NextResponse.json({ error: "Invalid pi price" }, { status: 400 });

    const convertedPiValue = await ticker.convertCurrentPiValueinProvidedFiat(rate.value, piPrice);
    const convertedAmountToPi = await ticker.convertFiattoPi(productAmount, convertedPiValue);

    return NextResponse.json({
      currency,
      amount: productAmount,
      amountToPi: convertedAmountToPi,
      ["Pi-USD"]: piPrice,
      [`USD-${currency}`]: rate.value,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Error fetching data" }, { status: 500 });
  }
});
