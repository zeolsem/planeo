import React, { useState, useEffect } from 'react';
import { XCircle, RefreshCw } from 'lucide-react';

type ExpenseErrorProps = {
  onRetry: () => void;
  onCancel: () => void;
  maxRetries?: number;
};

export function ExpenseError({
  onRetry,
  onCancel,
  maxRetries = 3,
}: ExpenseErrorProps) {
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = () => {
    if (retryCount < maxRetries) {
      setIsRetrying(true);
      setRetryCount((prev) => prev + 1);
      setTimeout(() => {
        setIsRetrying(false);
        onRetry();
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[#F44336] flex items-center justify-center">
              <XCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="mb-2">Expense Summarization Failed</h1>
              <p className="text-[#333333]">
                An internal system error occurred while processing your request
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12 p-8 bg-[#F5F5F5]">
          <h2 className="mb-4">Error Details</h2>
          <p className="text-[#333333] mb-6">
            The system was unable to calculate the expense summary due to an
            internal error. This may be caused by:
          </p>
          <ul className="space-y-2 text-[#333333]">
            <li className="flex items-start gap-2">
              <span className="mt-1">•</span>
              <span>Temporary database connectivity issues</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">•</span>
              <span>Invalid or corrupted schedule data</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">•</span>
              <span>System maintenance in progress</span>
            </li>
          </ul>
        </div>

        <div className="mb-12 p-8 border border-[#1E1E1E]/10">
          <div className="flex items-center justify-between mb-4">
            <h2>Retry Status</h2>
            <div className="text-[#333333]">
              Attempt {retryCount} of {maxRetries}
            </div>
          </div>
          <div className="w-full h-2 bg-[#F5F5F5]">
            <div
              className="h-full bg-[#F44336] transition-all duration-300"
              style={{ width: `${(retryCount / maxRetries) * 100}%` }}
            />
          </div>
          {retryCount >= maxRetries && (
            <p className="text-[#F44336] mt-4">
              Maximum retry attempts reached. Please contact support if the issue
              persists.
            </p>
          )}
        </div>

        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="flex-1 px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleRetry}
            disabled={retryCount >= maxRetries || isRetrying}
            className="flex-1 px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors disabled:bg-[#333333] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isRetrying ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Retrying...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4" />
                Retry Summarization
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
