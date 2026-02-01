/**
 * Shared types for the Planeo Event Management Platform
 * Centralized type definitions to avoid circular dependencies
 */

// =============================================================================
// EVENT TYPES
// =============================================================================

export type EventData = {
  name: string;
  startDate: string;
  finishDate: string;
  location: string;
  requirements: string;
  averageAttendeeProfile: string;
  goals: string;
  scope: string;
};

export type CollidingEvent = {
  id: string;
  name: string;
  date: string;
  location: string;
};

export type UserEvent = {
  id: string;
  name: string;
  date: string;
  location: string;
  attendees: number;
  budget: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'draft';
  hasCollisions: boolean;
};

// =============================================================================
// EXPENSE TYPES
// =============================================================================

export type ScheduledEvent = {
  id: string;
  name: string;
  startDate: string;
  finishDate: string;
  location: string;
  estimatedCost: number;
};

export type ExpenseCategory = {
  category: string;
  amount: number;
  percentage: number;
};

// =============================================================================
// REGISTRATION TYPES
// =============================================================================

export type RegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  dietaryRestrictions: string;
};

export type ValidationErrors<T> = {
  [K in keyof T]?: string;
};

// =============================================================================
// CAMPAIGN TYPES
// =============================================================================

export type CampaignParametersData = {
  campaignName: string;
  targetAudience: string;
  ageRange: string;
  geography: string;
  totalBudget: string;
  duration: string;
  primaryObjective: string;
  secondaryObjectives: string;
  productService: string;
  keyMessage: string;
  channels: string[];
};

export type ChannelAllocation = {
  channel: string;
  budget: number;
  percentage: number;
  rationale: string;
};

export type TimelinePhase = {
  phase: string;
  duration: string;
  activities: string[];
};

export type CreativeConcept = {
  title: string;
  description: string;
  formats: string[];
};

export type KPI = {
  metric: string;
  target: string;
  measurement: string;
};

export type CampaignProposalData = {
  parameters: CampaignParametersData;
  proposalId: string;
  generatedDate: string;
  channelStrategy: ChannelAllocation[];
  timeline: TimelinePhase[];
  creativeStrategy: CreativeConcept[];
  kpis: KPI[];
  expectedOutcomes: string[];
};

// =============================================================================
// SCHEDULE/TASK TYPES
// =============================================================================

export type Task = {
  id: string;
  name: string;
  phase: 'before' | 'during' | 'after';
  startDate: string;
  endDate: string;
  budget: number;
  assignedTo: string;
  linkedActivityId?: string;
  dependencies: string[];
  isOnCriticalPath: boolean;
  status: 'pending' | 'in-progress' | 'completed';
};

export type Activity = {
  id: string;
  name: string;
  isPublic: boolean;
  isSurprise: boolean;
  startTime: string;
  endTime: string;
  date: string;
  budget: number;
  dependencies: string[];
  isOnCriticalPath: boolean;
  description: string;
};

// =============================================================================
// NAVIGATION TYPES
// =============================================================================

export type AppView = 
  | 'home' 
  | 'eventsList' 
  | 'event' 
  | 'expense' 
  | 'registration' 
  | 'adCampaign';

export type UseCaseType = 'event' | 'expense' | 'registration' | 'adCampaign';

// =============================================================================
// SCREEN STATE TYPES
// =============================================================================

export type EventScreenState = 
  | 'details' 
  | 'collision' 
  | 'creating' 
  | 'success' 
  | 'declined';

export type ExpenseScreenState =
  | 'selector'
  | 'noSchedule'
  | 'summary'
  | 'modify'
  | 'error';

export type RegistrationScreenState = 
  | 'form' 
  | 'success' 
  | 'cancelled';

export type CampaignScreenState = 
  | 'parameters' 
  | 'proposal' 
  | 'success';
