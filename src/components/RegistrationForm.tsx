import React, { useState } from 'react';
import { Mail, User, Phone, AlertCircle } from 'lucide-react';
import type { RegistrationData, ValidationErrors } from '../types';

type RegistrationFormProps = {
  onSubmit: (data: RegistrationData) => void;
  onCancel: () => void;
  validationErrors?: ValidationErrors<RegistrationData>;
  initialData?: RegistrationData;
};

export function RegistrationForm({ 
  onSubmit, 
  onCancel, 
  validationErrors = {},
  initialData 
}: RegistrationFormProps) {
  const [formData, setFormData] = useState<RegistrationData>(
    initialData || {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
      dietaryRestrictions: '',
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const hasErrors = Object.keys(validationErrors).length > 0;

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-white">
      <div className="w-full max-w-2xl">
        <div className="mb-16">
          <h1 className="mb-8">Event Registration</h1>
          <p className="text-[#333333]">
            Register for Tech Innovation Summit 2025. Please provide your information below.
          </p>
          {hasErrors && (
            <div className="mt-8 p-6 bg-[#FFEBEE] border border-[#F44336]">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#F44336] mt-1" />
                <div>
                  <h3 className="text-[#F44336] mb-2">Registration Data Invalid</h3>
                  <p className="text-[#333333]">
                    Please correct the errors below and try again.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* First Name */}
          <div>
            <label htmlFor="firstName" className="flex items-center gap-2 mb-4">
              <User className="w-4 h-4" />
              First Name *
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 bg-[#F5F5F5] border transition-colors ${
                validationErrors.firstName
                  ? 'border-[#F44336] bg-[#FFEBEE]'
                  : 'border-transparent focus:border-[#1E1E1E]'
              } focus:outline-none`}
              placeholder="Enter your first name"
            />
            {validationErrors.firstName && (
              <p className="mt-2 text-[#F44336] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className="flex items-center gap-2 mb-4">
              <User className="w-4 h-4" />
              Last Name *
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 bg-[#F5F5F5] border transition-colors ${
                validationErrors.lastName
                  ? 'border-[#F44336] bg-[#FFEBEE]'
                  : 'border-transparent focus:border-[#1E1E1E]'
              } focus:outline-none`}
              placeholder="Enter your last name"
            />
            {validationErrors.lastName && (
              <p className="mt-2 text-[#F44336] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.lastName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="flex items-center gap-2 mb-4">
              <Mail className="w-4 h-4" />
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 bg-[#F5F5F5] border transition-colors ${
                validationErrors.email
                  ? 'border-[#F44336] bg-[#FFEBEE]'
                  : 'border-transparent focus:border-[#1E1E1E]'
              } focus:outline-none`}
              placeholder="your.email@example.com"
            />
            {validationErrors.email && (
              <p className="mt-2 text-[#F44336] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="flex items-center gap-2 mb-4">
              <Phone className="w-4 h-4" />
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 bg-[#F5F5F5] border transition-colors ${
                validationErrors.phone
                  ? 'border-[#F44336] bg-[#FFEBEE]'
                  : 'border-transparent focus:border-[#1E1E1E]'
              } focus:outline-none`}
              placeholder="+1 (555) 123-4567"
            />
            {validationErrors.phone && (
              <p className="mt-2 text-[#F44336] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.phone}
              </p>
            )}
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className="mb-4 block">
              Company/Organization
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-[#F5F5F5] border transition-colors ${
                validationErrors.company
                  ? 'border-[#F44336] bg-[#FFEBEE]'
                  : 'border-transparent focus:border-[#1E1E1E]'
              } focus:outline-none`}
              placeholder="Enter your company name"
            />
            {validationErrors.company && (
              <p className="mt-2 text-[#F44336] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.company}
              </p>
            )}
          </div>

          {/* Job Title */}
          <div>
            <label htmlFor="jobTitle" className="mb-4 block">
              Job Title
            </label>
            <input
              type="text"
              id="jobTitle"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-[#F5F5F5] border transition-colors ${
                validationErrors.jobTitle
                  ? 'border-[#F44336] bg-[#FFEBEE]'
                  : 'border-transparent focus:border-[#1E1E1E]'
              } focus:outline-none`}
              placeholder="Enter your job title"
            />
            {validationErrors.jobTitle && (
              <p className="mt-2 text-[#F44336] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.jobTitle}
              </p>
            )}
          </div>

          {/* Dietary Restrictions */}
          <div>
            <label htmlFor="dietaryRestrictions" className="mb-4 block">
              Dietary Restrictions/Preferences
            </label>
            <textarea
              id="dietaryRestrictions"
              name="dietaryRestrictions"
              value={formData.dietaryRestrictions}
              onChange={handleChange}
              rows={3}
              className={`w-full px-4 py-3 bg-[#F5F5F5] border transition-colors ${
                validationErrors.dietaryRestrictions
                  ? 'border-[#F44336] bg-[#FFEBEE]'
                  : 'border-transparent focus:border-[#1E1E1E]'
              } focus:outline-none resize-none`}
              placeholder="Please list any dietary restrictions or preferences"
            />
            {validationErrors.dietaryRestrictions && (
              <p className="mt-2 text-[#F44336] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {validationErrors.dietaryRestrictions}
              </p>
            )}
          </div>

          <div className="pt-8 flex gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
            >
              Submit Registration
            </button>
          </div>
        </form>

        <p className="mt-8 text-sm text-[#333333]">
          * Required fields
        </p>
      </div>
    </div>
  );
}
