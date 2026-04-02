"use client";

import React, { useState } from "react";
import { Transaction } from "@/lib/data";
import { useAppContext } from "@/context/AppContext";

export default function TransactionList({ transactions }: { transactions: Transaction[] }) {
  const { userRole, deleteTransaction } = useAppContext();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (transactions.length === 0) {
    return (
      <div className="py-20 text-center text-text-secondary border border-border/50 rounded-2xl bg-surface/50 border-dashed animate-in fade-in">
        No transactions found for the selected filters.
      </div>
    );
  }

  return (
    <div className="space-y-4 relative z-0">
      {transactions.map((tx, index) => {
        const isExpanded = expandedId === tx.id;
        const formattedDate = new Date(tx.date).toLocaleDateString('en-US', {
          month: 'short', day: 'numeric', year: 'numeric'
        });
        const formattedTime = new Date(tx.date).toLocaleTimeString('en-US', {
          hour: '2-digit', minute: '2-digit'
        });

        return (
          <div 
            key={tx.id} 
            className="relative group perspective-1000 animate-in slide-in-from-bottom-2 fade-in" 
            style={{ animationFillMode: 'both', animationDelay: `${index * 50}ms` }}
          >
            {/* The Main Row Item */}
            <div 
              onClick={() => toggleExpand(tx.id)}
              className={`relative z-10 cursor-pointer bg-surface/80 backdrop-blur-md border border-border/50 rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-sm transition-all duration-300 transform ${isExpanded ? 'ring-2 ring-primary/40 shadow-md scale-[1.01]' : 'hover:scale-[1.01] hover:shadow-md hover:border-border'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex flex-shrink-0 items-center justify-center font-bold text-lg shadow-inner ${tx.type === 'income' ? 'bg-success/20 text-success' : 'bg-primary/10 text-primary'}`}>
                  {tx.merchant.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-text text-base sm:text-lg">{tx.merchant}</h4>
                  <div className="flex items-center gap-2 text-xs text-text-secondary mt-0.5">
                    <span>{formattedDate}</span>
                    <span className="hidden sm:inline">•</span>
                    <span className="bg-border/50 px-2 py-0.5 rounded-md hidden sm:inline">{tx.category}</span>
                  </div>
                </div>
              </div>
              <div className="text-right flex items-center gap-4">
                <div>
                  <h4 className={`font-bold text-base sm:text-lg ${tx.type === 'income' ? 'text-success' : 'text-text'}`}>
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </h4>
                  <p className={`text-xs mt-0.5 uppercase tracking-wider font-semibold ${tx.status === 'completed' ? 'text-text-secondary/50' : 'text-warning'}`}>
                    {tx.status}
                  </p>
                </div>
                
                {userRole === 'Admin' && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTransaction(tx.id);
                    }}
                    className="p-2 text-text-secondary/30 hover:text-danger hover:bg-danger/10 rounded-lg transition-all"
                    title="Delete Transaction"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                )}
              </div>
            </div>

            {/* The "Receipt Fold-out" Creative UI */}
            <div 
              className={`overflow-hidden transition-all duration-500 origin-top ease-[cubic-bezier(0.23,1,0.32,1)] ${isExpanded ? 'max-h-[600px] opacity-100 mt-2 scale-y-100' : 'max-h-0 opacity-0 -translate-y-4 scale-y-95'}`}
            >
              {/* Receipt Design */}
              <div className="mx-auto w-11/12 md:w-3/4 max-w-sm bg-surface dark:bg-zinc-900 shadow-2xl relative rounded-t-lg">
                
                {/* Perforated top line simulation */}
                <div className="absolute top-0 left-0 w-full h-[1px] border-t-2 border-dashed border-border/50 opacity-40"></div>

                <div className="pt-8 px-6 md:px-8 pb-4 relative z-10">
                  <div className="text-center mb-6">
                    <h3 className="font-mono text-xl font-bold tracking-widest text-text uppercase">{tx.merchant}</h3>
                    <p className="font-mono text-xs text-text-secondary mt-1 uppercase tracking-widest">Digital Receipt</p>
                  </div>
                  
                  <div className="space-y-3 font-mono text-sm border-y border-dashed border-border/60 py-4 mb-4">
                    <div className="flex justify-between items-center text-text-secondary">
                      <span>Date</span>
                      <span className="text-text">{formattedDate}</span>
                    </div>
                    <div className="flex justify-between items-center text-text-secondary">
                      <span>Time</span>
                      <span className="text-text">{formattedTime}</span>
                    </div>
                    <div className="flex justify-between items-center text-text-secondary">
                      <span>Category</span>
                      <span className="text-text">{tx.category}</span>
                    </div>
                    <div className="flex justify-between items-center text-text-secondary">
                      <span>Ref Code</span>
                      <span className="text-text">#{tx.id.split('-')[1].toUpperCase()}A9</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-end font-mono mb-2">
                    <span className="text-base text-text-secondary font-bold uppercase tracking-widest">Total</span>
                    <span className="text-2xl font-bold text-text">${tx.amount.toFixed(2)}</span>
                  </div>

                  {/* Fake barcode */}
                  <div className="mt-8 flex justify-center opacity-30 dark:opacity-50 grayscale hover:opacity-80 transition-opacity">
                    <div className="h-10 w-full flex items-center justify-center gap-[2px]">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <div key={i} className="h-full bg-text" style={{ width: `${Math.floor(Math.random() * 4) + 1}px` }}></div>
                      ))}
                    </div>
                  </div>
                  <p className="text-center font-mono text-[9px] text-text-secondary mt-2 tracking-[0.2em] uppercase">
                    Scan for more details
                  </p>
                </div>

                {/* Jagged / zig-zag bottom edge simulating torn receipt paper using CSS gradients */}
                <div className="h-4 w-full relative" style={{
                  background: 'linear-gradient(-45deg, transparent 10px, var(--bg) 0), linear-gradient(45deg, transparent 10px, var(--bg) 0)',
                  backgroundSize: '20px 20px',
                  backgroundRepeat: 'repeat-x',
                  backgroundPosition: 'left bottom'
                }}></div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
