/**
 * ExpenseApp - Summarize Expenses Use Case
 * 
 * Main Flow:
 * 1. System checks if a schedule exists
 * 2. System calculates total expenses based on the schedule
 * 3. System displays the expense summary
 * 
 * Flow A: No schedule exists - Generate_schedule use-case
 * Flow B: User wants to change the schedule - Modify_schedule use-case
 * Flow C: Internal system error - retry up to 3 times
 */

import React, { useState, useCallback } from 'react';
import { ExpenseSelector } from './components/ExpenseSelector';
import { ExpenseSummary } from './components/ExpenseSummary';
import { NoSchedulePrompt } from './components/NoSchedulePrompt';
import { ModifySchedule } from './components/ModifySchedule';
import { ExpenseError } from './components/ExpenseError';
import { AppHeader } from './components/layout/AppHeader';
import { LoadingOverlay } from './components/ui/Loading';
import type { ScheduledEvent, ExpenseCategory, ExpenseScreenState } from './types';

export default function ExpenseApp() {
  const [currentScreen, setCurrentScreen] = useState<ExpenseScreenState>('selector');
  const [retryAttempts, setRetryAttempts] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  // Mock scheduled events
  const [events, setEvents] = useState<ScheduledEvent[]>([
    {
      id: '1',
      name: 'Tech Innovation Summit 2025',
      startDate: '2025-06-15',
      finishDate: '2025-06-17',
      location: 'San Francisco Convention Center',
      estimatedCost: 150000,
    },
    {
      id: '2',
      name: 'Product Launch Event',
      startDate: '2025-07-20',
      finishDate: '2025-07-21',
      location: 'New York Expo Hall',
      estimatedCost: 85000,
    },
  ]);

  const [selectedEvent, setSelectedEvent] = useState<ScheduledEvent | null>(null);

  // Mock expense data for summary
  const mockExpenses: ExpenseCategory[] = [
    { category: 'Venue & Facilities', amount: 45000, percentage: 30 },
    { category: 'Catering & Food Services', amount: 35000, percentage: 23 },
    { category: 'Marketing & Promotion', amount: 25000, percentage: 17 },
    { category: 'Audio/Visual Equipment', amount: 20000, percentage: 13 },
    { category: 'Staff & Security', amount: 15000, percentage: 10 },
    { category: 'Miscellaneous', amount: 10000, percentage: 7 },
  ];

  const totalExpenses = mockExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Step 1-2: Select event and calculate expenses
  const handleSelectEvent = useCallback((eventId: string) => {
    const event = events.find((e) => e.id === eventId);
    if (event) {
      setSelectedEvent(event);
      setIsLoading(true);
      setLoadingMessage('Calculating expenses...');
      
      // Simulate expense calculation
      setTimeout(() => {
        setIsLoading(false);
        
        // Flow C: Simulate potential system error (30% chance for demo)
        const shouldFail = Math.random() > 0.7;
        if (shouldFail) {
          setRetryAttempts(0);
          setCurrentScreen('error');
        } else {
          // Step 3: Display expense summary
          setCurrentScreen('summary');
        }
      }, 1200);
    }
  }, [events]);

  // Flow A: Generate schedule when none exists
  const handleGenerateSchedule = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage('Generating schedule...');
    
    // Simulate schedule generation
    setTimeout(() => {
      setIsLoading(false);
      // Add a new mock event to simulate generated schedule
      setEvents(prev => [
        ...prev,
        {
          id: String(prev.length + 1),
          name: 'Auto-Generated Event',
          startDate: '2025-08-15',
          finishDate: '2025-08-17',
          location: 'Generated Venue',
          estimatedCost: 50000,
        }
      ]);
      setCurrentScreen('selector');
    }, 1500);
  }, []);

  // Flow B: User wants to modify the schedule
  const handleModifySchedule = useCallback(() => {
    setCurrentScreen('modify');
  }, []);

  // Save modified schedule and recalculate
  const handleSaveSchedule = useCallback((updatedEvent: ScheduledEvent) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e))
    );
    setSelectedEvent(updatedEvent);
    // Return to summary with updated data
    setCurrentScreen('summary');
  }, []);

  // Flow C: Retry after error (max 3 times)
  const handleRetry = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage('Retrying...');
    
    const newAttempts = retryAttempts + 1;
    setRetryAttempts(newAttempts);
    
    setTimeout(() => {
      setIsLoading(false);
      // Higher success chance on each retry
      const shouldSucceed = Math.random() > (0.5 / newAttempts);
      if (shouldSucceed || newAttempts >= 3) {
        setCurrentScreen('summary');
      }
    }, 1200);
  }, [retryAttempts]);

  // Cancel and return to selector
  const handleCancel = useCallback(() => {
    setCurrentScreen('selector');
    setSelectedEvent(null);
    setRetryAttempts(0);
  }, []);

  // Get title based on current screen
  const getScreenTitle = () => {
    switch (currentScreen) {
      case 'selector': return 'Summarize Expenses';
      case 'noSchedule': return 'No Schedule Found';
      case 'summary': return 'Expense Summary';
      case 'modify': return 'Modify Schedule';
      case 'error': return 'Error';
      default: return 'Expenses';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {isLoading && <LoadingOverlay message={loadingMessage} />}
      
      <AppHeader 
        title={getScreenTitle()} 
        subtitle="Expense Management"
      />
      
      <main>
        {currentScreen === 'selector' && (
          <ExpenseSelector
            events={events}
            onSelectEvent={handleSelectEvent}
            onGenerateSchedule={() => setCurrentScreen('noSchedule')}
          />
        )}

        {currentScreen === 'noSchedule' && (
          <NoSchedulePrompt
            onGenerateSchedule={handleGenerateSchedule}
            onCancel={handleCancel}
          />
        )}

        {currentScreen === 'summary' && selectedEvent && (
          <ExpenseSummary
            event={selectedEvent}
            expenses={mockExpenses}
            totalExpenses={totalExpenses}
            onModifySchedule={handleModifySchedule}
            onStartOver={handleCancel}
          />
        )}

        {currentScreen === 'modify' && selectedEvent && (
          <ModifySchedule
            event={selectedEvent}
            onSave={handleSaveSchedule}
            onCancel={() => setCurrentScreen('summary')}
          />
        )}

        {currentScreen === 'error' && (
          <ExpenseError 
            onRetry={handleRetry} 
            onCancel={handleCancel}
            maxRetries={3}
          />
        )}
      </main>
    </div>
  );
}
