import { Rate } from "../types";
import { Ticker } from "./ticker";
import { NextRequest, NextResponse } from "next/server";
import { withRateLimit } from "@/middleware/withRateLimit";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function handler(request: NextRequest) {


   /* const authError = RateLimitMiddleware(request);
    if (authError) {
      return authError;
    } */

  const { searchParams } = new URL(request.url);
  const currency = searchParams.get('currency'); //get curency symbol
  const amountParam = searchParams.get('amount'); // getAoumt of product/service in fiat/stable coin
  const productAmount = amountParam ? parseFloat(amountParam) : 0;
  let fiatValue = 0;

   //console.log(currency)
    // For example, fetch data from your DB here
    const ticker = new Ticker('64883','GHS',345)
    const rates = await ticker.getRates();
    const piPricefromExchnage = await ticker.getPiPrice() || 0 ;
    //const  currencysymbol: string;
    const piPrice = piPricefromExchnage

  /*  const convertCurrentPiValueinProvidedFiat = (ratevalue: number,piPrice:  number)=>{
    return ((ratevalue)*(piPrice)) //return the value of pi for the fiat currency provided
   }; //muliply */

    /* const convertPitoFiat =(pivalue: number,fiat: number)=>{
      return pivalue*fiat
    } */
/* 
    const convertFiattoPi =(productAmount: number,PiValueinProvidedFiat: number)=>{
      
      return productAmount/PiValueinProvidedFiat //return the product amount in pi.
    }
 */
  
   try {
    
    const rate :Rate[] = rates.filter((rate) => rate.name === currency);  //get fiat value
    console.log(rate)

    if(rate && rate.length >= 0){
     fiatValue = rate[0].value
   }else {
    return new NextResponse('Currency not found', { status: 404 });

   }
  

   

  if(!productAmount || productAmount <= 0){
    return new NextResponse('Invalid product amount', { status: 400 });
   }
   if(!fiatValue || fiatValue <= 0){
    return new NextResponse('Invalid fiat value', { status: 400 });
   }
   if(!piPrice || piPrice <= 0){
    return new NextResponse('Invalid pi price', { status: 400 });
   }
   console.log('fiatValue:', fiatValue);
   console.log('piPrice:', piPrice);
   const convertedPiValue =  await ticker.convertCurrentPiValueinProvidedFiat(fiatValue,piPrice).then((value) => {
    console.log('Converted Pi Value:', value);
    return value;
   });
   //console.log(convertedPiValue)
   const convertedAmounttoPi = await ticker.convertFiattoPi(productAmount, convertedPiValue)

   return new NextResponse(JSON.stringify({
    currency:currency,
    amount:productAmount,
    amountToPi:convertedAmounttoPi,
    [`Pi-USD`]:piPrice,
    [`USD-${currency}`]: fiatValue,
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
   });
   
   } catch (error) {
    console.error('Error fetching data:', error);
    return new NextResponse('Error fetching data', { status: 500 });
   }
    }
export const GET = withRateLimit(handler);