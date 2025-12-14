// src/hooks/useFinanceData.jsx
import { useState, useEffect, useMemo } from 'react';
import { initialTransaction, DEMO_TRANSACTIONS } from '../utils/constants.js';

const LOCAL_STORAGE_KEY = 'financeManagerTransactions';

export const useFinanceData = () => {
    // 1. STATE: Core Transaction State
    const [transactions, setTransactions] = useState(() => {
        try {
            const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
            return storedData ? JSON.parse(storedData) : [];
        } catch (error) {
            console.error("Error loading data from local storage", error);
            return [];
        }
    });

    // 2. STATE: Filter & Edit States
    const [filterType, setFilterType] = useState('All');
    const [filterCategory, setFilterCategory] = useState('All Categories');
    const [searchText, setSearchText] = useState('');
    const [editingTransaction, setEditingTransaction] = useState(null); // Tracks the transaction being edited

    // 3. EFFECT: Save transactions to localStorage
    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(transactions));
        } catch (error) {
            console.error("Error saving data to local storage", error);
        }
    }, [transactions]);


    // 4. UTILITY FUNCTIONS
    const clearAllData = () => {
        if (window.confirm("Are you sure you want to clear ALL transaction data? This cannot be undone.")) {
            setTransactions([]);
            setEditingTransaction(null); // Reset edit state
            setFilterType('All'); // Reset filters
            setFilterCategory('All Categories');
            setSearchText('');
        }
    };

    const loadDemoData = () => {
        if (window.confirm("This will overwrite your current data with demo transactions. Continue?")) {
            const demoWithNewIds = DEMO_TRANSACTIONS.map(t => ({
                ...t,
                id: Date.now() + Math.random(),
                amount: parseFloat(t.amount)
            }));
            setTransactions(demoWithNewIds);
            setEditingTransaction(null); // Reset edit state
        }
    };


    // 5. DERIVED STATE: Filtered Transactions (Memoized for efficiency)
    const filteredTransactions = useMemo(() => {
        return transactions.filter(t => {
            if (filterType !== 'All' && t.type !== filterType) {
                return false;
            }
            if (filterCategory !== 'All Categories' && t.category !== filterCategory) {
                return false;
            }
            if (searchText) {
                return t.note.toLowerCase().includes(searchText.toLowerCase());
            }
            return true;
        });
    }, [transactions, filterType, filterCategory, searchText]);


    // 6. CORE LOGIC: CRUD functions

    // Function to handle both Add and Edit
    const saveTransaction = (transaction) => {
        if (transaction.id) {
            // EDIT mode
            setTransactions(prevTransactions =>
                prevTransactions.map(t =>
                    t.id === transaction.id ?
                    { ...transaction, amount: parseFloat(transaction.amount) } : t
                )
            );
            setEditingTransaction(null); // Exit edit mode
        } else {
            // ADD mode
            setTransactions(prevTransactions => [
                {
                    ...transaction,
                    id: Date.now(),
                    amount: parseFloat(transaction.amount)
                },
                ...prevTransactions,
            ]);
        }
    };

    const deleteTransaction = (id) => {
        setTransactions(prevTransactions => prevTransactions.filter(t => t.id !== id));
        if (editingTransaction && editingTransaction.id === id) {
            setEditingTransaction(null);
        }
    };

    const startEditTransaction = (id) => {
        const transactionToEdit = transactions.find(t => t.id === id);
        if (transactionToEdit) {
            setEditingTransaction(transactionToEdit);
        }
    };

    const cancelEditTransaction = () => {
        setEditingTransaction(null);
    };


    // 7. DERIVED STATE: Expense Chart Data
    const expenseChartData = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'Expense');
        const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

        if (totalExpense === 0) return [];

        const categoryMap = {};
        expenses.forEach(t => {
            categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
        });

        const chartData = Object.keys(categoryMap).map(category => ({
            category,
            amount: categoryMap[category],
            percentage: ((categoryMap[category] / totalExpense) * 100).toFixed(1)
        }));

        return chartData.sort((a, b) => b.amount - a.amount);
    }, [transactions]);


    // 8. DERIVED STATE: Summary Calculations
    const calculateSummary = () => {
        const income = transactions
            .filter(t => t.type === 'Income')
            .reduce((sum, t) => sum + t.amount, 0);

        const expense = transactions
            .filter(t => t.type === 'Expense')
            .reduce((sum, t) => sum + t.amount, 0);

        return {
            totalIncome: income,
            totalExpense: expense,
            balance: income - expense
        };
    }

    return {
        transactions: filteredTransactions,
        summary: calculateSummary(),
        expenseChartData,
        saveTransaction,
        deleteTransaction,
        clearAllData,
        loadDemoData,
        editingTransaction,
        startEditTransaction,
        cancelEditTransaction,
        filterType, setFilterType,
        filterCategory, setFilterCategory,
        searchText, setSearchText,
    };
};