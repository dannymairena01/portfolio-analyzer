'use client';

import { useState } from 'react';
import { Holding, Portfolio, AIInsight, Stock } from '@/types';
import AddHoldingForm from '@/components/AddHoldingForm';
import PortfolioSummary from '@/components/PortfolioSummary';
import HoldingsTable from '@/components/HoldingsTable';
import AllocationChart from '@/components/AllocationChart';
import AIInsightsPanel from '@/components/AIInsightsPanel';
import { BarChart3 } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<AIInsight | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [insightsError, setInsightsError] = useState<string | null>(null);

  const calculatePortfolio = (holdings: Holding[]): Portfolio => {
    const totalValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
    const totalCost = holdings.reduce((sum, h) => sum + h.totalCost, 0);
    const totalGainLoss = totalValue - totalCost;
    const totalGainLossPercent = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0;

    return {
      holdings,
      totalValue,
      totalCost,
      totalGainLoss,
      totalGainLossPercent,
    };
  };

  const handleAddHolding = async (symbol: string, shares: number, costBasis: number) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/stock/${symbol}`);
      if (!response.ok) {
        throw new Error('Failed to fetch stock data');
      }

      const stock: Stock = await response.json();

      const currentValue = stock.price * shares;
      const totalCost = costBasis * shares;
      const gainLoss = currentValue - totalCost;
      const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

      const newHolding: Holding = {
        symbol: stock.symbol,
        name: stock.name,
        shares,
        costBasis,
        currentPrice: stock.price,
        currentValue,
        totalCost,
        gainLoss,
        gainLossPercent,
      };

      setHoldings([...holdings, newHolding]);

      // Clear previous insights when portfolio changes
      setInsights(null);
    } catch (error) {
      console.error('Error adding holding:', error);
      alert('Failed to add holding. Please check the symbol and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveHolding = (symbol: string) => {
    setHoldings(holdings.filter(h => h.symbol !== symbol));
    setInsights(null);
  };

  const handleGenerateInsights = async () => {
    if (holdings.length === 0) {
      setInsightsError('Add some holdings first to generate insights');
      return;
    }

    setInsightsLoading(true);
    setInsightsError(null);

    try {
      const portfolio = calculatePortfolio(holdings);

      const response = await fetch('/api/portfolio/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(portfolio),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate insights');
      }

      const aiInsights: AIInsight = await response.json();
      setInsights(aiInsights);
    } catch (error: any) {
      console.error('Error generating insights:', error);
      setInsightsError(error.message || 'Failed to generate AI insights');
    } finally {
      setInsightsLoading(false);
    }
  };

  const portfolio = calculatePortfolio(holdings);

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.logo}>
              <BarChart3 size={40} />
            </div>
            <div>
              <h1 className={styles.headerTitle}>Portfolio Analyzer</h1>
              <p className={styles.headerSubtitle}>Track your investments with AI-powered insights</p>
            </div>
          </div>
        </header>

        <main className={styles.main}>
          <AddHoldingForm onAdd={handleAddHolding} loading={loading} />

          {holdings.length > 0 && (
            <div className="animate-fade-in">
              <PortfolioSummary portfolio={portfolio} />

              <div className={styles.grid}>
                <div className={styles.gridLeft}>
                  <HoldingsTable holdings={holdings} onRemove={handleRemoveHolding} />
                </div>
                <div className={styles.gridRight}>
                  <AllocationChart holdings={holdings} />
                </div>
              </div>

              <AIInsightsPanel
                insights={insights}
                loading={insightsLoading}
                error={insightsError}
                onRefresh={handleGenerateInsights}
                disabled={holdings.length === 0}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
