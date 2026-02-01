import React, { useState } from 'react';
import { Calendar, MapPin, Users, DollarSign, Edit, Trash2, Plus, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';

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

type EventsListProps = {
  onBack: () => void;
  onCreateNew: () => void;
  onModifyEvent: (eventId: string) => void;
};

export function EventsList({ onBack, onCreateNew, onModifyEvent }: EventsListProps) {
  const [events, setEvents] = useState<UserEvent[]>([
    {
      id: 'evt-001',
      name: 'Tech Innovation Summit 2025',
      date: '15/06/2025',
      location: 'San Francisco Convention Center',
      attendees: 2500,
      budget: 150000,
      status: 'upcoming',
      hasCollisions: false
    },
    {
      id: 'evt-002',
      name: 'Annual Company Retreat',
      date: '20/06/2025',
      location: 'Lake Tahoe Resort',
      attendees: 150,
      budget: 45000,
      status: 'upcoming',
      hasCollisions: true
    },
    {
      id: 'evt-003',
      name: 'Product Launch Event',
      date: '08/07/2025',
      location: 'New York City',
      attendees: 500,
      budget: 75000,
      status: 'draft',
      hasCollisions: false
    },
    {
      id: 'evt-004',
      name: 'Q2 Marketing Conference',
      date: '15/05/2025',
      location: 'Austin Convention Center',
      attendees: 1200,
      budget: 95000,
      status: 'ongoing',
      hasCollisions: false
    },
    {
      id: 'evt-005',
      name: 'Client Appreciation Gala',
      date: '10/04/2025',
      location: 'Chicago Grand Ballroom',
      attendees: 300,
      budget: 60000,
      status: 'completed',
      hasCollisions: false
    },
    {
      id: 'evt-006',
      name: 'Summer Networking Mixer',
      date: '25/06/2025',
      location: 'Seattle Waterfront',
      attendees: 200,
      budget: 25000,
      status: 'draft',
      hasCollisions: false
    }
  ]);

  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'ongoing' | 'completed' | 'draft'>('all');

  const handleDeleteEvent = (eventId: string, eventName: string) => {
    if (window.confirm(`Are you sure you want to delete "${eventName}"?\n\nThis action cannot be undone.`)) {
      setEvents(events.filter(e => e.id !== eventId));
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const getStatusColor = (status: UserEvent['status']) => {
    switch (status) {
      case 'upcoming':
        return 'bg-[#2196F3] text-white';
      case 'ongoing':
        return 'bg-[#4CAF50] text-white';
      case 'completed':
        return 'bg-[#333333] text-white';
      case 'draft':
        return 'bg-[#FF9800] text-white';
    }
  };

  const getStatusLabel = (status: UserEvent['status']) => {
    switch (status) {
      case 'upcoming':
        return 'Upcoming';
      case 'ongoing':
        return 'Ongoing';
      case 'completed':
        return 'Completed';
      case 'draft':
        return 'Draft';
    }
  };

  const filteredEvents = filterStatus === 'all' 
    ? events 
    : events.filter(e => e.status === filterStatus);

  const eventCounts = {
    all: events.length,
    upcoming: events.filter(e => e.status === 'upcoming').length,
    ongoing: events.filter(e => e.status === 'ongoing').length,
    completed: events.filter(e => e.status === 'completed').length,
    draft: events.filter(e => e.status === 'draft').length
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[#333333] hover:text-[#1E1E1E] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </button>
          </div>
          <button
            onClick={onCreateNew}
            className="px-8 py-3 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create New Event
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-16">
        {/* Page Title */}
        <div className="mb-16">
          <h1 className="mb-4">My Events</h1>
          <p className="text-[#333333] text-lg">
            Manage all your events, schedules, and activities in one place.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="p-6 bg-[#F5F5F5]">
            <div className="text-3xl mb-2">{eventCounts.all}</div>
            <div className="text-[#333333]">Total Events</div>
          </div>
          <div className="p-6 bg-[#F5F5F5]">
            <div className="text-3xl mb-2">{eventCounts.upcoming}</div>
            <div className="text-[#333333]">Upcoming</div>
          </div>
          <div className="p-6 bg-[#F5F5F5]">
            <div className="text-3xl mb-2">{eventCounts.ongoing}</div>
            <div className="text-[#333333]">Ongoing</div>
          </div>
          <div className="p-6 bg-[#F5F5F5]">
            <div className="text-3xl mb-2">{eventCounts.draft}</div>
            <div className="text-[#333333]">Drafts</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 border-b border-[#F5F5F5]">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              filterStatus === 'all'
                ? 'border-[#1E1E1E] text-[#1E1E1E]'
                : 'border-transparent text-[#333333] hover:text-[#1E1E1E]'
            }`}
          >
            All ({eventCounts.all})
          </button>
          <button
            onClick={() => setFilterStatus('upcoming')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              filterStatus === 'upcoming'
                ? 'border-[#1E1E1E] text-[#1E1E1E]'
                : 'border-transparent text-[#333333] hover:text-[#1E1E1E]'
            }`}
          >
            Upcoming ({eventCounts.upcoming})
          </button>
          <button
            onClick={() => setFilterStatus('ongoing')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              filterStatus === 'ongoing'
                ? 'border-[#1E1E1E] text-[#1E1E1E]'
                : 'border-transparent text-[#333333] hover:text-[#1E1E1E]'
            }`}
          >
            Ongoing ({eventCounts.ongoing})
          </button>
          <button
            onClick={() => setFilterStatus('draft')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              filterStatus === 'draft'
                ? 'border-[#1E1E1E] text-[#1E1E1E]'
                : 'border-transparent text-[#333333] hover:text-[#1E1E1E]'
            }`}
          >
            Drafts ({eventCounts.draft})
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              filterStatus === 'completed'
                ? 'border-[#1E1E1E] text-[#1E1E1E]'
                : 'border-transparent text-[#333333] hover:text-[#1E1E1E]'
            }`}
          >
            Completed ({eventCounts.completed})
          </button>
        </div>

        {/* Events List */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-24 bg-[#F5F5F5]">
            <Calendar className="w-16 h-16 text-[#333333] mx-auto mb-6" />
            <h3 className="mb-3">No events found</h3>
            <p className="text-[#333333] mb-8">
              {filterStatus === 'all' 
                ? "You haven't created any events yet."
                : `You don't have any ${filterStatus} events.`}
            </p>
            <button
              onClick={onCreateNew}
              className="px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Your First Event
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className={`border transition-colors ${
                  event.hasCollisions ? 'border-[#FF9800] bg-[#FFF3E0]' : 'border-[#F5F5F5] hover:bg-[#F5F5F5]'
                }`}
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <h3>{event.name}</h3>
                        <span className={`px-3 py-1 text-sm ${getStatusColor(event.status)}`}>
                          {getStatusLabel(event.status)}
                        </span>
                        {event.hasCollisions && (
                          <span className="px-3 py-1 bg-[#FF9800] text-white text-sm flex items-center gap-2">
                            <AlertCircle className="w-4 h-4" />
                            Has Conflicts
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-4 gap-6 text-[#333333]">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {event.date}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          {formatNumber(event.attendees)} attendees
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          {formatCurrency(event.budget)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 ml-6">
                      <button
                        onClick={() => onModifyEvent(event.id)}
                        className="p-3 bg-white border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
                        title="Modify event"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteEvent(event.id, event.name)}
                        className="p-3 bg-white border border-[#F44336] text-[#F44336] hover:bg-[#FFEBEE] transition-colors"
                        title="Delete event"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {event.hasCollisions && (
                    <div className="pt-6 border-t border-[#FF9800]">
                      <div className="flex items-start gap-3 text-sm">
                        <AlertCircle className="w-5 h-5 text-[#FF9800] flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[#1E1E1E]">Collision Detected:</span>
                          <span className="text-[#333333]"> This event conflicts with "Tech Innovation Summit 2025" on the same date at the same venue.</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State for "Create Event" */}
        {filteredEvents.length > 0 && (
          <div className="mt-12 p-12 border-2 border-dashed border-[#F5F5F5] text-center">
            <Plus className="w-12 h-12 text-[#333333] mx-auto mb-4" />
            <h3 className="mb-3">Create Another Event</h3>
            <p className="text-[#333333] mb-6">
              Plan your next event with automated scheduling and collision detection.
            </p>
            <button
              onClick={onCreateNew}
              className="px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
            >
              Create New Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
