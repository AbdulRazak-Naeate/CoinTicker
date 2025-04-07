import { Ticker } from "./ticker";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(request: Request) {

  const { searchParams } = new URL(request.url);
  const currency = searchParams.get('currency'); //get curency symbol
  const amountParam = searchParams.get('amount'); // getAoumt of product/service in fiat/stable coin
  console.log(amountParam)
  const productAmount = amountParam ? parseFloat(amountParam) : 0;
  
   console.log(currency)
    // For example, fetch data from your DB here
    const ticker = new Ticker('64883','GHS',345)
    const rates = await ticker.getRates();
    const piPricefromExchnage = await ticker.getPiPrice() || 0 ;
    //const  currencysymbol: string;
    

   const convertCurrentPiValueinProvidedFiat = (ratevalue: number,piPricefromExchnage:  number)=>{
    return ((ratevalue)*(piPricefromExchnage))
   }; //muliply 

    /* const convertPitoFiat =(pivalue: number,fiat: number)=>{
      return pivalue*fiat
    } */

    const convertFiattoPi =(productAmount: number,PiValueinProvidedFiat: number)=>{
      
      return productAmount/PiValueinProvidedFiat
    }


    if (rates){ 
      const rate = rates.filter((rate) => rate.name === currency);  //get fiat value
      const fiatValue = rate[0].value 
      console.log(fiatValue)

     const convertedAmounttoPi =  convertFiattoPi(productAmount, convertCurrentPiValueinProvidedFiat(fiatValue,piPricefromExchnage))
     console.log(convertedAmounttoPi)

     return new Response(JSON.stringify({amount:productAmount,convertedAmounttoPi:convertedAmounttoPi,Pi:piPricefromExchnage}), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
     });

    }
    

    
  }