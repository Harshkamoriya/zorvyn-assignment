"use client";

import React, { useState, useMemo } from "react";
import SummaryCard from "@/components/dashboard/summary-card";
import BalanceChart from "@/components/dashboard/balance-chart";
import CategoryChart from "@/components/dashboard/category-chart";
import AddTransactionModal from "@/components/dashboard/add-transaction-modal";
import { useAppContext } from "@/context/AppContext";

export default function Dashboard() {
  const { transactions, userRole } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = useMemo(() => {
    let income = 0;
    let expenses = 0;
    
    transactions.forEach(tx => {
      if (tx.type === 'income') income += tx.amount;
      else expenses += tx.amount;
    });

    return {
      income,
      expenses,
      balance: income - expenses
    };
  }, [transactions]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-text">Overview</h2>
          <p className="text-text-secondary mt-1">Here is a summary of your finances today.</p>
        </div>
        
        {userRole === 'Admin' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm hover:shadow-md transition-all active:scale-95 flex items-center gap-2"
          >
            <span>+ Add Transaction</span>
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <SummaryCard title="Total Balance" value={`$${stats.balance.toLocaleString()}`} />
        <SummaryCard title="Income" value={`$${stats.income.toLocaleString()}`} />
        <SummaryCard title="Expenses" value={`$${stats.expenses.toLocaleString()}`} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BalanceChart />
        <CategoryChart />
      </div>

      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}