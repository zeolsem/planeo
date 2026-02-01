import React from 'react';
import { XCircle } from 'lucide-react';

type EventDeclinedProps = {
  onStartOver: () => void;
};

export function EventDeclined({ onStartOver }: EventDeclinedProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl text-center">
        <div className="mb-16">
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[#F44336] flex items-center justify-center">
              <XCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="mb-2">Event Creation Cancelled</h1>
              <p className="text-[#333333]">
                The event was not created due to scheduling conflicts
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16 p-8 bg-[#F5F5F5]">
          <h2 className="mb-4">What Happened?</h2>
          <p className="text-[#333333]">
            You chose to cancel event creation after conflicting events were
            detected. No changes have been made to your schedule.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={onStartOver}
            className="w-full px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            Try Again
          </button>
          <div className="text-center">
            <a
              href="#"
              className="text-[#333333] hover:text-[#1E1E1E] transition-colors"
            >
              Return to Dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
