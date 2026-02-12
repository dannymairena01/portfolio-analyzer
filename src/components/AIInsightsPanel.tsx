'use client';

import { AIInsight } from '@/types';
import { Sparkles, Loader2, RefreshCw, AlertCircle, Shield, TrendingUp, Target, Lightbulb } from 'lucide-react';
import styles from './AIInsightsPanel.module.css';

interface AIInsightsPanelProps {
    insights: AIInsight | null;
    loading: boolean;
    error: string | null;
    onRefresh: () => void;
    disabled: boolean;
}

export default function AIInsightsPanel({
    insights,
    loading,
    error,
    onRefresh,
    disabled,
}: AIInsightsPanelProps) {
    return (
        <div className={`card ${styles.insightsCard}`}>
            <div className={styles.header}>
                <h2 className={styles.title}>
                    <Sparkles size={24} className={styles.sparkle} />
                    AI-Powered Insights
                </h2>
                <button
                    onClick={onRefresh}
                    disabled={disabled || loading}
                    className={`btn btn-primary ${styles.refreshBtn}`}
                >
                    {loading ? (
                        <>
                            <Loader2 size={18} className="animate-spin" style={{ marginRight: '0.5rem' }} />
                            Analyzing...
                        </>
                    ) : (
                        <>
                            <RefreshCw size={18} style={{ marginRight: '0.5rem' }} />
                            Generate Insights
                        </>
                    )}
                </button>
            </div>

            {error && (
                <div className={styles.error}>
                    <AlertCircle size={20} />
                    <p>{error}</p>
                </div>
            )}

            {!insights && !loading && !error && (
                <div className={styles.placeholder}>
                    <Sparkles size={48} className={styles.placeholderIcon} />
                    <p>Click "Generate Insights" to get AI-powered analysis of your portfolio</p>
                </div>
            )}

            {loading && (
                <div className={styles.loading}>
                    <Loader2 size={48} className="animate-spin" />
                    <p>Analyzing your portfolio with AI...</p>
                </div>
            )}

            {insights && !loading && (
                <div className={styles.insights}>
                    <div className={styles.insightSection}>
                        <div className={styles.sectionHeader}>
                            <Target size={20} />
                            <h3>Portfolio Composition</h3>
                        </div>
                        <p>{insights.composition}</p>
                    </div>

                    <div className={styles.insightSection}>
                        <div className={styles.sectionHeader}>
                            <Shield size={20} />
                            <h3>Risk Assessment</h3>
                        </div>
                        <p>{insights.risk}</p>
                    </div>

                    <div className={styles.insightSection}>
                        <div className={styles.sectionHeader}>
                            <TrendingUp size={20} />
                            <h3>Performance Analysis</h3>
                        </div>
                        <p>{insights.performance}</p>
                    </div>

                    <div className={styles.insightSection}>
                        <div className={styles.sectionHeader}>
                            <Target size={20} />
                            <h3>Diversification</h3>
                        </div>
                        <p>{insights.diversification}</p>
                    </div>

                    <div className={`${styles.insightSection} ${styles.recommendations}`}>
                        <div className={styles.sectionHeader}>
                            <Lightbulb size={20} />
                            <h3>Recommendations</h3>
                        </div>
                        <p>{insights.recommendations}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
