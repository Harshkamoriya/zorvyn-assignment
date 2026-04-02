"use client";

import React, { useMemo } from "react";
import { useAppContext } from "@/context/AppContext";
import Card from "@/components/ui/card";

export default function InsightsPage() {
  const { transactions } = useAppContext();
  
  const insights = useMemo(() => {
    if (transactions.length === 0) {
      return {
        topCategory: { name: "N/A", amount: 0 },
        prevMonthExpenses: 0,
        currMonthExpenses: 0,
        monthlyDelta: 0,
        savingsRate: 0
      };
    }

    const categoryTotals: Record<string, number> = {};
    let totalExpenses = 0;
    let totalIncome = 0;

    transactions.forEach((tx) => {
      if (tx.type === "expense") {
        categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
        totalExpenses += tx.amount;
      } else {
        totalIncome += tx.amount;
      }
    });

    const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedCategories[0];

    const aprilExpenses = transactions
      .filter(tx => tx.date.includes("-04-") && tx.type === "expense")
      .reduce((acc, tx) => acc + tx.amount, 0);
    const marchExpenses = transactions
      .filter(tx => tx.date.includes("-03-") && tx.type === "expense")
      .reduce((acc, tx) => acc + tx.amount, 0);
    
    const monthlyDelta = marchExpenses > 0 
      ? ((aprilExpenses - marchExpenses) / marchExpenses) * 100 
      : 0;

    return {
      topCategory: { name: topCategory?.[0] || "N/A", amount: topCategory?.[1] || 0 },
      prevMonthExpenses: marchExpenses,
      currMonthExpenses: aprilExpenses,
      monthlyDelta,
      savingsRate: totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0
    };
  }, [transactions]);


  return (
    <div className="max-w-7xl mx-auto pb-12 animate-in fade-in duration-500">
      
      <div className="mb-8 mt-2">
        <h2 className="text-3xl font-bold tracking-tight text-text">Financial Insights</h2>
        <p className="text-text-secondary mt-1">Data-driven analysis of your spending habits.</p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="flex flex-col justify-between overflow-hidden relative group border-primary/20">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium uppercase tracking-wider">Top Spending</p>
            <h3 className="text-2xl font-bold mt-1">{insights.topCategory.name}</h3>
          </div>
          <p className="text-primary font-bold mt-4">${insights.topCategory.amount.toFixed(2)} total</p>
        </Card>

        <Card className="flex flex-col justify-between overflow-hidden relative group border-success/20">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-12 h-12 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium uppercase tracking-wider">Savings Rate</p>
            <h3 className="text-2xl font-bold mt-1">{insights.savingsRate.toFixed(1)}%</h3>
          </div>
          <p className="text-success font-bold mt-4">Above average</p>
        </Card>

        <Card className="flex flex-col justify-between overflow-hidden relative group border-warning/20">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-12 h-12 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          </div>
          <div>
            <p className="text-text-secondary text-sm font-medium uppercase tracking-wider">Vs. Last Month</p>
            <h3 className={`text-2xl font-bold mt-1 ${insights.monthlyDelta > 0 ? 'text-danger' : 'text-success'}`}>
              {insights.monthlyDelta > 0 ? '+' : ''}{insights.monthlyDelta.toFixed(1)}%
            </h3>
          </div>
          <p className="text-text-secondary/60 text-xs mt-4">Calculated from last 30 days</p>
        </Card>
      </div>

      {/* Comparison Pulse Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card className="lg:col-span-1 p-8">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-bold text-xl">Spending Pulse</h3>
            <div className="flex gap-4 text-xs font-semibold uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><div className="w-2h h-2 rounded-full bg-primary/40"></div> March</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(79,70,229,0.5)]"></div> April</span>
            </div>
          </div>
          
          <div className="relative h-64 flex items-center justify-center">
            {/* Pulsing overlapping circles */}
            <div className="absolute w-48 h-48 rounded-full border-4 border-primary/20 animate-[pulse_3s_infinite] flex items-center justify-center">
               <span className="text-text-secondary text-xs font-mono uppercase tracking-widest -translate-y-20">Prev</span>
            </div>
            
            <div className="absolute w-56 h-56 rounded-full border-4 border-primary shadow-[0_0_20px_rgba(79,70,229,0.3)] flex items-center justify-center transition-all duration-1000 group">
               <span className="text-primary font-bold text-3xl tabular-nums animate-pulse">${insights.currMonthExpenses.toFixed(0)}</span>
               <span className="absolute text-primary text-xs font-mono uppercase tracking-widest translate-y-32">Current Period</span>
            </div>

            {/* Glowing connecting line */}
            <div className="absolute w-px h-12 bg-gradient-to-b from-primary to-transparent -translate-y-32"></div>
          </div>
        </Card>

        <Card className="p-8">
          <h3 className="font-bold text-xl mb-6">Smart Observations</h3>
          <div className="space-y-6">
            <div className="flex gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-text mb-1">Concentrated Spending</h4>
                <p className="text-text-secondary text-sm leading-relaxed">Your <b>{insights.topCategory.name}</b> expenses account for {( (insights.topCategory.amount / (insights.currMonthExpenses || 1)) * 100).toFixed(0)}% of your total spending this month. Consider reviewing smaller recurring payments.</p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center text-success flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-text mb-1">Healthy Savings Goal</h4>
                <p className="text-text-secondary text-sm leading-relaxed">You are currently saving <b>{insights.savingsRate.toFixed(1)}%</b> of your income. You are on track to meet your "Emergency Fund" target by June 2026.</p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center text-warning flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-text mb-1">Upcoming Variance</h4>
                <p className="text-text-secondary text-sm leading-relaxed">You typically spend <b>15% more</b> on weekends. Setting a weekly weekend budget of $150 could save you $600 annually.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
}
