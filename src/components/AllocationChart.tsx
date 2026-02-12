'use client';

import { Holding } from '@/types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import styles from './AllocationChart.module.css';

interface AllocationChartProps {
    holdings: Holding[];
}

const COLORS = [
    '#6366f1',
    '#8b5cf6',
    '#3b82f6',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#ec4899',
    '#14b8a6',
];

export default function AllocationChart({ holdings }: AllocationChartProps) {
    if (holdings.length === 0) {
        return null;
    }

    const data = holdings.map((holding) => ({
        name: holding.symbol,
        value: holding.currentValue,
    }));

    return (
        <div className={`card ${styles.chartCard}`}>
            <h2 className={styles.title}>Portfolio Allocation</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: number | undefined) => `$${(value || 0).toFixed(2)}`}
                        contentStyle={{
                            background: 'var(--bg-tertiary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '8px',
                            color: 'var(--text-primary)',
                        }}
                    />
                    <Legend
                        wrapperStyle={{
                            color: 'var(--text-secondary)',
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
