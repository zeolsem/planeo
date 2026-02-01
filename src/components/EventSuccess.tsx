import React from 'react';
import { CheckCircle2, Calendar, MapPin, FileText, Users, Target, Layers } from 'lucide-react';
import type { EventData } from '../types';

type EventSuccessProps = {
  eventData: EventData;
  onStartOver: () => void;
};

export function EventSuccess({ eventData, onStartOver }: EventSuccessProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[#4CAF50] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="mb-2">Event Created Successfully</h1>
              <p className="text-[#333333]">
                Your event has been added to the schedule
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16 p-8 bg-[#F5F5F5]">
          <h2 className="mb-8">Event Details</h2>
          <div className="space-y-6">
            <div>
              <div className="text-[#333333] mb-2">Event Name</div>
              <div>{eventData.name}</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#333333] mb-2">
                <Calendar className="w-4 h-4" />
                <span>Date</span>
              </div>
              <div>
                {new Date(eventData.startDate).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })}
                {' - '}
                {new Date(eventData.finishDate).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#333333] mb-2">
                <MapPin className="w-4 h-4" />
                <span>Location</span>
              </div>
              <div>{eventData.location}</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#333333] mb-2">
                <FileText className="w-4 h-4" />
                <span>Requirements</span>
              </div>
              <div>{eventData.requirements}</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#333333] mb-2">
                <Users className="w-4 h-4" />
                <span>Average Attendee Profile</span>
              </div>
              <div>{eventData.averageAttendeeProfile}</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#333333] mb-2">
                <Target className="w-4 h-4" />
                <span>Goals</span>
              </div>
              <div>{eventData.goals}</div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#333333] mb-2">
                <Layers className="w-4 h-4" />
                <span>Scope</span>
              </div>
              <div>{eventData.scope}</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={onStartOver}
            className="w-full px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            Create Another Event
          </button>
          <div className="text-center">
            <a
              href="#"
              className="text-[#333333] hover:text-[#1E1E1E] transition-colors"
            >
              View All Events
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}