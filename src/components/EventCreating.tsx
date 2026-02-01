import React from 'react';
import { Loader2 } from 'lucide-react';

export function EventCreating() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <Loader2 className="w-16 h-16 text-[#1E1E1E] animate-spin" />
        </div>
        <h1 className="mb-8">Creating Event</h1>
        <p className="text-[#333333]">
          Please wait while we validate requirements and finalize your event
          schedule...
        </p>
      </div>
    </div>
  );
}
