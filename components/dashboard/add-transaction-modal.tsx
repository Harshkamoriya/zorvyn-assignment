"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import CustomSelect from "@/components/ui/select";

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const categoryOptions = [
  { label: "Food & Dining", value: "Food & Dining" },
  { label: "Groceries", value: "Groceries" },
  { label: "Transport", value: "Transport" },
  { label: "Entertainment", value: "Entertainment" },
  { label: "Housing", value: "Housing" },
  { label: "Salary", value: "Salary" },
  { label: "Shopping", value: "Shopping" },
  { label: "Freelance", value: "Freelance" },
];

const typeOptions = [
  { label: "Expense", value: "expense" },
  { label: "Income", value: "income" },
];

export default function AddTransactionModal({ isOpen, onClose }: AddTransactionModalProps) {
  const { addTransaction } = useAppContext();
  const [formData, setFormData] = useState({
    merchant: "",
    amount: "",
    category: "Food & Dining",
    type: "expense" as "income" | "expense",
    date: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTransaction({
      merchant: formData.merchant,
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
      date: new Date(formData.date).toISOString(),
      status: "completed",
    });
    setFormData({
      merchant: "",
      amount: "",
      category: "Food & Dining",
      type: "expense",
      date: new Date().toISOString().split('T')[0],
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 bg-bg/60 backdrop-blur-sm" 
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-md bg-surface/90 backdrop-blur-xl border border-border/50 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 self-center duration-300">
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-text">New Transaction</h3>
            <button onClick={onClose} className="text-text-secondary hover:text-text transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-text-secondary mb-1.5 ml-1 uppercase tracking-wider">Merchant / Title</label>
              <input 
                required
                type="text" 
                placeholder="Where did you spend?"
                className="w-full bg-bg/50 border border-border/50 rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all placeholder:text-text-secondary/50 shadow-sm"
                value={formData.merchant}
                onChange={(e) => setFormData({ ...formData, merchant: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-1.5 ml-1 uppercase tracking-wider">Amount ($)</label>
                <input 
                  required
                  type="number" 
                  step="0.01"
                  placeholder="0.00"
                  className="w-full bg-bg/50 border border-border/50 rounded-xl px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all placeholder:text-text-secondary/50 shadow-sm"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>
              <div className="relative">
                <label className="block text-sm font-semibold text-text-secondary mb-1.5 ml-1 uppercase tracking-wider">Type</label>
                <CustomSelect 
                  value={formData.type} 
                  onChange={(val) => setFormData({ ...formData, type: val as any })} 
                  options={typeOptions}
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-semibold text-text-secondary mb-1.5 ml-1 uppercase tracking-wider">Category</label>
              <CustomSelect 
                value={formData.category} 
                onChange={(val) => setFormData({ ...formData, category: val })} 
                options={categoryOptions}
              />
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
              >
                Complete Transaction
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
