export interface TickerResponse {
    currency: string;
    amount: number;
    amountToPi: number;
    'Pi-USD': number;
    'USD-GHS'?: number;
}
export declare function getPiTicker(apiKey: string, currency: string, amount: number, baseUrl?: string): Promise<TickerResponse>;
