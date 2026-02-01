/**
 * App.tsx - Main Application Component
 * Refactored to use context-based state management and proper component architecture
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DevPanel } from './components/layout/DevPanel';
import { MainPageLoggedOut } from './components/MainPageLoggedOut';
import { MainPageLoggedIn } from './components/MainPageLoggedIn';
import { EventsList } from './components/EventsList';
import EventApp from './EventApp';
import ExpenseApp from './ExpenseApp';
import RegistrationApp from './RegistrationApp';
import AdCampaignApp from './AdCampaignApp';

// Re-export types for backward compatibility with existing components
export type { EventData, CollidingEvent } from './types';

/**
 * AppContent - The main content area that switches between views
 * Separated from App to allow useApp hook usage (needs to be inside AppProvider)
 */
function AppContent() {
  const { state, login, logout, navigateToUseCase, navigate } = useApp();

  // Home views (logged out / logged in)
  if (state.currentView === 'home') {
    if (!state.isAuthenticated) {
      return <MainPageLoggedOut onLogin={login} />;
    }
    return (
      <MainPageLoggedIn
        onNavigateToUseCase={navigateToUseCase}
        onNavigateToEventsList={() => navigate('eventsList')}
        onLogout={logout}
        userName={state.userName}
      />
    );
  }

  // Events list view
  if (state.currentView === 'eventsList' && state.isAuthenticated) {
    return (
      <EventsList
        onBack={() => navigate('home')}
        onCreateNew={() => navigateToUseCase('event')}
        onModifyEvent={(eventId) => {
          console.log('Modifying event:', eventId);
          navigateToUseCase('event');
        }}
      />
    );
  }

  // Use case views
  if (state.currentView === 'event') return <EventApp />;
  if (state.currentView === 'expense') return <ExpenseApp />;
  if (state.currentView === 'registration') return <RegistrationApp />;
  if (state.currentView === 'adCampaign') return <AdCampaignApp />;

  // Fallback
  return <MainPageLoggedOut onLogin={login} />;
}

/**
 * App - Root component that provides context and renders content
 */
export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-white">
        <AppContent />
        <DevPanel />
      </div>
    </AppProvider>
  );
}
