import React, { useState } from 'react';
import { 
  Edit, 
  RotateCcw, 
  CheckCircle2, 
  Target, 
  DollarSign, 
  Calendar,
  TrendingUp,
  Users,
  Zap,
  FileText,
  BarChart3,
  Megaphone
} from 'lucide-react';
import type { CampaignProposalData, ChannelAllocation, TimelinePhase, CreativeConcept, KPI } from '../types';

// Re-export as component name for backwards compatibility
export type CampaignProposal = CampaignProposalData;

type CampaignProposalProps = {
  proposal: CampaignProposalData;
  onAccept: () => void;
  onModifyParameters: () => void;
  onManualEdit: () => void;
  isEditable?: boolean;
};

export function CampaignProposal({ 
  proposal, 
  onAccept, 
  onModifyParameters, 
  onManualEdit,
  isEditable = false
}: CampaignProposalProps) {
  const [isEditing, setIsEditing] = useState(isEditable);
  const [editedProposal, setEditedProposal] = useState(proposal);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleChannelBudgetChange = (index: number, value: string) => {
    const newBudget = parseFloat(value) || 0;
    const totalBudget = parseFloat(proposal.parameters.totalBudget);
    const newChannels = [...editedProposal.channelStrategy];
    newChannels[index] = {
      ...newChannels[index],
      budget: newBudget,
      percentage: (newBudget / totalBudget) * 100
    };
    setEditedProposal({ ...editedProposal, channelStrategy: newChannels });
  };

  const handleChannelRationaleChange = (index: number, value: string) => {
    const newChannels = [...editedProposal.channelStrategy];
    newChannels[index] = { ...newChannels[index], rationale: value };
    setEditedProposal({ ...editedProposal, channelStrategy: newChannels });
  };

  const handleKPIChange = (index: number, field: 'target' | 'measurement', value: string) => {
    const newKPIs = [...editedProposal.kpis];
    newKPIs[index] = { ...newKPIs[index], [field]: value };
    setEditedProposal({ ...editedProposal, kpis: newKPIs });
  };

  const handleSaveEdits = () => {
    setIsEditing(false);
    // In a real app, this would save the edited proposal
  };

  const displayProposal = isEditing ? editedProposal : proposal;

  return (
    <div className="min-h-screen p-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="mb-4">Campaign Proposal</h1>
              <p className="text-[#333333]">
                {proposal.parameters.campaignName}
              </p>
            </div>
            <div className="text-right text-sm text-[#333333]">
              <div>Proposal ID: {proposal.proposalId}</div>
              <div>Generated: {proposal.generatedDate}</div>
            </div>
          </div>

          {/* Action Buttons */}
          {!isEditing ? (
            <div className="flex gap-4">
              <button
                onClick={onAccept}
                className="px-8 py-4 bg-[#4CAF50] text-white hover:bg-[#45A049] transition-colors flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                Accept Proposal
              </button>
              <button
                onClick={onManualEdit}
                className="px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-2"
              >
                <Edit className="w-5 h-5" />
                Edit Manually
              </button>
              <button
                onClick={onModifyParameters}
                className="px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Modify Parameters
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <button
                onClick={handleSaveEdits}
                className="px-8 py-4 bg-[#4CAF50] text-white hover:bg-[#45A049] transition-colors flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                Save Changes
              </button>
              <button
                onClick={() => {
                  setEditedProposal(proposal);
                  setIsEditing(false);
                }}
                className="px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
              >
                Cancel Editing
              </button>
            </div>
          )}
        </div>

        {/* Campaign Overview */}
        <div className="mb-12 border border-[#F5F5F5]">
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <h2 className="flex items-center gap-3">
              <Megaphone className="w-6 h-6" />
              Campaign Overview
            </h2>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-[#333333] mb-2">Product/Service</div>
                <div className="text-[#1E1E1E]">{proposal.parameters.productService}</div>
              </div>
              <div>
                <div className="text-[#333333] mb-2">Primary Objective</div>
                <div className="text-[#1E1E1E]">{proposal.parameters.primaryObjective}</div>
              </div>
              <div className="col-span-2">
                <div className="text-[#333333] mb-2">Key Message</div>
                <div className="text-[#1E1E1E]">{proposal.parameters.keyMessage}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Target Audience */}
        <div className="mb-12 border border-[#F5F5F5]">
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <h2 className="flex items-center gap-3">
              <Target className="w-6 h-6" />
              Target Audience
            </h2>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-[#333333] mb-2">Age Range</div>
                <div className="text-[#1E1E1E]">{proposal.parameters.ageRange}</div>
              </div>
              <div>
                <div className="text-[#333333] mb-2">Geography</div>
                <div className="text-[#1E1E1E]">{proposal.parameters.geography}</div>
              </div>
              <div>
                <div className="text-[#333333] mb-2">Duration</div>
                <div className="text-[#1E1E1E]">{proposal.parameters.duration}</div>
              </div>
            </div>
            <div>
              <div className="text-[#333333] mb-2">Audience Description</div>
              <div className="text-[#1E1E1E]">{proposal.parameters.targetAudience}</div>
            </div>
          </div>
        </div>

        {/* Budget Allocation */}
        <div className="mb-12 border border-[#F5F5F5]">
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-3">
                <DollarSign className="w-6 h-6" />
                Budget Allocation
              </h2>
              <div className="text-[#1E1E1E]">
                Total: {formatCurrency(parseFloat(proposal.parameters.totalBudget))}
              </div>
            </div>
          </div>
          <div className="p-8">
            <div className="space-y-6">
              {displayProposal.channelStrategy.map((channel, index) => (
                <div key={index} className="border border-[#F5F5F5] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3>{channel.channel}</h3>
                    <div className="flex items-center gap-4">
                      {isEditing ? (
                        <input
                          type="number"
                          value={channel.budget}
                          onChange={(e) => handleChannelBudgetChange(index, e.target.value)}
                          className="w-32 px-3 py-2 bg-[#F5F5F5] border border-[#1E1E1E] focus:outline-none"
                        />
                      ) : (
                        <span className="text-[#1E1E1E]">{formatCurrency(channel.budget)}</span>
                      )}
                      <span className="text-[#333333]">({channel.percentage.toFixed(1)}%)</span>
                    </div>
                  </div>
                  <div className="h-2 bg-[#F5F5F5] mb-4">
                    <div
                      className="h-full bg-[#1E1E1E]"
                      style={{ width: `${channel.percentage}%` }}
                    />
                  </div>
                  {isEditing ? (
                    <textarea
                      value={channel.rationale}
                      onChange={(e) => handleChannelRationaleChange(index, e.target.value)}
                      className="w-full px-3 py-2 bg-[#F5F5F5] border border-[#1E1E1E] focus:outline-none resize-none"
                      rows={2}
                    />
                  ) : (
                    <p className="text-[#333333]">{channel.rationale}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-12 border border-[#F5F5F5]">
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <h2 className="flex items-center gap-3">
              <Calendar className="w-6 h-6" />
              Campaign Timeline
            </h2>
          </div>
          <div className="p-8">
            <div className="space-y-6">
              {proposal.timeline.map((phase, index) => (
                <div key={index} className="flex gap-6">
                  <div className="w-32 flex-shrink-0">
                    <div className="text-[#333333] text-sm mb-1">Phase {index + 1}</div>
                    <div className="text-[#1E1E1E]">{phase.duration}</div>
                  </div>
                  <div className="flex-1 border-l-4 border-[#1E1E1E] pl-6">
                    <h3 className="mb-4">{phase.phase}</h3>
                    <ul className="space-y-2">
                      {phase.activities.map((activity, actIndex) => (
                        <li key={actIndex} className="text-[#333333] flex items-start gap-2">
                          <span className="text-[#1E1E1E] mt-1">•</span>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Creative Strategy */}
        <div className="mb-12 border border-[#F5F5F5]">
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <h2 className="flex items-center gap-3">
              <Zap className="w-6 h-6" />
              Creative Strategy
            </h2>
          </div>
          <div className="p-8">
            <div className="space-y-8">
              {proposal.creativeStrategy.map((concept, index) => (
                <div key={index} className="border border-[#F5F5F5] p-6">
                  <h3 className="mb-3">{concept.title}</h3>
                  <p className="text-[#333333] mb-4">{concept.description}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm text-[#333333]">Formats:</span>
                    {concept.formats.map((format, fIndex) => (
                      <span key={fIndex} className="px-3 py-1 bg-[#F5F5F5] text-sm">
                        {format}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KPIs & Metrics */}
        <div className="mb-12 border border-[#F5F5F5]">
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <h2 className="flex items-center gap-3">
              <BarChart3 className="w-6 h-6" />
              Key Performance Indicators
            </h2>
          </div>
          <div className="p-8">
            <div className="space-y-4">
              {displayProposal.kpis.map((kpi, index) => (
                <div key={index} className="grid grid-cols-3 gap-6 items-center border-b border-[#F5F5F5] pb-4 last:border-0">
                  <div>
                    <div className="text-[#1E1E1E]">{kpi.metric}</div>
                  </div>
                  <div>
                    <div className="text-[#333333] text-sm mb-1">Target</div>
                    {isEditing ? (
                      <input
                        type="text"
                        value={kpi.target}
                        onChange={(e) => handleKPIChange(index, 'target', e.target.value)}
                        className="w-full px-3 py-2 bg-[#F5F5F5] border border-[#1E1E1E] focus:outline-none"
                      />
                    ) : (
                      <div className="text-[#1E1E1E]">{kpi.target}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-[#333333] text-sm mb-1">Measurement</div>
                    {isEditing ? (
                      <input
                        type="text"
                        value={kpi.measurement}
                        onChange={(e) => handleKPIChange(index, 'measurement', e.target.value)}
                        className="w-full px-3 py-2 bg-[#F5F5F5] border border-[#1E1E1E] focus:outline-none"
                      />
                    ) : (
                      <div className="text-[#333333]">{kpi.measurement}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expected Outcomes */}
        <div className="border border-[#F5F5F5]">
          <div className="p-8 bg-[#F5F5F5] border-b border-[#1E1E1E]">
            <h2 className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6" />
              Expected Outcomes
            </h2>
          </div>
          <div className="p-8">
            <ul className="space-y-3">
              {proposal.expectedOutcomes.map((outcome, index) => (
                <li key={index} className="flex items-start gap-3 text-[#333333]">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
