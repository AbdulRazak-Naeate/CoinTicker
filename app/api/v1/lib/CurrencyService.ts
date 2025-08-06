type ExchangeSource = 'okx' | 'bitget' | 'gateio';

interface ExchangeRate {
  rate: number;
  timestamp: number;
  source: ExchangeSource;
}

export class CurrencyService {
  private static instance: CurrencyService;
  private rateCache: Map<string, ExchangeRate> = new Map();
  private readonly cacheDuration = 60 * 1000; // 1 minute cache

  private constructor() {}

  static getInstance(): CurrencyService {
    if (!CurrencyService.instance) {
      CurrencyService.instance = new CurrencyService();
    }
    return CurrencyService.instance;
  }

  private getCacheKey(from: string, to: string, source: ExchangeSource): string {
    return `${from}-${to}-${source}`;
  }

  private async fetchFromOKX(from: string, to: string): Promise<ExchangeRate> {
    try {
      const response = await fetch(`https://www.okx.com/api/v5/market/ticker?instId=${from}-${to}`);
      const data = await response.json();
      return {
        rate: parseFloat(data.data[0].last),
        timestamp: Date.now(),
        source: 'okx'
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch rate from OKX: ${error.message}`);
      } else {
        throw new Error('Failed to fetch rate from OKX: Unknown error');
      }
    }
  }

  private async fetchFromBitget(from: string, to: string): Promise<ExchangeRate> {
    try {
      const response = await fetch(`https://api.bitget.com/api/spot/v1/market/ticker?symbol=${from}${to}`);
      const data = await response.json();
      return {
        rate: parseFloat(data.data.close),
        timestamp: Date.now(),
        source: 'bitget'
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch rate from Bitget: ${error.message}`);
      } else {
        throw new Error('Failed to fetch rate from Bitget: Unknown error');
      }
    }
  }

  private async fetchFromGateio(from: string, to: string): Promise<ExchangeRate> {
    try {
      const response = await fetch(`https://api.gateio.ws/api/v4/spot/tickers?currency_pair=${from}_${to}`);
      const data = await response.json();
      return {
        rate: parseFloat(data[0].last),
        timestamp: Date.now(),
        source: 'gateio'
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch rate from Gate.io: ${error.message}`);
      } else {
        throw new Error('Failed to fetch rate from Gate.io: Unknown error');
      }
    }
  }

  private isCacheValid(rate: ExchangeRate): boolean {
    return Date.now() - rate.timestamp < this.cacheDuration;
  }

  async getRate(from: string, to: string, source: ExchangeSource = 'okx'): Promise<number> {
    const cacheKey = this.getCacheKey(from, to, source);
    const cachedRate = this.rateCache.get(cacheKey);

    if (cachedRate && this.isCacheValid(cachedRate)) {
      return cachedRate.rate;
    }

    let rate: ExchangeRate;
    switch (source) {
      case 'okx':
        rate = await this.fetchFromOKX(from, to);
        break;
      case 'bitget':
        rate = await this.fetchFromBitget(from, to);
        break;
      case 'gateio':
        rate = await this.fetchFromGateio(from, to);
        break;
      default:
        throw new Error('Unsupported exchange source');
    }

    this.rateCache.set(cacheKey, rate);
    return rate.rate;
  }

  async convert(amount: number, from: string, to: string, source: ExchangeSource = 'okx'): Promise<number> {
    const rate = await this.getRate(from, to, source);
    return amount * rate;
  }

  async getBestRate(from: string, to: string): Promise<ExchangeRate> {
    const rates = await Promise.all([
      this.fetchFromOKX(from, to).catch(() => null),
      this.fetchFromBitget(from, to).catch(() => null),
      this.fetchFromGateio(from, to).catch(() => null)
    ]);

    const validRates = rates.filter(rate => rate !== null);
    if (validRates.length === 0) {
      throw new Error('Unable to fetch rates from any source');
    }

    return validRates.reduce((best, current) => 
      !best || current.rate > best.rate ? current : best
    );
  }
}