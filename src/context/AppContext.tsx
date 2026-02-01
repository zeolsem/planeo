/**
 * Application Context
 * Provides centralized state management for authentication and navigation
 */

import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import type { AppView, UseCaseType } from '../types';

// =============================================================================
// STATE TYPE
// =============================================================================

interface AppState {
  isAuthenticated: boolean;
  currentView: AppView;
  userName: string;
  showDevPanel: boolean;
}

// =============================================================================
// ACTION TYPES
// =============================================================================

type AppAction =
  | { type: 'LOGIN'; userName?: string }
  | { type: 'LOGOUT' }
  | { type: 'NAVIGATE'; view: AppView }
  | { type: 'NAVIGATE_TO_USE_CASE'; useCase: UseCaseType }
  | { type: 'TOGGLE_DEV_PANEL' }
  | { type: 'SET_DEV_PANEL'; visible: boolean };

// =============================================================================
// INITIAL STATE
// =============================================================================

const initialState: AppState = {
  isAuthenticated: false,
  currentView: 'home',
  userName: 'Sarah Johnson',
  showDevPanel: true,
};

// =============================================================================
// REDUCER
// =============================================================================

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        isAuthenticated: true,
        userName: action.userName || state.userName,
        currentView: 'home',
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        currentView: 'home',
      };
    case 'NAVIGATE':
      return {
        ...state,
        currentView: action.view,
      };
    case 'NAVIGATE_TO_USE_CASE':
      return {
        ...state,
        currentView: action.useCase,
      };
    case 'TOGGLE_DEV_PANEL':
      return {
        ...state,
        showDevPanel: !state.showDevPanel,
      };
    case 'SET_DEV_PANEL':
      return {
        ...state,
        showDevPanel: action.visible,
      };
    default:
      return state;
  }
}

// =============================================================================
// CONTEXT
// =============================================================================

interface AppContextValue {
  state: AppState;
  login: (userName?: string) => void;
  logout: () => void;
  navigate: (view: AppView) => void;
  navigateToUseCase: (useCase: UseCaseType) => void;
  navigateHome: () => void;
  toggleDevPanel: () => void;
  setDevPanelVisible: (visible: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

// =============================================================================
// PROVIDER
// =============================================================================

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const login = useCallback((userName?: string) => {
    dispatch({ type: 'LOGIN', userName });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const navigate = useCallback((view: AppView) => {
    dispatch({ type: 'NAVIGATE', view });
  }, []);

  const navigateToUseCase = useCallback((useCase: UseCaseType) => {
    dispatch({ type: 'NAVIGATE_TO_USE_CASE', useCase });
  }, []);

  const navigateHome = useCallback(() => {
    dispatch({ type: 'NAVIGATE', view: 'home' });
  }, []);

  const toggleDevPanel = useCallback(() => {
    dispatch({ type: 'TOGGLE_DEV_PANEL' });
  }, []);

  const setDevPanelVisible = useCallback((visible: boolean) => {
    dispatch({ type: 'SET_DEV_PANEL', visible });
  }, []);

  const value: AppContextValue = {
    state,
    login,
    logout,
    navigate,
    navigateToUseCase,
    navigateHome,
    toggleDevPanel,
    setDevPanelVisible,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// =============================================================================
// HOOK
// =============================================================================

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// =============================================================================
// SELECTORS
// =============================================================================

export function useAuth() {
  const { state, login, logout } = useApp();
  return {
    isAuthenticated: state.isAuthenticated,
    userName: state.userName,
    login,
    logout,
  };
}

export function useNavigation() {
  const { state, navigate, navigateToUseCase, navigateHome } = useApp();
  return {
    currentView: state.currentView,
    navigate,
    navigateToUseCase,
    navigateHome,
  };
}

export function useDevPanel() {
  const { state, toggleDevPanel, setDevPanelVisible } = useApp();
  return {
    isVisible: state.showDevPanel,
    toggle: toggleDevPanel,
    setVisible: setDevPanelVisible,
  };
}
