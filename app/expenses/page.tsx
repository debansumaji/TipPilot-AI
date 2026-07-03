"use client";

import { Plus } from "lucide-react";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { expenses } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";

const colors = ["#14b8a6", "#f59e0b", "#8b5cf6", "#38bdf8"];

export default function ExpensesPage() {
  return (
    <AppPage title="Expense Tracker" body="Track category cards, daily spend, charts, budget progress, and a ready add-expense action.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {expenses.map((expense) => (
          <GlassCard key={expense.name} className="p-5">
            <p className="text-sm text-muted-foreground">{expense.name}</p>
            <p className="mt-2 text-2xl font-semibold">{formatCurrency(expense.value)}</p>
          </GlassCard>
        ))}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <GlassCard className="p-5">
          <h2 className="font-semibold">Budget progress</h2>
          <ProgressBar className="mt-4" value={74} />
          <p className="mt-2 text-sm text-muted-foreground">$1,810 spent from $2,450 budget</p>
        </GlassCard>
        <GlassCard className="p-5">
          <Button>
            <Plus className="h-4 w-4" />
            Add expense
          </Button>
        </GlassCard>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <GlassCard className="h-80 p-5">
          <h2 className="font-semibold">Pie chart</h2>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={expenses} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90}>
                {expenses.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
        <GlassCard className="h-80 p-5">
          <h2 className="font-semibold">Daily spending</h2>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={expenses}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="value" fill="#14b8a6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </AppPage>
  );
}
