'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import styles from './AddHoldingForm.module.css';

interface AddHoldingFormProps {
    onAdd: (symbol: string, shares: number, costBasis: number) => void;
    loading: boolean;
}

export default function AddHoldingForm({ onAdd, loading }: AddHoldingFormProps) {
    const [symbol, setSymbol] = useState('');
    const [shares, setShares] = useState('');
    const [costBasis, setCostBasis] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!symbol || !shares || !costBasis) return;

        onAdd(symbol.toUpperCase(), parseFloat(shares), parseFloat(costBasis));

        // Reset form
        setSymbol('');
        setShares('');
        setCostBasis('');
    };

    return (
        <div className={styles.formCard}>
            <h2 className={styles.title}>Add Holdings</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label className="label" htmlFor="symbol">Stock Symbol</label>
                    <input
                        id="symbol"
                        type="text"
                        className="input"
                        placeholder="e.g., AAPL"
                        value={symbol}
                        onChange={(e) => setSymbol(e.target.value)}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label className="label" htmlFor="shares">Shares</label>
                    <input
                        id="shares"
                        type="number"
                        step="0.01"
                        className="input"
                        placeholder="e.g., 10"
                        value={shares}
                        onChange={(e) => setShares(e.target.value)}
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label className="label" htmlFor="costBasis">Purchase Price</label>
                    <input
                        id="costBasis"
                        type="number"
                        step="0.01"
                        className="input"
                        placeholder="e.g., 150.00"
                        value={costBasis}
                        onChange={(e) => setCostBasis(e.target.value)}
                        disabled={loading}
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading || !symbol || !shares || !costBasis}
                >
                    <Plus size={18} style={{ marginRight: '0.5rem' }} />
                    Add Holding
                </button>
            </form>
        </div>
    );
}
