// src/components/FilterSection.jsx
import React from 'react';
import { ALL_CATEGORIES } from '../utils/constants.js';

function FilterSection({ filterType, setFilterType, filterCategory, setFilterCategory, searchText, setSearchText }) {

    // Options for the Transaction Type dropdown
    const typeOptions = ['All', 'Income', 'Expense'];

    // Options for the Category dropdown
    const categoryOptions = ['All Categories', ...ALL_CATEGORIES];

    return (
        <div className="filter-section">
            <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="filter-select"
            >
                {typeOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>

            <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="filter-select"
            >
                {categoryOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>

            <input
                type="text"
                placeholder="Search notes..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="filter-search"
            />
        </div>
    );
}

export default FilterSection;