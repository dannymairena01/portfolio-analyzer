'use client';

import { Portfolio } from '@/types';
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';
import styles from './PortfolioSummary.module.css';

interface PortfolioSummaryProps {
    portfolio: Portfolio;
}

export default function PortfolioSummary({ portfolio }: PortfolioSummaryProps) {
    const isPositive = portfolio.totalGainLoss >= 0;
    const topPerformer = portfolio.holdings.length > 0
        ? portfolio.holdings.reduce((prev, current) =>
            current.gainLossPercent > prev.gainLossPercent ? current : prev
        )
        : null;

    return (
        <div className={styles.grid}>
            <div className={`card ${styles.summaryCard}`}>
                <div className={styles.cardIcon}>
                    <DollarSign size={24} />
                </div>
                <div className={styles.cardContent}>
                    <p className={styles.cardLabel}>Total Value</p>
                    <p className={styles.cardValue}>${portfolio.totalValue.toFixed(2)}</p>
                </div>
            </div>

            <div className={`card ${styles.summaryCard}`}>
                <div className={`${styles.cardIcon} ${isPositive ? styles.iconPositive : styles.iconNegative}`}>
                    {isPositive ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                </div>
                <div className={styles.cardContent}>
                    <p className={styles.cardLabel}>Total Gain/Loss</p>
                    <p className={`${styles.cardValue} ${isPositive ? styles.positive : styles.negative}`}>
                        {isPositive ? '+' : ''}${portfolio.totalGainLoss.toFixed(2)}
                        <span className={styles.percentage}>
                            ({isPositive ? '+' : ''}{portfolio.totalGainLossPercent.toFixed(2)}%)
                        </span>
                    </p>
                </div>
            </div>

            <div className={`card ${styles.summaryCard}`}>
                <div className={styles.cardIcon}>
                    <Package size={24} />
                </div>
                <div className={styles.cardContent}>
                    <p className={styles.cardLabel}>Holdings</p>
                    <p className={styles.cardValue}>{portfolio.holdings.length}</p>
                </div>
            </div>

            {topPerformer && (
                <div className={`card ${styles.summaryCard}`}>
                    <div className={`${styles.cardIcon} ${styles.iconSuccess}`}>
                        <TrendingUp size={24} />
                    </div>
                    <div className={styles.cardContent}>
                        <p className={styles.cardLabel}>Top Performer</p>
                        <p className={styles.cardValue}>
                            {topPerformer.symbol}
                            <span className={styles.percentage}>
                                +{topPerformer.gainLossPercent.toFixed(2)}%
                            </span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
