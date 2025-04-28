import { Rate } from "../types";
import { Ticker } from "./ticker";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(request: Request) {

  const { searchParams } = new URL(request.url);
  const currency = searchParams.get('currency'); //get curency symbol
  const amountParam = searchParams.get('amount'); // getAoumt of product/service in fiat/stable coin
  console.log(amountParam)
  const productAmount = amountParam ? parseFloat(amountParam) : 0;
  let fiatValue = 0;

   console.log(currency)
    // For example, fetch data from your DB here
    const ticker = new Ticker('64883','GHS',345)
    const rates = await ticker.getRates();
    const piPricefromExchnage = await ticker.getPiPrice() || 0 ;
    //const  currencysymbol: string;
    const piPrice = piPricefromExchnage

   const convertCurrentPiValueinProvidedFiat = (ratevalue: number,piPrice:  number)=>{
    return ((ratevalue)*(piPrice))
   }; //muliply 

    /* const convertPitoFiat =(pivalue: number,fiat: number)=>{
      return pivalue*fiat
    } */

    const convertFiattoPi =(productAmount: number,PiValueinProvidedFiat: number)=>{
      
      return productAmount/PiValueinProvidedFiat
    }


   try {
    
    const rate :Rate[] = rates.filter((rate) => rate.name === currency);  //get fiat value
   console.log(rate)

    if(rate && rate.length >= 0){
     fiatValue = rate[0].value
   }else {
    return new Response('Currency not found', { status: 404 });

   }
  

   

  if(!productAmount || productAmount <= 0){
    return new Response('Invalid product amount', { status: 400 });
   }
   if(!fiatValue || fiatValue <= 0){
    return new Response('Invalid fiat value', { status: 400 });
   }
   if(!piPrice || piPrice <= 0){
    return new Response('Invalid pi price', { status: 400 });
   }
   const convertedAmounttoPi =  convertFiattoPi(productAmount, convertCurrentPiValueinProvidedFiat(fiatValue,piPrice))
   console.log(convertedAmounttoPi)

   return new Response(JSON.stringify({
    currency:currency,
    amount:productAmount,
    amountToPi:convertedAmounttoPi,
    PiPrice:piPrice
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
   });
   } catch (error) {
    console.error('Error fetching data:', error);
    return new Response('Error fetching data', { status: 500 });
   }
    }