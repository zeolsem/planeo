import React, { useState } from 'react';
import { DollarSign, Calendar, MapPin, ChevronRight } from 'lucide-react';
import type { ScheduledEvent } from '../types';

type ExpenseSelectorProps = {
  events: ScheduledEvent[];
  onSelectEvent: (eventId: string) => void;
  onGenerateSchedule: () => void;
};

export function ExpenseSelector({
  events,
  onSelectEvent,
  onGenerateSchedule,
}: ExpenseSelectorProps) {
  const [selectedEventId, setSelectedEventId] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEventId) {
      onSelectEvent(selectedEventId);
    }
  };

  const formatDate = (isoDate: string) => {
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  };

  if (events.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="w-full max-w-2xl text-center">
          <div className="mb-16">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-[#F5F5F5] flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-[#333333]" />
              </div>
            </div>
            <h1 className="mb-8">No Schedule Found</h1>
            <p className="text-[#333333]">
              You need at least one scheduled event to generate an expense summary.
            </p>
          </div>

          <button
            onClick={onGenerateSchedule}
            className="w-full px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            Generate Schedule
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-16">
          <h1 className="mb-8">Summarize Expenses</h1>
          <p className="text-[#333333]">
            Select an event from your schedule to generate a detailed expense
            summary.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="mb-6 block">Select Event</label>
            <div className="space-y-4">
              {events.map((event) => (
                <label
                  key={event.id}
                  className={`block p-6 border cursor-pointer transition-colors ${
                    selectedEventId === event.id
                      ? 'border-[#1E1E1E] bg-[#F5F5F5]'
                      : 'border-[#1E1E1E]/10 bg-white hover:border-[#1E1E1E]/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="event"
                    value={event.id}
                    checked={selectedEventId === event.id}
                    onChange={(e) => setSelectedEventId(e.target.value)}
                    className="sr-only"
                  />
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-4">{event.name}</div>
                      <div className="flex flex-wrap gap-6 text-[#333333]">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {formatDate(event.startDate)} -{' '}
                            {formatDate(event.finishDate)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          <span>Est. ${event.estimatedCost.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#333333] ml-4" />
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-8">
            <button
              type="submit"
              disabled={!selectedEventId}
              className="w-full px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors disabled:bg-[#333333] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Generate Expense Summary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
