"use client";

import React, { useState, useMemo } from "react";
import TransactionList from "@/components/transactions/transaction-list";
import { useAppContext } from "@/context/AppContext";
import AddTransactionModal from "@/components/dashboard/add-transaction-modal";
import CustomSelect from "@/components/ui/select";

export default function TransactionsPage() {
  const { transactions, userRole } = useAppContext();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"date-desc" | "date-asc" | "amount-desc" | "amount-asc">("date-desc");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = useMemo(() => {
    const cats = new Set(transactions.map((tx) => tx.category));
    return Array.from(cats);
  }, [transactions]);

  const categoryOptions = useMemo(() => [
    { label: "All Categories", value: "all" },
    ...categories.map(cat => ({ label: cat, value: cat }))
  ], [categories]);

  const typeOptions = [
    { label: "All Types", value: "all" },
    { label: "Income", value: "income" },
    { label: "Expense", value: "expense" }
  ];

  const sortOptions = [
    { label: "Newest First", value: "date-desc" },
    { label: "Oldest First", value: "date-asc" },
    { label: "Highest Amount", value: "amount-desc" },
    { label: "Lowest Amount", value: "amount-asc" }
  ];

  const filteredAndSorted = useMemo(() => {
    let result = transactions.filter((tx) => {
      const searchMatch = tx.merchant.toLowerCase().includes(search.toLowerCase()) || 
                          tx.category.toLowerCase().includes(search.toLowerCase());
      const typeMatch = filterType === "all" || tx.type === filterType;
      const catMatch = filterCategory === "all" || tx.category === filterCategory;

      return searchMatch && typeMatch && catMatch;
    });

    result.sort((a, b) => {
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "amount-desc") return b.amount - a.amount;
      if (sortBy === "amount-asc") return a.amount - b.amount;
      return 0;
    });

    return result;
  }, [transactions, search, filterType, filterCategory, sortBy]);

  const handleExport = () => {
    const headers = ["Date", "Merchant", "Category", "Amount", "Type", "Status"];
    const csvRows = filteredAndSorted.map(tx => [
      new Date(tx.date).toLocaleDateString(),
      tx.merchant,
      tx.category,
      tx.amount.toFixed(2),
      tx.type,
      tx.status
    ].join(","));

    const csvContent = [headers.join(","), ...csvRows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `transactions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto pb-12 animate-in fade-in duration-500">
      
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 mt-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-text">Transactions</h2>
          <p className="text-text-secondary mt-1">Review and manage your financial activity.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Search merchant..." 
              className="bg-surface/50 backdrop-blur-md border border-border/50 text-text text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all w-full md:w-56 placeholder:text-text-secondary shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <CustomSelect 
              value={filterType} 
              onChange={(val) => setFilterType(val as any)} 
              options={typeOptions} 
              className="flex-1 md:flex-none"
            />

            <CustomSelect 
              value={filterCategory} 
              onChange={(val) => setFilterCategory(val)} 
              options={categoryOptions} 
              className="flex-1 md:flex-none"
            />

            <CustomSelect 
              value={sortBy} 
              onChange={(val) => setSortBy(val as any)} 
              options={sortOptions} 
              className="flex-1 md:flex-none"
            />

            <button 
              onClick={handleExport}
              className="bg-surface border border-border/50 text-text-secondary hover:text-text px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm flex items-center gap-2"
              title="Download CSV"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              <span className="hidden sm:inline">Export</span>
            </button>

            {userRole === 'Admin' && (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95"
              >
                + Add
              </button>
            )}
          </div>
        </div>
      </div>

      <TransactionList transactions={filteredAndSorted} />

      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
