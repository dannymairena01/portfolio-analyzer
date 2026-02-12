import { NextRequest, NextResponse } from 'next/server';
import { getStockData } from '@/lib/alphaVantage';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ symbol: string }> }
) {
    try {
        const { symbol } = await params;

        if (!symbol) {
            return NextResponse.json(
                { error: 'Symbol parameter is required' },
                { status: 400 }
            );
        }

        const stockData = await getStockData(symbol.toUpperCase());
        return NextResponse.json(stockData);
    } catch (error) {
        console.error('Error in stock API route:', error);

        // Check if it's a demo key restriction error
        const errorMessage = error instanceof Error ? error.message : String(error);
        if (errorMessage.includes('demo') || errorMessage.includes('API key')) {
            return NextResponse.json(
                { error: 'Please add your free Alpha Vantage API key to .env.local. Get one at: https://www.alphavantage.co/support/#api-key' },
                { status: 401 }
            );
        }

        return NextResponse.json(
            { error: 'Failed to fetch stock data. Please check the symbol or try again later.' },
            { status: 500 }
        );
    }
}
