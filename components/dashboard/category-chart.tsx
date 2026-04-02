import React from "react";
import Card from "../ui/card";

export default function CategoryChart() {
  return (
    <Card className="col-span-1">
      <h3 className="mb-6 font-semibold text-lg text-text">Spending Breakdown</h3>
      <div className="flex flex-col gap-6 text-sm mt-2">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-text-secondary">
            <span className="font-medium text-text">Housing</span>
            <span className="font-semibold">$1,200</span>
          </div>
          <div className="w-full h-2.5 bg-border/50 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: "45%" }}></div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-text-secondary">
            <span className="font-medium text-text">Food</span>
            <span className="font-semibold">$600</span>
          </div>
          <div className="w-full h-2.5 bg-border/50 rounded-full overflow-hidden">
            <div className="h-full bg-warning rounded-full transition-all duration-1000" style={{ width: "25%" }}></div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-text-secondary">
            <span className="font-medium text-text">Transport</span>
            <span className="font-semibold">$400</span>
          </div>
          <div className="w-full h-2.5 bg-border/50 rounded-full overflow-hidden">
            <div className="h-full bg-danger rounded-full transition-all duration-1000" style={{ width: "15%" }}></div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-text-secondary">
            <span className="font-medium text-text">Entertainment</span>
            <span className="font-semibold">$200</span>
          </div>
          <div className="w-full h-2.5 bg-border/50 rounded-full overflow-hidden">
            <div className="h-full bg-success rounded-full transition-all duration-1000" style={{ width: "10%" }}></div>
          </div>
        </div>
      </div>
    </Card>
  );
}