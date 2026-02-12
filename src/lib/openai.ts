import OpenAI from 'openai';
import { Portfolio, AIInsight } from '@/types';

const apiKey = process.env.OPENAI_API_KEY || '';

export async function generatePortfolioInsights(portfolio: Portfolio): Promise<AIInsight> {
    if (!apiKey) {
        throw new Error('OpenAI API key not configured');
    }

    const openai = new OpenAI({ apiKey });

    const prompt = `You are a financial analyst. Analyze the following investment portfolio and provide insights.

Portfolio Summary:
- Total Value: $${portfolio.totalValue.toFixed(2)}
- Total Cost: $${portfolio.totalCost.toFixed(2)}
- Total Gain/Loss: $${portfolio.totalGainLoss.toFixed(2)} (${portfolio.totalGainLossPercent.toFixed(2)}%)
- Number of Holdings: ${portfolio.holdings.length}

Holdings:
${portfolio.holdings.map(h => `- ${h.symbol} (${h.name}): ${h.shares} shares @ $${h.currentPrice.toFixed(2)}, Value: $${h.currentValue.toFixed(2)}, Gain/Loss: $${h.gainLoss.toFixed(2)} (${h.gainLossPercent.toFixed(2)}%)`).join('\n')}

Provide a comprehensive analysis in the following format:

**Portfolio Composition:**
[Analyze the overall composition, concentration, and allocation]

**Risk Assessment:**
[Evaluate the risk level, volatility exposure, and potential concerns]

**Performance Analysis:**
[Review returns, best/worst performers, and overall performance trends]

**Diversification:**
[Assess sector diversification, geographic exposure if applicable, and concentration risks]

**Recommendations:**
[Provide 3-5 specific, actionable recommendations for improving the portfolio]

Keep each section concise but insightful (2-3 sentences per section). Use professional financial terminology.`;

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: 'You are a professional financial analyst providing portfolio insights.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const text = completion.choices[0].message.content || '';

        // Parse the response into sections
        const sections = {
            composition: extractSection(text, 'Portfolio Composition'),
            risk: extractSection(text, 'Risk Assessment'),
            performance: extractSection(text, 'Performance Analysis'),
            diversification: extractSection(text, 'Diversification'),
            recommendations: extractSection(text, 'Recommendations'),
        };

        return sections;
    } catch (error) {
        console.error('Error generating AI insights:', error);
        throw error;
    }
}

function extractSection(text: string, sectionName: string): string {
    const regex = new RegExp(`\\*\\*${sectionName}:?\\*\\*\\s*([\\s\\S]*?)(?=\\*\\*|$)`, 'i');
    const match = text.match(regex);
    return match ? match[1].trim() : 'Analysis not available';
}
