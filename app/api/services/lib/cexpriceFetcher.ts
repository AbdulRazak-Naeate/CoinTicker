/* eslint-disable @typescript-eslint/no-unused-vars */
export type OkxApiResponse = {
    data: { last: string }[];
  };
  
  export type BitgetApiResponse = {
    data: { close: string };
  };
  
  export type GateioApiResponse = {
    last: string;
  }[];
  
  async function getOkxPrice(): Promise<string | null> {
    try {
      const res = await fetch('https://www.okx.com/api/v5/market/ticker?instId=PI-USDT');
      const json: OkxApiResponse = await res.json();
      const price = json.data[0]?.last;
      console.log(`OKX PI Price: ${price} USDT`);
      if (!price) {
        return callRandomApi();
      }
      return price || null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('OKX API Error:', error.message);
      return null;
    }
  }
  
  async function getBitgetPrice(): Promise<string | null> {
    try {
      const res = await fetch('https://api.bitget.com/api/v2/market/ticker?symbol=PI-USDT');
      const json: BitgetApiResponse = await res.json();
      const price = json.data?.close;
      console.log(`Bitget PI Price: ${price} USDT`);
      if (!price) {
        return callRandomApi();
      }
      return price || null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error : any) {
      console.error('Bitget API Error:', error.message);
      console.log('Trying again with next CEX');
      return callRandomApi();
    }
  }
  
  async function getGateioPrice(): Promise<string | null> {
    try {
      const res = await fetch('https://api.gateio.ws/api/v4/spot/tickers?currency_pair=PI_USDT');
      const json: GateioApiResponse = await res.json();
      const price = json[0]?.last;
      console.log(`Gate.io PI Price: ${price} USDT`);
      if (!price) {
        return callRandomApi();
      }
      return price || null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('Gate.io API Error:', error.message);
      console.log('Trying again with next CEX');
      return callRandomApi();
    }
  }

  // MEXC
async function getMexcPrice() {
  try {
    const res = await fetch('https://api.mexc.com/api/v3/ticker/price?symbol=PIUSDT');
    const data = await res.json();
    const price = data.price;
    console.log(`MEXC PI Price: ${price} USDT`);
    if (!price) {
       return callRandomApi();
    }
    return price;
  } catch (error :unknown) {
    const message = (error instanceof Error) ? error.message : String(error);
    console.log('MEXC API Error:', message);
    return callRandomApi();
  }
}

// Pionex
async function getPionexPrice() {
  try {
    const res = await fetch('https://www.pionex.com/api/v1/market/ticker?symbol=PI_USDT');
    const data = await res.json();
    const price = data.data.close;
    console.log(`Pionex PI Price: ${price} USDT`);
    if (!price) {
      return callRandomApi();
    }
    return price;
  } catch (error : unknown) {
    const message = (error instanceof Error) ? error.message : String(error);
    console.error(`Pionex API Error: ${message}`);
    return callRandomApi()
}
}

async function getCoingeckoPiPrice() {
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=pi-network&vs_currencies=usdt');
    const data = await res.json();
    const price = data['pi-network'].usdt;
    if (!price) {
      return callRandomApi();
    }
    console.log(`CoinGecko PI Price: ${price} USDT`);
    return price;
  } catch (error: unknown) {
    const message = (error instanceof Error) ? error.message : String(error);
    console.error('CoinGecko API Error:', message);
    return callRandomApi();
  }
}

  
  function getRandomApiFunction(): () => Promise<string | null> {
    const apiFunctions = [ getOkxPrice, getGateioPrice, getMexcPrice,getCoingeckoPiPrice /*, getBitgetPrice */];
    const randomIndex = Math.floor(Math.random() * apiFunctions.length);
    return apiFunctions[randomIndex];
  }
  
  export async function callRandomApi(): Promise<string | null> {
    const randomApi = getRandomApiFunction();
    return await randomApi();
  }
  