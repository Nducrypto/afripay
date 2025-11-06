# 💰 Transaction Dashboard

A modern, responsive React TypeScript application for managing financial transactions with advanced export capabilities.

React
TypeScript
Tailwind

## ✨ Dependencies

- xlsx
- tailwindcss

## ✨ Features

- **📊 Transaction Management** - Add, view, and filter transactions by type
- **💰 Real-time Summary** - Automatic calculation of inflow, outflow, and net balance
- **💾 Data Persistence** - Automatic saving to browser's localStorage
- **📤 Export Functionality** - Download transactions as CSV or Excel files
- **📱 Responsive Design** - Optimized for both desktop and mobile devices
- **🔒 Type Safety** - Full TypeScript implementation with strict typing

## ✨ Project Structure

transaction-dashboard/
├── components/ # React components
│ ├── TransactionForm.tsx # Add new transaction form
│ ├── TransactionList.tsx # List display with filtering
│ ├── TransactionItem.tsx # Individual transaction card
│ ├── SummaryCards.tsx # Financial summary statistics
│ ├── FilterBar.tsx # Filter and export controls
│ └── ExportButton.tsx # Export with loading states
├── hooks/
│ └── useLocalStorage.ts # localStorage synchronization
├── utils/
│ └── exportUtils.ts # CSV & Excel export logic
├── types/
│ └── index.ts # TypeScript definitions
└── pages/
└── index.tsx # Main dashboard component

🎯 Key Design Decisions

## ✨ Architecture

    Component-Based: Modular, reusable components with single responsibilities

    Type-First: Complete TypeScript coverage for type safety

    Hook-Centric: Custom hooks for state management and side effects

## ✨ State Management

    Local State: React hooks for UI state

    Persistence: Custom useLocalStorage hook for data persistence

    Lifted State: Shared state managed in parent components

## ✨ Data Export

    Dual Format: Both CSV (universal) and Excel (professional) exports

    Filter-Aware: Exports respect current filter selections

    Styled Excel: Professional formatting with colors and multiple sheets

## ✨ User Experience

    Mobile-First: Responsive design using Tailwind CSS

    Visual Feedback: Color-coded amounts, loading states, empty states

    Accessibility: Semantic HTML and keyboard navigation support

💡 Component Overview

## ✨ TransactionForm

    Handles new transaction creation

    Form validation and error handling

    Modal and inline form support

## ✨ SummaryCards

    Real-time financial calculations

    Visual indicators for positive/negative balances

    Responsive grid layout

## ✨ FilterBar

    Transaction type filtering (All/Credit/Debit)

    Export controls with format selection

    Transaction count display

## ✨ Export System

    CSV: Standard format with proper escaping

    Excel: Professional formatting using xlsx library

    Loading States: User feedback during export process

## ✨ Styling & Theming

    Tailwind CSS: Utility-first CSS framework

    Responsive: Mobile-first breakpoints

    Consistent: Unified color scheme and spacing

    Interactive: Smooth transitions and hover states
