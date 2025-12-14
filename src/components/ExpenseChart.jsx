// src/components/ExpenseChart.jsx
import React from 'react';

const ExpenseChart = ({ chartData }) => {

    if (chartData.length === 0) {
        return <p className="chart-info">No expenses recorded yet to show the chart.</p>;
    }

    // Function to format currency
    const formatCurrency = (amount) => `₹${Math.abs(amount).toLocaleString('en-IN')}`;

    return (
        <div className="expense-chart-container">
            {chartData.map(data => (
                <div key={data.category} className="chart-bar-item">
                    <div className="bar-label">
                        <span className="category-name">{data.category}</span>
                        <span className="category-amount">{formatCurrency(data.amount)}</span>
                    </div>
                    <div className="bar-wrapper">
                        {/* Use the percentage to set the width of the bar */}
                        <div
                            className="chart-bar"
                            style={{ width: `${data.percentage}%` }}
                        >
                            <span className="percentage-value">{data.percentage}%</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ExpenseChart;