import React from 'react';
import { AlertTriangle, Calendar } from 'lucide-react';

type NoSchedulePromptProps = {
  onGenerateSchedule: () => void;
  onCancel: () => void;
};

export function NoSchedulePrompt({
  onGenerateSchedule,
  onCancel,
}: NoSchedulePromptProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[#FF9800] flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="mb-2">No Schedule Available</h1>
              <p className="text-[#333333]">
                A schedule must exist before expenses can be summarized
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16 p-8 bg-[#F5F5F5]">
          <div className="flex items-start gap-4">
            <Calendar className="w-6 h-6 text-[#333333] mt-1" />
            <div>
              <h2 className="mb-4">Generate Autonomous Schedule</h2>
              <p className="text-[#333333] mb-6">
                The system can automatically generate an optimized event schedule
                based on your requirements. This schedule will include all
                necessary events with optimal timing and resource allocation.
              </p>
              <ul className="space-y-2 text-[#333333]">
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Automatic date collision detection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Budget optimization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Resource allocation planning</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="flex-1 px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onGenerateSchedule}
            className="flex-1 px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            Generate Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
