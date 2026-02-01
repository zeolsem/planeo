import React from 'react';
import { AlertTriangle, Calendar, MapPin } from 'lucide-react';
import type { CollidingEvent, EventData } from '../types';

type CollisionDetectedProps = {
  collidingEvents: CollidingEvent[];
  eventData: EventData;
  onRegenerate: () => void;
  onDecline: () => void;
  onCreateAnyway: () => void;
};

export function CollisionDetected({
  collidingEvents,
  eventData,
  onRegenerate,
  onDecline,
  onCreateAnyway,
}: CollisionDetectedProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[#FF9800] flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="mb-2">Event Collision Detected</h1>
              <p className="text-[#333333]">
                The following events conflict with your proposed date
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12 p-8 bg-[#F5F5F5]">
          <h2 className="mb-6">Your Event</h2>
          <div className="space-y-4">
            <div>
              <div className="text-[#333333] mb-2">Event Name</div>
              <div>{eventData.name}</div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#333333]" />
              <span className="text-[#333333]">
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
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#333333]" />
              <span className="text-[#333333]">{eventData.location}</span>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="mb-8">Conflicting Events</h2>
          <div className="space-y-4">
            {collidingEvents.map((event) => (
              <div
                key={event.id}
                className="p-6 bg-white border border-[#1E1E1E]/10"
              >
                <div className="mb-4">{event.name}</div>
                <div className="flex items-center gap-6 text-[#333333]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(event.date).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onDecline}
            className="flex-1 px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
          >
            Cancel Event
          </button>
          <button
            onClick={onCreateAnyway}
            className="flex-1 px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
          >
            Create Anyway
          </button>
          <button
            onClick={onRegenerate}
            className="flex-1 px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            Choose Another Date
          </button>
        </div>
      </div>
    </div>
  );
}