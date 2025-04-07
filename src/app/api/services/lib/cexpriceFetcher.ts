// lib/cexPriceFetcher.ts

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
      return price || null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('OKX API Error:', error.message);
      return null;
    }
  }
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async function getBitgetPrice(): Promise<string | null> {
    try {
      const res = await fetch('https://api.bitget.com/api/v2/market/ticker?symbol=PI-USDT');
      const json: BitgetApiResponse = await res.json();
      const price = json.data?.close;
      console.log(`Bitget PI Price: ${price} USDT`);
      return price || null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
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
      return price || null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('Gate.io API Error:', error.message);
      console.log('Trying again with next CEX');
      return callRandomApi();
    }
  }
  
  function getRandomApiFunction(): () => Promise<string | null> {
    const apiFunctions = [getOkxPrice, getGateioPrice /*, getBitgetPrice */];
    const randomIndex = Math.floor(Math.random() * apiFunctions.length);
    return apiFunctions[randomIndex];
  }
  
  export async function callRandomApi(): Promise<string | null> {
    const randomApi = getRandomApiFunction();
    return await randomApi();
  }
  