import React from "react";
import Card from "../ui/card";

export default function BalanceChart() {
  return (
    <Card className="col-span-1 lg:col-span-2 pb-10">
      <h3 className="mb-6 font-semibold text-lg text-text">Balance Trend</h3>
      <div className="h-64 flex items-end justify-between relative text-text-secondary text-xs ml-8">
        
        {/* Simple CSS-based visual representation of a chart */}
        <svg className="w-full h-full absolute inset-0" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4"/>
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d="M0 100 L0 60 L20 40 L40 50 L60 20 L80 30 L100 10 L100 100 Z" fill="url(#chartGradient)"/>
          <path d="M0 60 L20 40 L40 50 L60 20 L80 30 L100 10" fill="none" stroke="var(--primary)" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
          
          {/* Data points */}
          <circle cx="0" cy="60" r="1.5" fill="var(--bg)" stroke="var(--primary)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx="20" cy="40" r="1.5" fill="var(--bg)" stroke="var(--primary)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx="40" cy="50" r="1.5" fill="var(--bg)" stroke="var(--primary)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx="60" cy="20" r="1.5" fill="var(--bg)" stroke="var(--primary)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx="80" cy="30" r="1.5" fill="var(--bg)" stroke="var(--primary)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx="100" cy="10" r="1.5" fill="var(--bg)" stroke="var(--primary)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        
        {/* Y-axis labels mock */}
        <div className="absolute -left-8 top-0 bottom-0 flex flex-col justify-between py-1">
          <span>$15k</span>
          <span>$10k</span>
          <span>$5k</span>
          <span>$0</span>
        </div>
        
        {/* X-axis grid lines mock */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          <div className="w-full border-t border-border/40 border-dashed"></div>
          <div className="w-full border-t border-border/40 border-dashed"></div>
          <div className="w-full border-t border-border/40 border-dashed"></div>
          <div className="w-full border-t border-border/40 border-dashed"></div>
        </div>

        {/* X-axis labels mock */}
        <div className="w-full flex justify-between absolute bottom-0 left-0 right-0 border-t border-border pt-3 translate-y-full px-1">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>
      </div>
    </Card>
  );
}