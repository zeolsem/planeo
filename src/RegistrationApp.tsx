/**
 * RegistrationApp - Register to Event Use Case
 * 
 * Main Flow:
 * 1. System asks for registration data (email, name, etc.)
 * 2. Actor provides the registration data
 * 3. System verifies that the registration data are valid
 * 4. System records the registration (without creating an account)
 * 5. System displays the registration summary (ready for screenshot/download)
 * 
 * Flow A: Provided data does not meet requirements - show errors
 * Flow B: Actor chooses to cancel registration
 */

import React, { useState, useCallback } from 'react';
import { RegistrationForm } from './components/RegistrationForm';
import { RegistrationSuccess } from './components/RegistrationSuccess';
import { RegistrationCancelled } from './components/RegistrationCancelled';
import { AppHeader } from './components/layout/AppHeader';
import { LoadingOverlay } from './components/ui/Loading';
import type { RegistrationData, ValidationErrors, RegistrationScreenState } from './types';

export default function RegistrationApp() {
  const [currentScreen, setCurrentScreen] = useState<RegistrationScreenState>('form');
  const [registrationData, setRegistrationData] = useState<RegistrationData | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors<RegistrationData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  // Comprehensive validation following Flow A requirements
  const validateRegistrationData = useCallback((data: RegistrationData): ValidationErrors<RegistrationData> => {
    const errors: ValidationErrors<RegistrationData> = {};

    // First name validation
    if (!data.firstName.trim()) {
      errors.firstName = 'First name is required';
    } else if (data.firstName.trim().length < 2) {
      errors.firstName = 'First name must be at least 2 characters';
    } else if (!/^[a-zA-Z\s\-']+$/.test(data.firstName)) {
      errors.firstName = 'First name can only contain letters, spaces, hyphens, and apostrophes';
    }

    // Last name validation
    if (!data.lastName.trim()) {
      errors.lastName = 'Last name is required';
    } else if (data.lastName.trim().length < 2) {
      errors.lastName = 'Last name must be at least 2 characters';
    } else if (!/^[a-zA-Z\s\-']+$/.test(data.lastName)) {
      errors.lastName = 'Last name can only contain letters, spaces, hyphens, and apostrophes';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!emailRegex.test(data.email)) {
      errors.email = 'Please enter a valid email address';
    } else if (data.email === 'duplicate@example.com') {
      // Simulate duplicate email detection for demo
      errors.email = 'This email address is already registered for this event';
    }

    // Phone validation
    const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
    if (!data.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(data.phone)) {
      errors.phone = 'Please enter a valid phone number';
    } else if (data.phone.replace(/\D/g, '').length < 10) {
      errors.phone = 'Phone number must be at least 10 digits';
    }

    return errors;
  }, []);

  // Main flow: Submit registration (Step 2-5)
  const handleSubmit = useCallback((data: RegistrationData) => {
    // Step 3: Validate data
    const errors = validateRegistrationData(data);

    if (Object.keys(errors).length > 0) {
      // Flow A: Show validation errors
      setValidationErrors(errors);
      setRegistrationData(data);
      // Stay on form screen to show errors
    } else {
      // Show loading while processing registration
      setIsLoading(true);
      setLoadingMessage('Processing registration...');
      
      // Simulate server processing
      setTimeout(() => {
        setIsLoading(false);
        // Step 4-5: Record and show summary
        setRegistrationData(data);
        setValidationErrors({});
        setCurrentScreen('success');
      }, 1500);
    }
  }, [validateRegistrationData]);

  // Flow B: User cancels registration
  const handleCancel = useCallback(() => {
    setCurrentScreen('cancelled');
    setRegistrationData(null);
    setValidationErrors({});
  }, []);

  // Start over from any end state
  const handleStartOver = useCallback(() => {
    setCurrentScreen('form');
    setRegistrationData(null);
    setValidationErrors({});
  }, []);

  // Get title based on current screen
  const getScreenTitle = () => {
    switch (currentScreen) {
      case 'form': return 'Event Registration';
      case 'success': return 'Registration Complete';
      case 'cancelled': return 'Registration Cancelled';
      default: return 'Registration';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {isLoading && <LoadingOverlay message={loadingMessage} />}
      
      <AppHeader 
        title={getScreenTitle()} 
        subtitle="Tech Innovation Summit 2025"
      />
      
      <main>
        {currentScreen === 'form' && (
          <RegistrationForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            validationErrors={validationErrors}
            initialData={registrationData || undefined}
          />
        )}

        {currentScreen === 'success' && registrationData && (
          <RegistrationSuccess
            registrationData={registrationData}
            onNewRegistration={handleStartOver}
          />
        )}

        {currentScreen === 'cancelled' && (
          <RegistrationCancelled onStartOver={handleStartOver} />
        )}
      </main>
    </div>
  );
}
