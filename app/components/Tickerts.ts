// tickerClient.ts

export interface TickerResponse {
  currency: string;
  amount: number;
  converted_amount: number;
  "PI_to_USD": number;
  "USD_to_GHS": number;
}

export class Tickerts {
  private apiKey: string;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error("API key is required");
    }
    this.apiKey = apiKey;
  }

  async getTicker(currency: string, amount: number | string): Promise<TickerResponse | null> {
    if (!currency || !amount) {
      console.error("Currency and amount are required");
      return null;
    }

    const apiUrl = `/api/v1/ticker?key=${this.apiKey}&from=${encodeURIComponent(currency)}&to=PI&amount=${encodeURIComponent(amount)}`;

    try {
      const response = await fetch(apiUrl, {
        method: 'GET',
      /*   headers: {
          'x-api-key': this.apiKey,
        }, */
      });

      const data = await response.json();
      console.log("Ticker response:", data);

      return data?.converted_amount ? data as TickerResponse : null;
    } catch (error) {
      console.error("Ticker fetch error:", error);
      return null;
    }
  }
}
 