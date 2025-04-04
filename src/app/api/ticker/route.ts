import { Ticker } from "./ticker";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(request: Request) {
    // For example, fetch data from your DB here
    const ticker = new Ticker('64883','GHS',345)
    const rates = await ticker.tick()

    return new Response(JSON.stringify(rates), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }