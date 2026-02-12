import { Stock, StockAPIResponse, CompanyOverview } from '@/types';

const API_KEY = process.env.ALPHA_VANTAGE_API_KEY || 'demo';
const BASE_URL = 'https://www.alphavantage.co/query';

// Simple cache to avoid hitting rate limits
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 60000; // 1 minute

export async function getStockQuote(symbol: string): Promise<Stock> {
    const cacheKey = `quote_${symbol}`;
    const cached = cache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return cached.data;
    }

    const url = `${BASE_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;

    try {
        const response = await fetch(url);
        const data: StockAPIResponse = await response.json();

        // Check for demo API key restriction
        if ('Information' in data || 'Note' in data) {
            throw new Error('Alpha Vantage API key required. The demo key is restricted. Please get your free API key at https://www.alphavantage.co/support/#api-key');
        }

        if (!data['Global Quote'] || Object.keys(data['Global Quote']).length === 0) {
            throw new Error('Invalid symbol or API limit reached');
        }

        const quote = data['Global Quote'];

        const stock: Stock = {
            symbol: quote['01. symbol'],
            name: symbol, // Will be updated with company name from overview
            price: parseFloat(quote['05. price']),
            change: parseFloat(quote['09. change']),
            changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
            volume: parseInt(quote['06. volume']),
        };

        cache.set(cacheKey, { data: stock, timestamp: Date.now() });
        return stock;
    } catch (error) {
        console.error('Error fetching stock quote:', error);
        throw error;
    }
}

export async function getCompanyOverview(symbol: string): Promise<CompanyOverview | null> {
    const cacheKey = `overview_${symbol}`;
    const cached = cache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return cached.data;
    }

    const url = `${BASE_URL}?function=OVERVIEW&symbol=${symbol}&apikey=${API_KEY}`;

    try {
        const response = await fetch(url);
        const data: CompanyOverview = await response.json();

        if (!data.Symbol) {
            return null;
        }

        cache.set(cacheKey, { data, timestamp: Date.now() });
        return data;
    } catch (error) {
        console.error('Error fetching company overview:', error);
        return null;
    }
}

export async function getStockData(symbol: string): Promise<Stock> {
    const quote = await getStockQuote(symbol);
    const overview = await getCompanyOverview(symbol);

    if (overview) {
        quote.name = overview.Name;
        quote.marketCap = overview.MarketCapitalization;
        quote.peRatio = overview.PERatio;
        quote.week52High = parseFloat(overview['52WeekHigh']);
        quote.week52Low = parseFloat(overview['52WeekLow']);
    }

    return quote;
}
