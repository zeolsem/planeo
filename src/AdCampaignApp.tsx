/**
 * AdCampaignApp - Plan Ad Campaign Use Case
 * 
 * Main Flow:
 * 1. System asks for campaign parameters (target audience, budget, objectives, etc.)
 * 2. Actor provides the campaign parameters
 * 3. System generates a draft campaign proposal
 * 4. System presents the campaign proposal
 * 5. Actor is satisfied with the proposal - use-case ends with success
 * 
 * Flow A: Actor rejects proposal and modifies parameters - regenerate
 * Flow B: Actor rejects proposal and edits manually - direct edit mode
 */

import React, { useState, useCallback } from 'react';
import { CampaignParameters } from './components/CampaignParameters';
import { CampaignProposal } from './components/CampaignProposal';
import { CampaignSuccess } from './components/CampaignSuccess';
import { AppHeader } from './components/layout/AppHeader';
import { LoadingOverlay } from './components/ui/Loading';
import type { 
  CampaignParametersData, 
  CampaignProposalData,
  CampaignScreenState 
} from './types';

export default function AdCampaignApp() {
  const [currentScreen, setCurrentScreen] = useState<CampaignScreenState>('parameters');
  const [campaignParameters, setCampaignParameters] = useState<CampaignParametersData | null>(null);
  const [campaignProposal, setCampaignProposal] = useState<CampaignProposalData | null>(null);
  const [isEditingProposal, setIsEditingProposal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  // Generate a comprehensive campaign proposal based on parameters
  const generateProposal = useCallback((params: CampaignParametersData): CampaignProposalData => {
    const totalBudget = parseFloat(params.totalBudget);
    
    // Generate channel allocations based on selected channels
    const channelAllocations = params.channels.map((channel) => {
      let percentage = 0;
      let rationale = '';
      
      // Assign budgets based on channel type
      if (channel.includes('LinkedIn')) {
        percentage = 25;
        rationale = 'LinkedIn is ideal for B2B lead generation with high-quality professional audience targeting capabilities.';
      } else if (channel.includes('Google Ads')) {
        percentage = 20;
        rationale = 'Search ads capture high-intent users actively looking for project management solutions.';
      } else if (channel.includes('Meta')) {
        percentage = 15;
        rationale = 'Meta platforms provide extensive reach and detailed audience segmentation options.';
      } else if (channel.includes('Display')) {
        percentage = 15;
        rationale = 'Display advertising builds brand awareness across relevant professional websites.';
      } else if (channel.includes('Content')) {
        percentage = 15;
        rationale = 'Content marketing establishes thought leadership and drives organic traffic.';
      } else if (channel.includes('Email')) {
        percentage = 10;
        rationale = 'Email campaigns nurture leads and maintain engagement with prospects.';
      } else {
        percentage = 10;
        rationale = 'Supporting channel to diversify reach and engagement opportunities.';
      }
      
      return {
        channel,
        budget: (totalBudget * percentage) / 100,
        percentage,
        rationale
      };
    });

    // Normalize percentages to 100%
    const totalPercentage = channelAllocations.reduce((sum, ch) => sum + ch.percentage, 0);
    const normalizedAllocations = channelAllocations.map(ch => ({
      ...ch,
      percentage: (ch.percentage / totalPercentage) * 100,
      budget: (totalBudget * ((ch.percentage / totalPercentage) * 100)) / 100
    }));

    return {
      parameters: params,
      proposalId: `CAMP-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      generatedDate: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      channelStrategy: normalizedAllocations,
      timeline: [
        {
          phase: 'Campaign Setup & Launch',
          duration: 'Weeks 1-2',
          activities: [
            'Finalize creative assets and ad copy',
            'Set up tracking pixels and conversion tracking',
            'Configure advertising accounts and campaigns',
            'Launch initial campaign phase with conservative budgets',
            'Begin A/B testing of ad variations'
          ]
        },
        {
          phase: 'Optimization & Scaling',
          duration: 'Weeks 3-8',
          activities: [
            'Analyze performance data and identify winning variations',
            'Scale budget to top-performing channels and audiences',
            'Refine targeting based on conversion data',
            'Implement retargeting campaigns for engaged users',
            'Weekly performance reviews and adjustments'
          ]
        },
        {
          phase: 'Final Push & Analysis',
          duration: 'Weeks 9-12',
          activities: [
            'Maximize spend on validated high-ROI channels',
            'Launch final creative variations and special offers',
            'Capture remaining warm leads with aggressive retargeting',
            'Compile comprehensive performance report',
            'Document learnings and recommendations for future campaigns'
          ]
        }
      ],
      creativeStrategy: [
        {
          title: 'Hero Campaign: "Work Smarter"',
          description: 'Primary campaign highlighting the AI-powered automation features that save teams time. Emphasizes efficiency gains and productivity improvements with data-driven messaging.',
          formats: ['Video ads (15s, 30s)', 'Carousel ads', 'Static display ads', 'Landing page']
        },
        {
          title: 'Social Proof Campaign',
          description: 'Leverages customer testimonials and case studies showing real results. Features recognizable brands and quantifiable success metrics to build trust.',
          formats: ['Testimonial videos', 'Infographic ads', 'LinkedIn sponsored content']
        },
        {
          title: 'Feature Education Series',
          description: 'Educational content demonstrating specific product capabilities through short how-to videos and interactive demos. Positions product as solution to common pain points.',
          formats: ['Tutorial videos', 'Interactive demos', 'Blog content', 'Webinars']
        }
      ],
      kpis: [
        {
          metric: 'Qualified Leads',
          target: params.primaryObjective === 'Lead Generation' ? '2,500 leads' : '1,500 leads',
          measurement: 'Form submissions and demo requests tracked via CRM'
        },
        {
          metric: 'Cost Per Lead (CPL)',
          target: '$30 or below',
          measurement: 'Total ad spend divided by qualified leads generated'
        },
        {
          metric: 'Click-Through Rate (CTR)',
          target: '2.5% average across channels',
          measurement: 'Clicks divided by impressions in ad platform analytics'
        },
        {
          metric: 'Conversion Rate',
          target: '8% landing page conversion',
          measurement: 'Landing page visitors who complete lead form'
        },
        {
          metric: 'Return on Ad Spend (ROAS)',
          target: '3:1 or higher',
          measurement: 'Revenue from converted leads vs. total ad spend'
        },
        {
          metric: 'Brand Awareness Lift',
          target: '25% increase in branded search volume',
          measurement: 'Google Trends and search console data'
        }
      ],
      expectedOutcomes: [
        `Generate ${params.primaryObjective === 'Lead Generation' ? '2,500+' : '1,500+'} qualified leads in the ${params.targetAudience.split(' ').slice(0, 3).join(' ')} segment`,
        `Achieve cost per lead of $30 or below while maintaining lead quality standards`,
        `Build brand awareness with 500,000+ impressions across target demographics`,
        `Establish thought leadership through content marketing generating 10,000+ organic visits`,
        `Create reusable creative assets and audience insights for future campaigns`,
        `Develop comprehensive retargeting audiences for ongoing nurture campaigns`
      ]
    };
  }, []);

  // Step 2: Submit parameters and generate proposal (Step 3-4)
  const handleParametersSubmit = useCallback((params: CampaignParametersData) => {
    setCampaignParameters(params);
    setIsLoading(true);
    setLoadingMessage('Generating campaign proposal...');
    
    // Simulate AI processing time
    setTimeout(() => {
      const proposal = generateProposal(params);
      setCampaignProposal(proposal);
      setIsLoading(false);
      setCurrentScreen('proposal');
      setIsEditingProposal(false);
    }, 2000);
  }, [generateProposal]);

  // Step 5: Accept proposal - success
  const handleAcceptProposal = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage('Finalizing campaign...');
    
    setTimeout(() => {
      setIsLoading(false);
      setCurrentScreen('success');
    }, 1500);
  }, []);

  // Flow A: Modify parameters and regenerate
  const handleModifyParameters = useCallback(() => {
    setCurrentScreen('parameters');
    setIsEditingProposal(false);
  }, []);

  // Flow B: Enable manual editing of proposal
  const handleManualEdit = useCallback(() => {
    setIsEditingProposal(true);
    // Stay on proposal screen but enable editing
  }, []);

  // Start over from success or any point
  const handleStartOver = useCallback(() => {
    setCampaignParameters(null);
    setCampaignProposal(null);
    setCurrentScreen('parameters');
    setIsEditingProposal(false);
  }, []);

  // Get title based on current screen
  const getScreenTitle = () => {
    switch (currentScreen) {
      case 'parameters': return 'Plan Ad Campaign';
      case 'proposal': return isEditingProposal ? 'Edit Proposal' : 'Campaign Proposal';
      case 'success': return 'Campaign Approved';
      default: return 'Ad Campaign';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {isLoading && <LoadingOverlay message={loadingMessage} />}
      
      <AppHeader 
        title={getScreenTitle()} 
        subtitle="Marketing Platform"
      />
      
      <main>
        {currentScreen === 'parameters' && (
          <CampaignParameters
            onSubmit={handleParametersSubmit}
            initialData={campaignParameters || undefined}
          />
        )}

        {currentScreen === 'proposal' && campaignProposal && (
          <CampaignProposal
            proposal={campaignProposal}
            onAccept={handleAcceptProposal}
            onModifyParameters={handleModifyParameters}
            onManualEdit={handleManualEdit}
            isEditable={isEditingProposal}
          />
        )}

        {currentScreen === 'success' && campaignProposal && (
          <CampaignSuccess
            proposal={campaignProposal}
            onNewCampaign={handleStartOver}
          />
        )}
      </main>
    </div>
  );
}
