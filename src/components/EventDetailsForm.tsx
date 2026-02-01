import React, { useState } from 'react';
import { Calendar, MapPin, FileText, Tag, Users, Target, Layers, AlertCircle } from 'lucide-react';
import type { EventData } from '../types';

type EventDetailsFormProps = {
  onSubmit: (data: EventData) => void;
  initialData: EventData | null;
  validationError?: string | null;
};

export function EventDetailsForm({ onSubmit, initialData, validationError }: EventDetailsFormProps) {
  // Helper functions to convert between dd/mm/yyyy and yyyy-mm-dd
  const formatToDisplay = (isoDate: string) => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  };

  const formatToISO = (displayDate: string) => {
    if (!displayDate) return '';
    const [day, month, year] = displayDate.split('/');
    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState<EventData>({
    name: initialData?.name || '',
    startDate: initialData?.startDate || '',
    finishDate: initialData?.finishDate || '',
    location: initialData?.location || '',
    requirements: initialData?.requirements || '',
    averageAttendeeProfile: initialData?.averageAttendeeProfile || '',
    goals: initialData?.goals || '',
    scope: initialData?.scope || '',
  });

  // Display values for date fields in dd/mm/yyyy format
  const [displayDates, setDisplayDates] = useState({
    startDate: formatToDisplay(initialData?.startDate || ''),
    finishDate: formatToDisplay(initialData?.finishDate || ''),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Convert display dates to ISO format before submitting
    const submissionData = {
      ...formData,
      startDate: formatToISO(displayDates.startDate),
      finishDate: formatToISO(displayDates.finishDate),
    };
    onSubmit(submissionData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Only allow numbers and slashes
    const cleaned = value.replace(/[^\d/]/g, '');
    setDisplayDates((prev) => ({ ...prev, [name]: cleaned }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-16">
          <h1 className="mb-8">Create Event</h1>
          <p className="text-[#333333]">
            Enter the event details below. The system will check for potential
            scheduling conflicts and validate your event requirements.
          </p>
          
          {/* Validation Error Display (Flow C) */}
          {validationError && (
            <div className="mt-6 p-4 bg-[#FFEBEE] border border-[#F44336] flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#F44336] mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="text-[#F44336] font-medium mb-1">Invalid Event Details</h3>
                <p className="text-[#333333] text-sm">{validationError}</p>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label htmlFor="name" className="flex items-center gap-2 mb-4">
              <Tag className="w-4 h-4" />
              Event Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors"
              placeholder="Enter event name"
            />
          </div>

          <div>
            <label htmlFor="startDate" className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4" />
              Start Date
            </label>
            <input
              type="text"
              id="startDate"
              name="startDate"
              value={displayDates.startDate}
              onChange={handleDateChange}
              required
              placeholder="dd/mm/yyyy"
              pattern="\d{2}/\d{2}/\d{4}"
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="finishDate" className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4" />
              Finish Date
            </label>
            <input
              type="text"
              id="finishDate"
              name="finishDate"
              value={displayDates.finishDate}
              onChange={handleDateChange}
              required
              placeholder="dd/mm/yyyy"
              pattern="\d{2}/\d{2}/\d{4}"
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="location" className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4" />
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors"
              placeholder="Enter event location"
            />
          </div>

          <div>
            <label htmlFor="requirements" className="flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4" />
              Requirements
            </label>
            <textarea
              id="requirements"
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors resize-none"
              placeholder="Describe event requirements (e.g., budget, capacity, special needs)"
            />
          </div>

          <div>
            <label htmlFor="averageAttendeeProfile" className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4" />
              Average Attendee Profile
            </label>
            <input
              type="text"
              id="averageAttendeeProfile"
              name="averageAttendeeProfile"
              value={formData.averageAttendeeProfile}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors"
              placeholder="Describe the typical attendee (e.g., professionals, age 25-40, tech industry)"
            />
          </div>

          <div>
            <label htmlFor="goals" className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4" />
              Goals
            </label>
            <textarea
              id="goals"
              name="goals"
              value={formData.goals}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors resize-none"
              placeholder="What are the main objectives for this event?"
            />
          </div>

          <div>
            <label htmlFor="scope" className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4" />
              Scope
            </label>
            <textarea
              id="scope"
              name="scope"
              value={formData.scope}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none transition-colors resize-none"
              placeholder="Define the scope and scale of the event"
            />
          </div>

          <div className="pt-8">
            <button
              type="submit"
              className="w-full px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}