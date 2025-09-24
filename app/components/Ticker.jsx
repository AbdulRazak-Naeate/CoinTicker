"use client"
import React from 'react'
import TickerClient from './TickerClient';
const Ticker = ({currency,amount}) => {
    
    const [convertedAmount, setConvertedAmount] = React.useState('');
    const [isrequestSent, setIsRequestSent] = React.useState(false);
    
    React.useEffect(() => {
               
        if (!isrequestSent) {
           TickerClient(currency, amount, process.env.NEXT_PUBLIC_CHAINTICKER_API_KEY).then((ticker) => {
            console.log("TickerClient: Received ticker data", ticker);
        if (!ticker) {
            console.error("TickerClient: No ticker data received");
            return;
            }
      if (ticker) {
        console.log("TickerClient:", ticker.converted_amount.toFixed(2));
        setConvertedAmount(ticker.converted_amount.toFixed(2));
      }
    });     
     
        }
        return () => {
          setIsRequestSent(true);
        };
    }
    , [currency, amount]);

     
   
  return (
    <>
    {convertedAmount ? `π${convertedAmount}` : ''}
    </>
  )
}

export default Ticker
