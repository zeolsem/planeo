/**
 * EventApp - Create Event Satisfying Requirements Use Case
 * 
 * Main Flow:
 * 1. System asks for event details (name, date, location, requirements, etc.)
 * 2. Actor provides the event details
 * 3. System includes Search_for_colliding_events use-case
 * 4. System validates if any colliding events exist
 * 5. System creates the event satisfying the requirements
 * 6. System confirms successful event creation
 * 
 * Flow A: Colliding events found - user can proceed anyway
 * Flow B: Creation cancelled due to collisions
 * Flow C: Invalid event details (e.g., start date after finish date)
 */

import React, { useState, useCallback } from 'react';
import { EventDetailsForm } from './components/EventDetailsForm';
import { CollisionDetected } from './components/CollisionDetected';
import { EventCreating } from './components/EventCreating';
import { EventSuccess } from './components/EventSuccess';
import { EventDeclined } from './components/EventDeclined';
import { AppHeader } from './components/layout/AppHeader';
import { LoadingOverlay } from './components/ui/Loading';
import type { EventData, CollidingEvent, EventScreenState } from './types';

export default function EventApp() {
  const [currentScreen, setCurrentScreen] = useState<EventScreenState>('details');
  const [eventData, setEventData] = useState<EventData | null>(null);
  const [collidingEvents, setCollidingEvents] = useState<CollidingEvent[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  // Mock event data for previewing screens
  const mockEventData: EventData = {
    name: 'Tech Innovation Summit 2025',
    startDate: '2025-06-15',
    finishDate: '2025-06-17',
    location: 'San Francisco Convention Center',
    requirements: 'AV equipment, 500+ capacity, catering for 400 people',
    averageAttendeeProfile: 'Tech professionals, entrepreneurs, ages 25-45',
    goals: 'Network with industry leaders, showcase new products, generate leads',
    scope: 'Multi-day conference with keynotes, breakout sessions, and networking events',
  };

  const mockCollidingEvents: CollidingEvent[] = [
    {
      id: '1',
      name: 'Annual Tech Conference',
      date: '2025-06-15',
      location: 'Convention Center A',
    },
    {
      id: '2',
      name: 'Product Launch Event',
      date: '2025-06-15',
      location: 'Downtown Plaza',
    },
  ];

  // Validate event details - Flow C: impossible event details
  const validateEventData = useCallback((data: EventData): string | null => {
    const startDate = new Date(data.startDate);
    const finishDate = new Date(data.finishDate);
    
    if (startDate > finishDate) {
      return 'Event cannot start after it finishes. Please correct the dates.';
    }
    
    if (!data.name.trim()) {
      return 'Event name is required.';
    }
    
    if (!data.location.trim()) {
      return 'Event location is required.';
    }
    
    return null;
  }, []);

  const handleEventSubmit = useCallback((data: EventData) => {
    // Flow C: Validate event details
    const error = validateEventData(data);
    if (error) {
      setValidationError(error);
      return;
    }
    
    setValidationError(null);
    setEventData(data);
    
    // Show loading while checking for collisions
    setIsLoading(true);
    setLoadingMessage('Checking for scheduling conflicts...');
    
    // Simulate collision detection (Step 3-4 of main flow)
    setTimeout(() => {
      setIsLoading(false);
      const hasCollision = Math.random() > 0.5; // 50% chance of collision for demo
      
      if (hasCollision) {
        // Flow A/B: Colliding events found
        setCollidingEvents([
          {
            id: '1',
            name: 'Annual Tech Conference',
            date: data.startDate,
            location: 'Convention Center A',
          },
          {
            id: '2',
            name: 'Product Launch Event',
            date: data.startDate,
            location: 'Downtown Plaza',
          },
        ]);
        setCurrentScreen('collision');
      } else {
        // Main flow: No collisions, proceed to create
        setCurrentScreen('creating');
        setTimeout(() => {
          setCurrentScreen('success');
        }, 2000);
      }
    }, 1500);
  }, [validateEventData]);

  const handleRegenerate = useCallback(() => {
    // Go back to form to choose different dates (Flow C continuation)
    setCurrentScreen('details');
    setCollidingEvents([]);
    setValidationError(null);
  }, []);

  const handleDecline = useCallback(() => {
    // Flow B: User cancels due to collisions
    setCurrentScreen('declined');
  }, []);

  const handleCreateAnyway = useCallback(() => {
    // Flow A: User proceeds despite collisions
    setCurrentScreen('creating');
    setTimeout(() => {
      setCurrentScreen('success');
    }, 2000);
  }, []);

  const handleStartOver = useCallback(() => {
    setCurrentScreen('details');
    setEventData(null);
    setCollidingEvents([]);
    setValidationError(null);
  }, []);

  // Get title based on current screen
  const getScreenTitle = () => {
    switch (currentScreen) {
      case 'details': return 'Create Event';
      case 'collision': return 'Collision Detected';
      case 'creating': return 'Creating Event';
      case 'success': return 'Event Created';
      case 'declined': return 'Creation Cancelled';
      default: return 'Create Event';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {isLoading && <LoadingOverlay message={loadingMessage} />}
      
      <AppHeader 
        title={getScreenTitle()} 
        subtitle="Event Management"
      />
      
      <main>
        {currentScreen === 'details' && (
          <EventDetailsForm 
            onSubmit={handleEventSubmit} 
            initialData={eventData}
            validationError={validationError}
          />
        )}
        
        {currentScreen === 'collision' && eventData && (
          <CollisionDetected
            collidingEvents={collidingEvents}
            eventData={eventData}
            onRegenerate={handleRegenerate}
            onDecline={handleDecline}
            onCreateAnyway={handleCreateAnyway}
          />
        )}
        
        {currentScreen === 'creating' && <EventCreating />}
        
        {currentScreen === 'success' && eventData && (
          <EventSuccess eventData={eventData} onStartOver={handleStartOver} />
        )}
        
        {currentScreen === 'declined' && (
          <EventDeclined onStartOver={handleStartOver} />
        )}
      </main>
    </div>
  );
}
