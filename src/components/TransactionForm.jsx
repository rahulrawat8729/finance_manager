// src/components/TransactionForm.jsx
import React, { useState, useEffect } from 'react';
import { initialTransaction, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../utils/constants.js';

function TransactionForm({ saveTransaction, editingTransaction, cancelEditTransaction }) {
    // State to hold the current form data
    const [formData, setFormData] = useState(initialTransaction);

    // EFFECT: Load data when entering edit mode or reset when exiting
    useEffect(() => {
        if (editingTransaction) {
            // Set data for editing
            setFormData({
                ...editingTransaction,
                amount: String(editingTransaction.amount)
            });
        } else {
            // Reset to initial state
            setFormData(initialTransaction);
        }
    }, [editingTransaction]);

    const categories = formData.type === 'Income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleTypeToggle = (type) => {
        // Prevent type change while editing an existing transaction
        if (editingTransaction) return;

        setFormData(prevData => ({
            ...prevData,
            type: type,
            category: '', // Reset category when type changes
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.amount || !formData.category || !formData.date) {
            alert('Please fill in Amount, Category, and Date.');
            return;
        }

        saveTransaction(formData);

        // Form resets automatically via the useEffect hook when editingTransaction is set to null
        // No manual reset needed here for ADD mode if done in useEffect:
        // if (!editingTransaction) { setFormData(initialTransaction); }
    };

    // Determine button text and header based on mode
    const isEditing = !!editingTransaction;
    const headerText = isEditing ? 'Edit Transaction' : 'Add Transaction';
    const buttonText = isEditing ? 'Save Changes' : 'Add Transaction';

    return (
        <div className="add-transaction-card-content">
            <h3>{headerText}</h3>
            <form onSubmit={handleSubmit} className="transaction-form">

                {/* 1. Type Toggle (Disabled during edit) */}
                <div className="form-group">
                    <label>Type</label>
                    <div className="type-toggle">
                        <button
                            type="button"
                            className={`btn ${formData.type === 'Income' ? 'active income' : ''}`}
                            onClick={() => handleTypeToggle('Income')}
                            disabled={isEditing}
                        >
                            Income
                        </button>
                        <button
                            type="button"
                            className={`btn ${formData.type === 'Expense' ? 'active expense' : ''}`}
                            onClick={() => handleTypeToggle('Expense')}
                            disabled={isEditing}
                        >
                            Expense
                        </button>
                    </div>
                </div>

                {/* 2. Amount Input */}
                <div className="form-group">
                    <label htmlFor="amount">Amount (INR)</label>
                    <input
                        type="number"
                        id="amount"
                        name="amount"
                        placeholder="e.g. 500"
                        value={formData.amount}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* 3. Category Dropdown */}
                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>Select Category</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                {/* 4. Date Input */}
                <div className="form-group">
                    <label htmlFor="date">Date</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* 5. Note/Description Input */}
                <div className="form-group full-width">
                    <label htmlFor="note">Note / Description</label>
                    <input
                        type="text"
                        id="note"
                        name="note"
                        placeholder="e.g. Grocery shopping"
                        value={formData.note}
                        onChange={handleChange}
                    />
                </div>

                {/* Submit/Save Button */}
                <button type="submit" className={`btn btn-primary ${isEditing ? 'edit-mode' : ''} full-width`}>
                    {buttonText}
                </button>

                {/* Cancel Button (Only visible during edit) */}
                {isEditing && (
                    <button
                        type="button"
                        className="btn btn-secondary cancel-edit-btn full-width"
                        onClick={cancelEditTransaction}
                    >
                        Cancel Edit
                    </button>
                )}
            </form>
        </div>
    );
}

export default TransactionForm;