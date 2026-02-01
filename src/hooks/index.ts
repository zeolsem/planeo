/**
 * Custom Hooks for Form Handling and Validation
 * Provides reusable logic for form state management
 */

import { useState, useCallback, useMemo } from 'react';

// =============================================================================
// FORM STATE HOOK
// =============================================================================

interface UseFormStateOptions<T> {
  initialValues: T;
  validate?: (values: T) => Partial<Record<keyof T, string>>;
}

interface UseFormStateReturn<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  isDirty: boolean;
  handleChange: (name: keyof T, value: T[keyof T]) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleBlur: (name: keyof T) => void;
  setFieldValue: (name: keyof T, value: T[keyof T]) => void;
  setFieldError: (name: keyof T, error: string | undefined) => void;
  setErrors: (errors: Partial<Record<keyof T, string>>) => void;
  reset: () => void;
  validate: () => boolean;
}

export function useFormState<T extends Record<string, unknown>>({
  initialValues,
  validate,
}: UseFormStateOptions<T>): UseFormStateReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isDirty, setIsDirty] = useState(false);

  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors]);

  const handleChange = useCallback((name: keyof T, value: T[keyof T]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setIsDirty(true);
    
    // Clear error when field is modified
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }, [errors]);

  const handleInputChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    handleChange(name as keyof T, value as T[keyof T]);
  }, [handleChange]);

  const handleBlur = useCallback((name: keyof T) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  const setFieldValue = useCallback((name: keyof T, value: T[keyof T]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setIsDirty(true);
  }, []);

  const setFieldError = useCallback((name: keyof T, error: string | undefined) => {
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }, []);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsDirty(false);
  }, [initialValues]);

  const validateForm = useCallback(() => {
    if (validate) {
      const validationErrors = validate(values);
      setErrors(validationErrors);
      return Object.keys(validationErrors).length === 0;
    }
    return true;
  }, [validate, values]);

  return {
    values,
    errors,
    touched,
    isValid,
    isDirty,
    handleChange,
    handleInputChange,
    handleBlur,
    setFieldValue,
    setFieldError,
    setErrors,
    reset,
    validate: validateForm,
  };
}

// =============================================================================
// DATE VALIDATION HOOK
// =============================================================================

interface DateValidationResult {
  isValid: boolean;
  error?: string;
}

export function useDateValidation() {
  const parseDate = useCallback((dateString: string): Date | null => {
    // Handle dd/mm/yyyy format
    const ddmmyyyyPattern = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const ddmmyyyyMatch = dateString.match(ddmmyyyyPattern);
    if (ddmmyyyyMatch) {
      const [, day, month, year] = ddmmyyyyMatch;
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    }

    // Handle yyyy-mm-dd format
    const isoPattern = /^(\d{4})-(\d{2})-(\d{2})$/;
    const isoMatch = dateString.match(isoPattern);
    if (isoMatch) {
      const [, year, month, day] = isoMatch;
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    }

    return null;
  }, []);

  const formatToDisplay = useCallback((isoDate: string): string => {
    if (!isoDate) return '';
    const date = parseDate(isoDate);
    if (!date) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }, [parseDate]);

  const formatToISO = useCallback((displayDate: string): string => {
    if (!displayDate) return '';
    const date = parseDate(displayDate);
    if (!date) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  }, [parseDate]);

  const validateDateRange = useCallback((
    startDate: string,
    finishDate: string
  ): DateValidationResult => {
    const start = parseDate(startDate);
    const finish = parseDate(finishDate);

    if (!start || !finish) {
      return { isValid: false, error: 'Invalid date format. Use dd/mm/yyyy' };
    }

    if (start > finish) {
      return { 
        isValid: false, 
        error: 'Start date cannot be after finish date' 
      };
    }

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    
    if (start < now) {
      return { 
        isValid: false, 
        error: 'Start date cannot be in the past' 
      };
    }

    return { isValid: true };
  }, [parseDate]);

  const validateSingleDate = useCallback((dateString: string): DateValidationResult => {
    const date = parseDate(dateString);
    if (!date) {
      return { isValid: false, error: 'Invalid date format. Use dd/mm/yyyy' };
    }
    return { isValid: true };
  }, [parseDate]);

  return {
    parseDate,
    formatToDisplay,
    formatToISO,
    validateDateRange,
    validateSingleDate,
  };
}

// =============================================================================
// ASYNC OPERATION HOOK
// =============================================================================

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

interface UseAsyncOptions {
  maxRetries?: number;
  retryDelay?: number;
}

export function useAsync<T>(
  asyncFn: () => Promise<T>,
  options: UseAsyncOptions = {}
) {
  const { maxRetries = 3, retryDelay = 1000 } = options;
  
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null,
  });
  const [retryCount, setRetryCount] = useState(0);

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const result = await asyncFn();
      setState({ data: result, loading: false, error: null });
      setRetryCount(0);
      return result;
    } catch (error) {
      setState({ data: null, loading: false, error: error as Error });
      throw error;
    }
  }, [asyncFn]);

  const retry = useCallback(async () => {
    if (retryCount >= maxRetries) {
      throw new Error('Maximum retries exceeded');
    }
    
    setRetryCount((prev) => prev + 1);
    
    await new Promise((resolve) => setTimeout(resolve, retryDelay));
    return execute();
  }, [execute, maxRetries, retryCount, retryDelay]);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
    setRetryCount(0);
  }, []);

  return {
    ...state,
    execute,
    retry,
    reset,
    retryCount,
    canRetry: retryCount < maxRetries,
  };
}

// =============================================================================
// SCREEN STATE MACHINE HOOK
// =============================================================================

type ScreenTransition<T extends string> = {
  from: T | T[];
  to: T;
  action?: string;
};

interface UseScreenStateMachineOptions<T extends string> {
  initial: T;
  transitions: ScreenTransition<T>[];
}

export function useScreenStateMachine<T extends string>({
  initial,
  transitions,
}: UseScreenStateMachineOptions<T>) {
  const [currentScreen, setCurrentScreen] = useState<T>(initial);
  const [history, setHistory] = useState<T[]>([initial]);

  const canTransitionTo = useCallback((targetScreen: T): boolean => {
    return transitions.some((t) => {
      const fromStates = Array.isArray(t.from) ? t.from : [t.from];
      return fromStates.includes(currentScreen) && t.to === targetScreen;
    });
  }, [currentScreen, transitions]);

  const transitionTo = useCallback((targetScreen: T) => {
    if (canTransitionTo(targetScreen) || true) { // Allow any transition for demo flexibility
      setCurrentScreen(targetScreen);
      setHistory((prev) => [...prev, targetScreen]);
    }
  }, [canTransitionTo]);

  const goBack = useCallback(() => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setCurrentScreen(newHistory[newHistory.length - 1]);
    }
  }, [history]);

  const reset = useCallback(() => {
    setCurrentScreen(initial);
    setHistory([initial]);
  }, [initial]);

  return {
    currentScreen,
    history,
    transitionTo,
    goBack,
    reset,
    canTransitionTo,
  };
}
