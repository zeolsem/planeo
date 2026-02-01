/**
 * AppHeader - Consistent header for all use case screens
 * Provides navigation back to home and context about current screen
 */

import React from 'react';
import { ArrowLeft, User, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showBackButton?: boolean;
  showUserInfo?: boolean;
  onBack?: () => void;
}

export function AppHeader({
  title,
  subtitle,
  showBackButton = true,
  showUserInfo = true,
  onBack,
}: AppHeaderProps) {
  const { state, navigateHome, logout } = useApp();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigateHome();
    }
  };

  return (
    <header className="border-b border-[#F5F5F5] bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <button
              onClick={handleBack}
              className="p-2 hover:bg-[#F5F5F5] transition-colors rounded-lg"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1E1E1E]" />
            <div>
              {title ? (
                <>
                  <h2 className="text-lg font-medium">{title}</h2>
                  {subtitle && (
                    <p className="text-sm text-[#666]">{subtitle}</p>
                  )}
                </>
              ) : (
                <h2 className="text-lg font-medium">Planeo</h2>
              )}
            </div>
          </div>
        </div>

        {showUserInfo && state.isAuthenticated && (
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 text-[#333333]">
              <User className="w-5 h-5" />
              <span className="text-sm">{state.userName}</span>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 bg-white text-[#1E1E1E] border border-[#E0E0E0] hover:bg-[#F5F5F5] transition-colors flex items-center gap-2 text-sm rounded"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
