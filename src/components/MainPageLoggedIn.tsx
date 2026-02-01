import React from 'react';
import { Calendar, DollarSign, Users, TrendingUp, List, Plus, LogOut, User } from 'lucide-react';

type MainPageLoggedInProps = {
  onNavigateToUseCase: (useCase: 'event' | 'expense' | 'registration' | 'adCampaign') => void;
  onNavigateToEventsList: () => void;
  onLogout: () => void;
  userName?: string;
};

export function MainPageLoggedIn({ 
  onNavigateToUseCase, 
  onNavigateToEventsList, 
  onLogout,
  userName = 'Sarah Johnson'
}: MainPageLoggedInProps) {
  // Ensure userName is always a valid string
  const displayName = typeof userName === 'string' ? userName : 'Sarah Johnson';
  const firstName = displayName.split(' ')[0] || 'User';
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1E1E1E]" />
            <h2>Planeo</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 text-[#333333]">
              <User className="w-5 h-5" />
              <span>{displayName}</span>
            </div>
            <button
              onClick={onLogout}
              className="px-6 py-3 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        {/* Welcome Section */}
        <div className="mb-16">
          <h1 className="mb-4">Welcome back, {firstName}</h1>
          <p className="text-[#333333] text-lg">
            Manage your events, track expenses, and plan campaigns from your dashboard.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-24">
          <h2 className="mb-8">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-8">
            <button
              onClick={() => onNavigateToUseCase('event')}
              className="text-left p-12 border-2 border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-[#1E1E1E] group-hover:bg-[#333333] transition-colors flex items-center justify-center">
                  <Plus className="w-8 h-8 text-white" />
                </div>
                <Calendar className="w-8 h-8 text-[#333333]" />
              </div>
              <h3 className="mb-3">Create New Event</h3>
              <p className="text-[#333333]">
                Set up a new event with automated scheduling, collision detection, and activity management.
              </p>
            </button>

            <button
              onClick={onNavigateToEventsList}
              className="text-left p-12 border-2 border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-[#1E1E1E] group-hover:bg-[#333333] transition-colors flex items-center justify-center">
                  <List className="w-8 h-8 text-white" />
                </div>
                <Calendar className="w-8 h-8 text-[#333333]" />
              </div>
              <h3 className="mb-3">View My Events</h3>
              <p className="text-[#333333]">
                Browse, edit, and manage all your existing events in one place.
              </p>
            </button>
          </div>
        </div>

        {/* All Use Cases */}
        <div>
          <h2 className="mb-8">All Features</h2>
          <div className="grid grid-cols-2 gap-8">
            {/* Create Event */}
            <button
              onClick={() => onNavigateToUseCase('event')}
              className="text-left p-10 bg-[#F5F5F5] hover:bg-[#E0E0E0] transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#1E1E1E] group-hover:bg-[#333333] transition-colors flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3>Create Event</h3>
              </div>
              <p className="text-[#333333]">
                Plan events with collision detection, schedule management, activities, tasks, and critical path analysis.
              </p>
            </button>

            {/* Summarize Expenses */}
            <button
              onClick={() => onNavigateToUseCase('expense')}
              className="text-left p-10 bg-[#F5F5F5] hover:bg-[#E0E0E0] transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#1E1E1E] group-hover:bg-[#333333] transition-colors flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <h3>Summarize Expenses</h3>
              </div>
              <p className="text-[#333333]">
                Track and categorize event expenses with automatic summaries and comprehensive reporting.
              </p>
            </button>

            {/* Register to Event */}
            <button
              onClick={() => onNavigateToUseCase('registration')}
              className="text-left p-10 bg-[#F5F5F5] hover:bg-[#E0E0E0] transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#1E1E1E] group-hover:bg-[#333333] transition-colors flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3>Event Registration</h3>
              </div>
              <p className="text-[#333333]">
                Handle attendee registration with validation, instant confirmations, and downloadable receipts.
              </p>
            </button>

            {/* Plan Ad Campaign */}
            <button
              onClick={() => onNavigateToUseCase('adCampaign')}
              className="text-left p-10 bg-[#F5F5F5] hover:bg-[#E0E0E0] transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#1E1E1E] group-hover:bg-[#333333] transition-colors flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3>Plan Ad Campaign</h3>
              </div>
              <p className="text-[#333333]">
                Generate AI-powered campaign proposals with budget allocation, timelines, creative strategy, and KPIs.
              </p>
            </button>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="mt-24 p-12 border border-[#F5F5F5]">
          <h2 className="mb-8">Recent Activity</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-[#F5F5F5]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#4CAF50] flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[#1E1E1E] mb-1">Tech Innovation Summit 2025</div>
                  <div className="text-sm text-[#333333]">Event created • 2 hours ago</div>
                </div>
              </div>
              <button 
                onClick={onNavigateToEventsList}
                className="text-[#1E1E1E] hover:text-[#333333] transition-colors"
              >
                View Details
              </button>
            </div>

            <div className="flex items-center justify-between pb-6 border-b border-[#F5F5F5]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#2196F3] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[#1E1E1E] mb-1">Summer Product Launch Campaign</div>
                  <div className="text-sm text-[#333333]">Campaign approved • Yesterday</div>
                </div>
              </div>
              <button 
                onClick={() => onNavigateToUseCase('adCampaign')}
                className="text-[#1E1E1E] hover:text-[#333333] transition-colors"
              >
                View Details
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#FF9800] flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[#1E1E1E] mb-1">Q4 Conference Expenses</div>
                  <div className="text-sm text-[#333333]">Summary generated • 3 days ago</div>
                </div>
              </div>
              <button 
                onClick={() => onNavigateToUseCase('expense')}
                className="text-[#1E1E1E] hover:text-[#333333] transition-colors"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
