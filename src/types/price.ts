export interface RawPriceMessage  {
  type: 'initial';
  prices: Record<string, number>
}

export interface PriceUpdateMessage {
    type: 'marketUpdate',
    marketUpdates: Record<string, PricePoint>;
}
export interface TickerSnapshot{
    ticker: string;
    lastPrice: number;
    changePct?: number;
    updatedAt: Date
}

export interface PricePoint {
    price: number;
    timestamp: Date
}

export type TickerHistory = Record<string, PricePoint[]>;