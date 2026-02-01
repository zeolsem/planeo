import React from 'react';
import { XCircle } from 'lucide-react';

type RegistrationCancelledProps = {
  onStartOver: () => void;
};

export function RegistrationCancelled({ onStartOver }: RegistrationCancelledProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-white">
      <div className="w-full max-w-2xl text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#333333] mb-8">
          <XCircle className="w-12 h-12 text-white" />
        </div>
        
        <h1 className="mb-8">Registration Cancelled</h1>
        
        <p className="text-[#333333] mb-16">
          Your registration has been cancelled. No information has been saved.
        </p>

        <div className="flex flex-col items-center gap-4">
          <button
            onClick={onStartOver}
            className="px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            Return to Registration
          </button>
          
          <p className="text-sm text-[#333333] mt-4">
            Changed your mind? You can start a new registration anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
