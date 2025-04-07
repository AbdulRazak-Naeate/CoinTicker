import { CurrencyService } from "../services/currencyService";
import { callRandomApi } from "../services/lib/cexpriceFetcher";
import { Rate } from "../types";


  
export class Ticker {
    private userId: string;
    private currencysymbol: string;
    private currencyvalue : number
    
    constructor(userId: string,currencysymbol: string,currencyvalue:number) {
      this.userId = userId;
      this.currencysymbol = currencysymbol;
      this.currencyvalue = currencyvalue
    }

   
  
    async getRates(): Promise<Rate[]> {
      const apiKey = process.env.CURRENCY_API_KEY || '';
      const service = new CurrencyService(apiKey);

       
      let rates: Rate[] = [];
      try {
        const response = await service.getCurrencies();
        rates = response as Rate[]; // or `rates = [...response]` if you're combining with existing values

      } catch (error) {
        console.error("Error fetching rates:", error);
      }
      return rates
    }
   
    async getPiPrice(): Promise<number | null> {
      const price = await callRandomApi();
    
      if (price) {
        const parsed = parseFloat(price);
        return isNaN(parsed) ? null : parsed;
      }
    
      return null;
    }
     
}
  
