import React, { useState } from 'react';
import { Target, DollarSign, TrendingUp, Calendar, Users, Lightbulb } from 'lucide-react';
import type { CampaignParametersData } from '../types';

// Re-export as component name for backwards compatibility
export type CampaignParameters = CampaignParametersData;

type CampaignParametersProps = {
  onSubmit: (params: CampaignParametersData) => void;
  initialData?: CampaignParametersData;
};

const CHANNEL_OPTIONS = [
  'Social Media (Meta)',
  'Social Media (LinkedIn)',
  'Social Media (Twitter/X)',
  'Google Ads',
  'Display Advertising',
  'Email Marketing',
  'Influencer Marketing',
  'Content Marketing',
  'Video Advertising',
  'Native Advertising'
];

export function CampaignParameters({ onSubmit, initialData }: CampaignParametersProps) {
  const [formData, setFormData] = useState<CampaignParametersData>(
    initialData || {
      campaignName: '',
      targetAudience: '',
      ageRange: '',
      geography: '',
      totalBudget: '',
      duration: '',
      primaryObjective: '',
      secondaryObjectives: '',
      productService: '',
      keyMessage: '',
      channels: [],
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleChannelToggle = (channel: string) => {
    setFormData((prev) => ({
      ...prev,
      channels: prev.channels.includes(channel)
        ? prev.channels.filter((c) => c !== channel)
        : [...prev.channels, channel],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isModifying = !!initialData;

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-white">
      <div className="w-full max-w-4xl">
        <div className="mb-16">
          <h1 className="mb-8">
            {isModifying ? 'Modify Campaign Parameters' : 'Plan Ad Campaign'}
          </h1>
          <p className="text-[#333333]">
            {isModifying
              ? 'Adjust the parameters below and regenerate the campaign proposal.'
              : 'Provide the campaign parameters to generate an AI-powered campaign proposal.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Campaign Overview */}
          <div>
            <h2 className="mb-8">Campaign Overview</h2>
            <div className="space-y-8">
              <div>
                <label htmlFor="campaignName" className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4" />
                  Campaign Name *
                </label>
                <input
                  type="text"
                  id="campaignName"
                  name="campaignName"
                  value={formData.campaignName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none"
                  placeholder="e.g., Summer Product Launch 2025"
                />
              </div>

              <div>
                <label htmlFor="productService" className="mb-4 block">
                  Product/Service *
                </label>
                <input
                  type="text"
                  id="productService"
                  name="productService"
                  value={formData.productService}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none"
                  placeholder="What are you promoting?"
                />
              </div>

              <div>
                <label htmlFor="keyMessage" className="mb-4 block">
                  Key Message *
                </label>
                <textarea
                  id="keyMessage"
                  name="keyMessage"
                  value={formData.keyMessage}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none resize-none"
                  placeholder="Main message you want to communicate to your audience"
                />
              </div>
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <h2 className="mb-8">Target Audience</h2>
            <div className="space-y-8">
              <div>
                <label htmlFor="targetAudience" className="flex items-center gap-2 mb-4">
                  <Target className="w-4 h-4" />
                  Audience Description *
                </label>
                <textarea
                  id="targetAudience"
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none resize-none"
                  placeholder="e.g., Tech-savvy professionals interested in productivity tools"
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label htmlFor="ageRange" className="flex items-center gap-2 mb-4">
                    <Users className="w-4 h-4" />
                    Age Range *
                  </label>
                  <select
                    id="ageRange"
                    name="ageRange"
                    value={formData.ageRange}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none"
                  >
                    <option value="">Select age range</option>
                    <option value="18-24">18-24</option>
                    <option value="25-34">25-34</option>
                    <option value="35-44">35-44</option>
                    <option value="45-54">45-54</option>
                    <option value="55-64">55-64</option>
                    <option value="65+">65+</option>
                    <option value="18-44">18-44</option>
                    <option value="25-54">25-54</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="geography" className="mb-4 block">
                    Geography *
                  </label>
                  <input
                    type="text"
                    id="geography"
                    name="geography"
                    value={formData.geography}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none"
                    placeholder="e.g., United States, California"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Budget & Timeline */}
          <div>
            <h2 className="mb-8">Budget & Timeline</h2>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <label htmlFor="totalBudget" className="flex items-center gap-2 mb-4">
                  <DollarSign className="w-4 h-4" />
                  Total Budget (USD) *
                </label>
                <input
                  type="text"
                  id="totalBudget"
                  name="totalBudget"
                  value={formData.totalBudget}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none"
                  placeholder="e.g., 50000"
                />
              </div>

              <div>
                <label htmlFor="duration" className="flex items-center gap-2 mb-4">
                  <Calendar className="w-4 h-4" />
                  Campaign Duration *
                </label>
                <select
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none"
                >
                  <option value="">Select duration</option>
                  <option value="2 weeks">2 weeks</option>
                  <option value="1 month">1 month</option>
                  <option value="2 months">2 months</option>
                  <option value="3 months">3 months</option>
                  <option value="6 months">6 months</option>
                  <option value="12 months">12 months</option>
                </select>
              </div>
            </div>
          </div>

          {/* Objectives */}
          <div>
            <h2 className="mb-8">Campaign Objectives</h2>
            <div className="space-y-8">
              <div>
                <label htmlFor="primaryObjective" className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4" />
                  Primary Objective *
                </label>
                <select
                  id="primaryObjective"
                  name="primaryObjective"
                  value={formData.primaryObjective}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none"
                >
                  <option value="">Select primary objective</option>
                  <option value="Brand Awareness">Brand Awareness</option>
                  <option value="Lead Generation">Lead Generation</option>
                  <option value="Sales Conversion">Sales Conversion</option>
                  <option value="Website Traffic">Website Traffic</option>
                  <option value="Customer Engagement">Customer Engagement</option>
                  <option value="App Downloads">App Downloads</option>
                  <option value="Product Launch">Product Launch</option>
                </select>
              </div>

              <div>
                <label htmlFor="secondaryObjectives" className="mb-4 block">
                  Secondary Objectives
                </label>
                <textarea
                  id="secondaryObjectives"
                  name="secondaryObjectives"
                  value={formData.secondaryObjectives}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-[#1E1E1E] focus:outline-none resize-none"
                  placeholder="Any additional objectives (optional)"
                />
              </div>
            </div>
          </div>

          {/* Advertising Channels */}
          <div>
            <h2 className="mb-8">Advertising Channels *</h2>
            <p className="text-[#333333] mb-6">Select at least one channel</p>
            <div className="grid grid-cols-2 gap-4">
              {CHANNEL_OPTIONS.map((channel) => (
                <label
                  key={channel}
                  className="flex items-center gap-3 p-4 bg-[#F5F5F5] cursor-pointer hover:bg-[#E0E0E0] transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={formData.channels.includes(channel)}
                    onChange={() => handleChannelToggle(channel)}
                    className="w-5 h-5"
                  />
                  <span>{channel}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-8">
            <button
              type="submit"
              disabled={formData.channels.length === 0}
              className="w-full px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors disabled:bg-[#E0E0E0] disabled:text-[#999999] disabled:cursor-not-allowed"
            >
              {isModifying ? 'Regenerate Campaign Proposal' : 'Generate Campaign Proposal'}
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
