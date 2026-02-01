import React from 'react';
import { CheckCircle2, DollarSign, Calendar, MapPin, TrendingUp } from 'lucide-react';
import type { ScheduledEvent, ExpenseCategory } from '../types';

type ExpenseSummaryProps = {
  event: ScheduledEvent;
  expenses: ExpenseCategory[];
  totalExpenses: number;
  onModifySchedule: () => void;
  onStartOver: () => void;
};

export function ExpenseSummary({
  event,
  expenses,
  totalExpenses,
  onModifySchedule,
  onStartOver,
}: ExpenseSummaryProps) {
  const formatDate = (isoDate: string) => {
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  };

  const budgetStatus =
    totalExpenses <= event.estimatedCost
      ? 'within'
      : totalExpenses <= event.estimatedCost * 1.1
      ? 'warning'
      : 'over';

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-3xl">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[#4CAF50] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="mb-2">Expense Summary Generated</h1>
              <p className="text-[#333333]">
                Detailed breakdown of expenses for your event
              </p>
            </div>
          </div>
        </div>

        {/* Event Details */}
        <div className="mb-12 p-8 bg-[#F5F5F5]">
          <h2 className="mb-6">Event Information</h2>
          <div className="space-y-4">
            <div>
              <div className="text-[#333333] mb-2">Event Name</div>
              <div>{event.name}</div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-[#333333]">
                <Calendar className="w-4 h-4" />
                <span>
                  {formatDate(event.startDate)} - {formatDate(event.finishDate)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#333333]">
                <MapPin className="w-4 h-4" />
                <span>{event.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="mb-12 p-8 border border-[#1E1E1E]/10">
          <div className="flex items-center justify-between mb-8">
            <h2>Budget Overview</h2>
            <div
              className={`px-4 py-2 ${
                budgetStatus === 'within'
                  ? 'bg-[#4CAF50]'
                  : budgetStatus === 'warning'
                  ? 'bg-[#FF9800]'
                  : 'bg-[#F44336]'
              } text-white`}
            >
              {budgetStatus === 'within'
                ? 'Within Budget'
                : budgetStatus === 'warning'
                ? 'Near Limit'
                : 'Over Budget'}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-[#333333] mb-2">Estimated Budget</div>
              <div className="flex items-baseline gap-2">
                <DollarSign className="w-5 h-5" />
                <span className="text-2xl">{event.estimatedCost.toLocaleString()}</span>
              </div>
            </div>
            <div>
              <div className="text-[#333333] mb-2">Total Expenses</div>
              <div className="flex items-baseline gap-2">
                <DollarSign className="w-5 h-5" />
                <span className="text-2xl">{totalExpenses.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex items-center gap-2 text-[#333333] mb-2">
              <TrendingUp className="w-4 h-4" />
              <span>
                {totalExpenses <= event.estimatedCost
                  ? `$${(event.estimatedCost - totalExpenses).toLocaleString()} under budget`
                  : `$${(totalExpenses - event.estimatedCost).toLocaleString()} over budget`}
              </span>
            </div>
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="mb-16">
          <h2 className="mb-8">Expense Breakdown</h2>
          <div className="space-y-4">
            {expenses.map((expense, index) => (
              <div
                key={index}
                className="p-6 bg-white border border-[#1E1E1E]/10"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>{expense.category}</div>
                  <div className="flex items-center gap-4">
                    <span className="text-[#333333]">{expense.percentage}%</span>
                    <div className="flex items-baseline gap-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{expense.amount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#F5F5F5]">
                  <div
                    className="h-full bg-[#1E1E1E]"
                    style={{ width: `${expense.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={onModifySchedule}
            className="flex-1 px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
          >
            Modify Schedule
          </button>
          <button
            onClick={onStartOver}
            className="flex-1 px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            New Summary
          </button>
        </div>
      </div>
    </div>
  );
}
