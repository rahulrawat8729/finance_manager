// src/App.jsx
import React from 'react';
import TransactionForm from './components/TransactionForm.jsx'; // <-- CORRECTED IMPORT
import TransactionTable from './components/TransactionTable.jsx';
import ExpenseChart from './components/ExpenseChart.jsx';
import { useFinanceData } from './hooks/useFinanceData.jsx';

function App() {
  const {
    summary, transactions,
    // UPDATED/NEW HOOK EXPORTS:
    saveTransaction, deleteTransaction,
    startEditTransaction, cancelEditTransaction, editingTransaction,
    clearAllData, loadDemoData,
    filterType, setFilterType,
    filterCategory, setFilterCategory,
    searchText, setSearchText,
    expenseChartData,
  } = useFinanceData();

  // Bundle filter props for easy passing to TransactionTable
  const filterProps = {
    filterType, setFilterType,
    filterCategory, setFilterCategory,
    searchText, setSearchText,
  };

  const formatCurrency = (amount) => {
    const sign = amount >= 0 ? '+' : '';
    return `${sign}₹${Math.abs(amount).toLocaleString('en-IN')}`;
  };

  return (
    <div className="finance-manager-app">
      <header className="app-header">
        <div>
            <h1>Finance Manager</h1>
            <p>Track income & expenses — React only, JSX-only, no backend.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={loadDemoData}>Load demo</button>
          <button className="btn btn-secondary" onClick={clearAllData}>Clear data</button>
        </div>
      </header>

      <main className="app-main">
        <section className="top-section">
          {/* Transaction Form */}
          <div className="card add-transaction-card">
              <TransactionForm
                  saveTransaction={saveTransaction}
                  editingTransaction={editingTransaction}
                  cancelEditTransaction={cancelEditTransaction}
              />
          </div>

          {/* Summary Dashboard and Chart Area */}
          <div className="dashboard-area">
             <div className="summary-section">
                 <div className="card summary-card income-card">
                    <h4>Total Income</h4>
                    <span className="amount income-amount">{formatCurrency(summary.totalIncome)}</span>
                    <p className="status">+ inflow</p>
                 </div>
                 <div className="card summary-card expense-card">
                    <h4>Total Expense</h4>
                    <span className="amount expense-amount">{formatCurrency(-summary.totalExpense)}</span>
                    <p className="status">- outflow</p>
                 </div>
                 <div className="card summary-card balance-card">
                    <h4>Balance</h4>
                    <span className="amount balance-amount">{formatCurrency(summary.balance)}</span>
                    <p className="status">{summary.balance >= 0 ? 'available' : 'overdrawn'}</p>
                 </div>
             </div>

             <div className="card chart-card" style={{ marginTop: '20px' }}>
                <h3>Top Expense Categories</h3>
                <ExpenseChart chartData={expenseChartData} />
             </div>
          </div>
        </section>

        {/* Transactions List Section */}
        <section className="transactions-section">
          <h2>Transactions</h2>
          <div className="card transactions-list-card">
            <TransactionTable
                transactions={transactions}
                deleteTransaction={deleteTransaction}
                startEditTransaction={startEditTransaction} // <-- PASS NEW PROP
                formatCurrency={formatCurrency}
                filterProps={filterProps}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;