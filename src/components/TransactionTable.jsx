// src/components/TransactionTable.jsx
import React from 'react';
import FilterSection from './FilterSection.jsx';

// Sub-component for a single row
const TransactionRow = ({ transaction, deleteTransaction, startEditTransaction, formatCurrency }) => {

    const typeClass = transaction.type.toLowerCase();
    const formattedDate = new Date(transaction.date).toISOString().split('T')[0];

    return (
        <tr className="transaction-row">
            <td>{formattedDate}</td>
            <td>
                <span className={`transaction-type-badge ${typeClass}`}>
                    {transaction.type}
                </span>
            </td>
            <td>{transaction.category}</td>
            <td>{transaction.note}</td>
            <td className={`transaction-amount ${typeClass}`}>
                {formatCurrency(transaction.type === 'Income' ? transaction.amount : -transaction.amount)}
            </td>
            <td className="transaction-actions">
                <button
                    className="btn btn-action btn-edit"
                    onClick={() => startEditTransaction(transaction.id)} // <-- EDIT CLICK HANDLER
                >
                    Edit
                </button>
                <button
                    className="btn btn-action btn-delete"
                    onClick={() => deleteTransaction(transaction.id)}
                >
                    Delete
                </button>
            </td>
        </tr>
    );
};


function TransactionTable({ transactions, deleteTransaction, startEditTransaction, formatCurrency, filterProps }) {

    // Note: 'transactions' array passed here is already filtered!

    // Sort transactions by date (newest first)
    const sortedTransactions = [...transactions].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );

    return (
        <div className="transaction-table-container">
            <FilterSection {...filterProps} />

            {sortedTransactions.length === 0 ? (
                <p className="no-transactions">
                    No transactions match your filters.
                </p>
            ) : (
                <table className="transaction-table">
                    <thead>
                        <tr>
                            <th>DATE</th>
                            <th>TYPE</th>
                            <th>CATEGORY</th>
                            <th>NOTE</th>
                            <th>AMOUNT</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedTransactions.map(t => (
                            <TransactionRow
                                key={t.id}
                                transaction={t}
                                deleteTransaction={deleteTransaction}
                                startEditTransaction={startEditTransaction} // <-- PASS NEW PROP
                                formatCurrency={formatCurrency}
                            />
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default TransactionTable;