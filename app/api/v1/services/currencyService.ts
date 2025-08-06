// services/CurrencyService.ts

type Rates = Record<string, number>;
type Currencies = Record<string, string>;

interface RateObject {
  name: string;
  value: number;
  country: string;
}

export class CurrencyService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async getCurrencies(): Promise<RateObject[]> {
    const url = `https://currencyapi.net/api/v1/currencies?key=${this.apiKey}&output=JSON`;

    try {
      const res = await fetch(url);
      const json = await res.json();
      
      const currencies: Currencies = json.currencies;
      return await this.getRates(currencies);
    } catch (error) {
      console.error("Failed to fetch currencies", error);
      throw error;
    }
  }

  private async getRates(currencies: Currencies): Promise<RateObject[]> {
    const url = `https://currencyapi.net/api/v1/rates?key=${this.apiKey}&output=JSON`;

    try {
      const res = await fetch(url);
      const json = await res.json();

      const rates: Rates = json.rates;
     
      return this.restructureObject(rates, currencies);
    } catch (error) {
      console.error("Failed to fetch rates", error);
      throw error;
    }
  }

  private async restructureObject(rates: Rates, currencies: Currencies): Promise<RateObject[]> {
    const arrRates: RateObject[] = [];

    for (const property in rates) {
      const obj: RateObject = {
        name: property,
        value: rates[property],
        country: currencies[property] || "Unknown",
      };
      arrRates.push(obj);
    }

    return arrRates;
  }
}



