// src/utils/constants.js

// Defines the data structure for a single transaction
export const initialTransaction = {
    id: null,
    type: 'Expense', // 'Income' or 'Expense'
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
    note: '',
};

// Available categories for Income and Expense dropdowns
export const INCOME_CATEGORIES = [
    'Salary',
    'Freelance',
    'Investment',
    'Gift',
    'Other Income'
];

export const EXPENSE_CATEGORIES = [
    'Food',
    'Bills',
    'Transport',
    'Rent',
    'Shopping',
    'Entertainment',
    'Travel',
    'Other Expense'
];

// Helper to get all categories
export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];


// DEMO DATA
const today = new Date().toISOString().split('T')[0];
const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

export const DEMO_TRANSACTIONS = [
    { id: 1, type: 'Income', amount: 50000, category: 'Salary', date: weekAgo, note: 'Monthly Paycheck' },
    { id: 2, type: 'Expense', amount: 8000, category: 'Rent', date: threeDaysAgo, note: 'Monthly rent payment' },
    { id: 3, type: 'Expense', amount: 550, category: 'Food', date: today, note: 'Dinner at restaurant' },
    { id: 4, type: 'Expense', amount: 1200, category: 'Bills', date: today, note: 'Electricity bill' },
    { id: 5, type: 'Expense', amount: 300, category: 'Transport', date: today, note: 'Metro fare' },
    { id: 6, type: 'Income', amount: 5000, category: 'Freelance', date: threeDaysAgo, note: 'Client payment' },
    { id: 7, type: 'Expense', amount: 1500, category: 'Shopping', date: threeDaysAgo, note: 'New T-shirt' },
    { id: 8, type: 'Expense', amount: 500, category: 'Food', date: threeDaysAgo, note: 'Groceries' },
];