import React from 'react';
import { CheckCircle2, Download, Mail, User, Phone, Building2, Briefcase, Calendar, MapPin } from 'lucide-react';
import type { RegistrationData } from '../types';

type RegistrationSuccessProps = {
  registrationData: RegistrationData;
  onNewRegistration: () => void;
};

export function RegistrationSuccess({ registrationData, onNewRegistration }: RegistrationSuccessProps) {
  const confirmationNumber = `REG-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
  const registrationDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const handleDownload = () => {
    // Create a simple text representation for download
    const content = `
REGISTRATION CONFIRMATION
Tech Innovation Summit 2025

Confirmation Number: ${confirmationNumber}
Registration Date: ${registrationDate}

ATTENDEE INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: ${registrationData.firstName} ${registrationData.lastName}
Email: ${registrationData.email}
Phone: ${registrationData.phone}
${registrationData.company ? `Company: ${registrationData.company}` : ''}
${registrationData.jobTitle ? `Job Title: ${registrationData.jobTitle}` : ''}
${registrationData.dietaryRestrictions ? `Dietary Restrictions: ${registrationData.dietaryRestrictions}` : ''}

EVENT DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Event: Tech Innovation Summit 2025
Dates: June 15-17, 2025
Location: San Francisco Convention Center
Time: 9:00 AM - 6:00 PM daily

Please save this confirmation for your records.
We look forward to seeing you at the event!

For questions, contact: events@planeo.com
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `registration-confirmation-${confirmationNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-white">
      <div className="w-full max-w-3xl">
        {/* Success Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#4CAF50] mb-8">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="mb-8">Registration Confirmed</h1>
          <p className="text-[#333333]">
            Your registration has been successfully submitted. A confirmation email has been sent to{' '}
            <span className="text-[#1E1E1E]">{registrationData.email}</span>
          </p>
        </div>

        {/* Confirmation Summary */}
        <div className="border border-[#F5F5F5] mb-12">
          {/* Header */}
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <div className="flex items-center justify-between mb-4">
              <h2>Registration Summary</h2>
              <button
                onClick={handleDownload}
                className="px-6 py-3 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Confirmation
              </button>
            </div>
            <div className="flex items-center gap-8 text-sm text-[#333333]">
              <div>
                <span className="block mb-1">Confirmation Number</span>
                <span className="text-[#1E1E1E]">{confirmationNumber}</span>
              </div>
              <div>
                <span className="block mb-1">Registration Date</span>
                <span className="text-[#1E1E1E]">{registrationDate}</span>
              </div>
            </div>
          </div>

          {/* Attendee Information */}
          <div className="p-8">
            <h3 className="mb-8">Attendee Information</h3>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 text-[#333333] mb-2">
                  <User className="w-4 h-4" />
                  Name
                </div>
                <div className="text-[#1E1E1E]">
                  {registrationData.firstName} {registrationData.lastName}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#333333] mb-2">
                  <Mail className="w-4 h-4" />
                  Email
                </div>
                <div className="text-[#1E1E1E]">{registrationData.email}</div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#333333] mb-2">
                  <Phone className="w-4 h-4" />
                  Phone
                </div>
                <div className="text-[#1E1E1E]">{registrationData.phone}</div>
              </div>

              {registrationData.company && (
                <div>
                  <div className="flex items-center gap-2 text-[#333333] mb-2">
                    <Building2 className="w-4 h-4" />
                    Company
                  </div>
                  <div className="text-[#1E1E1E]">{registrationData.company}</div>
                </div>
              )}

              {registrationData.jobTitle && (
                <div>
                  <div className="flex items-center gap-2 text-[#333333] mb-2">
                    <Briefcase className="w-4 h-4" />
                    Job Title
                  </div>
                  <div className="text-[#1E1E1E]">{registrationData.jobTitle}</div>
                </div>
              )}

              {registrationData.dietaryRestrictions && (
                <div className="col-span-2">
                  <div className="text-[#333333] mb-2">Dietary Restrictions</div>
                  <div className="text-[#1E1E1E]">{registrationData.dietaryRestrictions}</div>
                </div>
              )}
            </div>
          </div>

          {/* Event Details */}
          <div className="p-8 bg-[#F5F5F5] border-t border-[#1E1E1E]">
            <h3 className="mb-8">Event Details</h3>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-[#333333] mb-2">Event Name</div>
                <div className="text-[#1E1E1E]">Tech Innovation Summit 2025</div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#333333] mb-2">
                  <Calendar className="w-4 h-4" />
                  Dates
                </div>
                <div className="text-[#1E1E1E]">15/06/2025 - 17/06/2025</div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#333333] mb-2">
                  <MapPin className="w-4 h-4" />
                  Location
                </div>
                <div className="text-[#1E1E1E]">San Francisco Convention Center</div>
              </div>

              <div>
                <div className="text-[#333333] mb-2">Time</div>
                <div className="text-[#1E1E1E]">9:00 AM - 6:00 PM daily</div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="p-8 bg-[#F5F5F5] mb-12">
          <h3 className="mb-6">What's Next?</h3>
          <ul className="space-y-4 text-[#333333]">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 flex items-center justify-center bg-[#1E1E1E] text-white text-sm mt-0.5">
                1
              </div>
              <div>
                <span className="text-[#1E1E1E]">Check your email</span> - You'll receive a confirmation email with your registration details and event information.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 flex items-center justify-center bg-[#1E1E1E] text-white text-sm mt-0.5">
                2
              </div>
              <div>
                <span className="text-[#1E1E1E]">Save your confirmation</span> - Keep this confirmation number for your records. You may need it for check-in.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 flex items-center justify-center bg-[#1E1E1E] text-white text-sm mt-0.5">
                3
              </div>
              <div>
                <span className="text-[#1E1E1E]">Prepare for the event</span> - We'll send additional information about the schedule and logistics closer to the event date.
              </div>
            </li>
          </ul>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={onNewRegistration}
            className="px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
          >
            Register Another Attendee
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-[#333333]">
          <p>Questions? Contact us at events@planeo.com</p>
        </div>
      </div>
    </div>
  );
}
