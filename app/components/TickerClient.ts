 
async function TickerClient(currency: string, amount: number, apiKey: string) {
      let tickerdata =null;
             await fetchTickerData(amount, currency, apiKey)
  .then((data) => {
    if (data) {
      console.log('Ticker data:', data);
      tickerdata = data;
    } else {
      console.error('No ticker data found');
      //return null;
    }
  })
  if (tickerdata) {
    return tickerdata;
  }
}

 async function fetchTickerData(amount: number, currency: string, apiKey: string) {
  if (!currency || !amount || !apiKey) {
    console.error('Invalid input parameters');
    return null;
  }
    const apiUrl = `/api/v1/ticker?key=${apiKey}&from=${encodeURIComponent(currency)}&to=PI&amount=${encodeURIComponent(amount)}`;

  try {
    const response = await fetch(apiUrl, {
      method: 'GET',
     /*  headers: {
        'x-api-key': apiKey,
      }, */
    })

    const data = await response.json();
     
    // You can return entire response or a specific value
    console.log('Ticker response:', data);
    return data?.converted_amount ? data : null;
  } catch (error) {
    console.error('Ticker fetch error:', error);
    return null;
  }
  }
export default TickerClient;
