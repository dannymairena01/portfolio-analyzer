'use client';

import { Holding } from '@/types';
import { Trash2 } from 'lucide-react';
import styles from './HoldingsTable.module.css';

interface HoldingsTableProps {
    holdings: Holding[];
    onRemove: (symbol: string) => void;
}

export default function HoldingsTable({ holdings, onRemove }: HoldingsTableProps) {
    if (holdings.length === 0) {
        return (
            <div className="card">
                <div className={styles.emptyState}>
                    <p className={styles.emptyText}>No holdings yet. Add your first stock to get started!</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`card ${styles.tableCard}`}>
            <h2 className={styles.title}>Holdings</h2>
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Symbol</th>
                            <th>Company</th>
                            <th className={styles.alignRight}>Shares</th>
                            <th className={styles.alignRight}>Price</th>
                            <th className={styles.alignRight}>Value</th>
                            <th className={styles.alignRight}>Gain/Loss</th>
                            <th className={styles.alignRight}>% of Portfolio</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {holdings.map((holding) => {
                            const isPositive = holding.gainLoss >= 0;
                            const portfolioTotal = holdings.reduce((sum, h) => sum + h.currentValue, 0);
                            const percentOfPortfolio = (holding.currentValue / portfolioTotal) * 100;

                            return (
                                <tr key={holding.symbol}>
                                    <td className={styles.symbol}>{holding.symbol}</td>
                                    <td className={styles.company}>{holding.name}</td>
                                    <td className={styles.alignRight}>{holding.shares}</td>
                                    <td className={styles.alignRight}>${holding.currentPrice.toFixed(2)}</td>
                                    <td className={styles.alignRight}>${holding.currentValue.toFixed(2)}</td>
                                    <td className={`${styles.alignRight} ${isPositive ? styles.positive : styles.negative}`}>
                                        {isPositive ? '+' : ''}${holding.gainLoss.toFixed(2)}
                                        <span className={styles.percentage}>
                                            ({isPositive ? '+' : ''}{holding.gainLossPercent.toFixed(2)}%)
                                        </span>
                                    </td>
                                    <td className={styles.alignRight}>{percentOfPortfolio.toFixed(1)}%</td>
                                    <td className={styles.alignCenter}>
                                        <button
                                            onClick={() => onRemove(holding.symbol)}
                                            className={styles.removeBtn}
                                            aria-label={`Remove ${holding.symbol}`}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
