import React from "react";
import Card from "../ui/card";

interface SummaryCardProps {
  title: string;
  value: string | number;
}

export default function SummaryCard({ title, value }: SummaryCardProps) {
  return (
    <Card className="flex flex-col relative overflow-hidden group">
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
      <p className="text-text-secondary text-sm font-medium tracking-wide uppercase mb-1">{title}</p>
      <h2 className="text-3xl font-bold tracking-tight text-text">{value}</h2>
    </Card>
  );
}