export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: string;
  peRatio?: string;
  week52High?: number;
  week52Low?: number;
}

export interface Holding {
  symbol: string;
  name: string;
  shares: number;
  costBasis: number; // Price per share when purchased
  currentPrice: number;
  currentValue: number; // shares * currentPrice
  totalCost: number; // shares * costBasis
  gainLoss: number; // currentValue - totalCost
  gainLossPercent: number;
}

export interface Portfolio {
  holdings: Holding[];
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
}

export interface AIInsight {
  composition: string;
  risk: string;
  performance: string;
  recommendations: string;
  diversification: string;
}

export interface StockAPIResponse {
  'Global Quote': {
    '01. symbol': string;
    '02. open': string;
    '03. high': string;
    '04. low': string;
    '05. price': string;
    '06. volume': string;
    '07. latest trading day': string;
    '08. previous close': string;
    '09. change': string;
    '10. change percent': string;
  };
}

export interface CompanyOverview {
  Symbol: string;
  Name: string;
  MarketCapitalization: string;
  PERatio: string;
  '52WeekHigh': string;
  '52WeekLow': string;
  Sector: string;
  Industry: string;
}
