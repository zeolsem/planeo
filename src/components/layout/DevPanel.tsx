/**
 * DevPanel - Developer Testing Panel
 * Provides quick navigation and state manipulation for demo purposes
 */

import React from 'react';
import { 
  X, 
  LogIn, 
  LogOut, 
  Home, 
  Calendar, 
  DollarSign, 
  Users, 
  TrendingUp,
  List,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function DevPanel() {
  const { 
    state, 
    login, 
    logout, 
    navigate, 
    navigateToUseCase, 
    toggleDevPanel,
    setDevPanelVisible 
  } = useApp();

  if (!state.showDevPanel) {
    return (
      <button
        onClick={() => setDevPanelVisible(true)}
        className="fixed bottom-4 right-4 bg-[#1E1E1E] text-white px-4 py-2 shadow-lg z-50 hover:bg-[#333333] transition-colors text-sm"
      >
        Dev Panel
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-[#1E1E1E] text-white p-4 shadow-lg z-50 max-w-xs rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm">Dev Panel</h3>
        <button
          onClick={toggleDevPanel}
          className="text-white hover:text-[#F5F5F5] p-1"
          aria-label="Close dev panel"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {/* Auth Status */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm text-[#F5F5F5] mb-2">
          <span>Auth Status:</span>
          <span className={state.isAuthenticated ? 'text-green-400' : 'text-yellow-400'}>
            {state.isAuthenticated ? 'Logged In' : 'Logged Out'}
          </span>
        </div>
        
        <button
          onClick={() => state.isAuthenticated ? logout() : login()}
          className="w-full px-3 py-2 bg-[#333333] hover:bg-[#555555] transition-colors text-sm flex items-center gap-2"
        >
          {state.isAuthenticated ? (
            <>
              <LogOut className="w-4 h-4" />
              Logout
            </>
          ) : (
            <>
              <LogIn className="w-4 h-4" />
              Login
            </>
          )}
        </button>

        {/* Navigation */}
        <div className="pt-3 border-t border-[#333333]">
          <div className="text-xs text-[#F5F5F5] mb-2 uppercase tracking-wider">
            Quick Navigation
          </div>
          <div className="space-y-1">
            <NavButton
              icon={<Home className="w-4 h-4" />}
              label="Home"
              isActive={state.currentView === 'home'}
              onClick={() => navigate('home')}
            />
            
            {state.isAuthenticated && (
              <>
                <NavButton
                  icon={<List className="w-4 h-4" />}
                  label="Events List"
                  isActive={state.currentView === 'eventsList'}
                  onClick={() => navigate('eventsList')}
                />
                <NavButton
                  icon={<Calendar className="w-4 h-4" />}
                  label="Create Event"
                  isActive={state.currentView === 'event'}
                  onClick={() => navigateToUseCase('event')}
                />
                <NavButton
                  icon={<DollarSign className="w-4 h-4" />}
                  label="Expenses"
                  isActive={state.currentView === 'expense'}
                  onClick={() => navigateToUseCase('expense')}
                />
                <NavButton
                  icon={<Users className="w-4 h-4" />}
                  label="Registration"
                  isActive={state.currentView === 'registration'}
                  onClick={() => navigateToUseCase('registration')}
                />
                <NavButton
                  icon={<TrendingUp className="w-4 h-4" />}
                  label="Ad Campaign"
                  isActive={state.currentView === 'adCampaign'}
                  onClick={() => navigateToUseCase('adCampaign')}
                />
              </>
            )}
          </div>
        </div>

        {/* Current View */}
        <div className="pt-3 border-t border-[#333333] text-xs text-[#888]">
          Current: <span className="text-[#F5F5F5]">{state.currentView}</span>
        </div>
      </div>
    </div>
  );
}

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function NavButton({ icon, label, isActive, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-2 py-1.5 text-xs flex items-center gap-2 transition-colors rounded ${
        isActive 
          ? 'bg-[#444444] text-white' 
          : 'hover:bg-[#333333] text-[#CCC]'
      }`}
    >
      {icon}
      <span className="flex-1">{label}</span>
      <ChevronRight className="w-3 h-3 opacity-50" />
    </button>
  );
}
