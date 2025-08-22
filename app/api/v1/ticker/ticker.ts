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
      if (!apiKey) return  []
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

    
   async convertCurrentPiValueinProvidedFiat(ratevalue: number,piPrice: number): Promise<number>{
    return ((ratevalue)*(piPrice)) //return the value of pi for the fiat currency provided
   }; //muliply

    /* const convertPitoFiat =(pivalue: number,fiat: number)=>{
      return pivalue*fiat
    } */

    async convertFiattoPi (productAmount: number,PiValueinProvidedFiat: number): Promise<number>{
      
      return productAmount/PiValueinProvidedFiat //return the product amount in pi.
    }

    async convertPitoFiat (productAmount: number,PiValueinProvidedFiat: number): Promise<number>{

      return productAmount*PiValueinProvidedFiat //return the Pi amount in fiat.
    }
     
     
}
  
