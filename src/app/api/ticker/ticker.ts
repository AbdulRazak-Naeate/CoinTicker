import { CurrencyService } from "../services/currencyService";


  
export class Ticker {
    private userId: string;
    private currencysymbol: string;
    private currencyvalue : number
     
    constructor(userId: string,currencysymbol: string,currencyvalue:number) {
      this.userId = userId;
      this.currencysymbol = currencysymbol;
      this.currencyvalue = currencyvalue
    }

    
    async tick(){
        const apiKey = process.env.CURRENCY_API_KEY || "";
        const service = new CurrencyService(apiKey);
        let rates
        try {
         await service.getCurrencies().then(response=>{
           rates=response
           });
        } catch (error) {
            console.log(error)
        }

        return rates
    }
  
    getPiPrice(): number {
      return 314159;
    }
     
}
  
