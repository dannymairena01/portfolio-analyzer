import { NextRequest, NextResponse } from 'next/server';
import { generatePortfolioInsights } from '@/lib/openai';
import { Portfolio } from '@/types';

export async function POST(request: NextRequest) {
    try {
        const portfolio: Portfolio = await request.json();

        if (!portfolio || !portfolio.holdings || portfolio.holdings.length === 0) {
            return NextResponse.json(
                { error: 'Portfolio data is required' },
                { status: 400 }
            );
        }

        const insights = await generatePortfolioInsights(portfolio);
        return NextResponse.json(insights);
    } catch (error: any) {
        console.error('Error in portfolio analyze API route:', error);
        return NextResponse.json(
            {
                error: error.message || 'Failed to generate AI insights. Please check your API key configuration.'
            },
            { status: 500 }
        );
    }
}
