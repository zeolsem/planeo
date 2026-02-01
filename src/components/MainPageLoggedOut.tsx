import React from 'react';
import { Calendar, DollarSign, Users, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';

type MainPageLoggedOutProps = {
  onLogin: () => void;
};

export function MainPageLoggedOut({ onLogin }: MainPageLoggedOutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1E1E1E]" />
            <h2>Planeo</h2>
          </div>
          <button
            onClick={() => onLogin()}
            className="px-8 py-3 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors"
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-32">
        <div className="max-w-3xl">
          <h1 className="mb-8">
            Event Management<br />Made Simple
          </h1>
          <p className="text-[#333333] mb-12 text-xl">
            Planeo helps event organizers automate scheduling, manage expenses, plan campaigns, and handle registrations—all in one powerful platform.
          </p>
          <button
            onClick={() => onLogin()}
            className="px-12 py-5 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-3 text-lg"
          >
            Get Started
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#F5F5F5] py-24">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="mb-16 text-center">Everything You Need to Run Successful Events</h2>
          
          <div className="grid grid-cols-2 gap-12">
            {/* Feature 1 */}
            <div className="bg-white p-12 border border-[#F5F5F5]">
              <div className="w-16 h-16 bg-[#1E1E1E] flex items-center justify-center mb-8">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">Smart Event Creation</h3>
              <p className="text-[#333333] mb-6">
                Create events with automated collision detection, schedule management, and comprehensive activity planning.
              </p>
              <ul className="space-y-3 text-[#333333]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Automatic conflict detection
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Multi-activity scheduling
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Critical path analysis
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-12 border border-[#F5F5F5]">
              <div className="w-16 h-16 bg-[#1E1E1E] flex items-center justify-center mb-8">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">Expense Management</h3>
              <p className="text-[#333333] mb-6">
                Track and summarize event expenses automatically with intelligent categorization and reporting.
              </p>
              <ul className="space-y-3 text-[#333333]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Automatic expense categorization
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Real-time budget tracking
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Comprehensive summaries
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-12 border border-[#F5F5F5]">
              <div className="w-16 h-16 bg-[#1E1E1E] flex items-center justify-center mb-8">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">Registration System</h3>
              <p className="text-[#333333] mb-6">
                Streamline attendee registration with validation, confirmation summaries, and downloadable receipts.
              </p>
              <ul className="space-y-3 text-[#333333]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Form validation & error handling
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Instant confirmations
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  No account required
                </li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-12 border border-[#F5F5F5]">
              <div className="w-16 h-16 bg-[#1E1E1E] flex items-center justify-center mb-8">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-4">AI-Powered Campaigns</h3>
              <p className="text-[#333333] mb-6">
                Generate comprehensive ad campaign proposals with budget allocation, timelines, and KPI tracking.
              </p>
              <ul className="space-y-3 text-[#333333]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  AI-generated proposals
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Smart budget allocation
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50] flex-shrink-0 mt-0.5" />
                  Manual editing capabilities
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-8">Built for Event Professionals</h2>
            <p className="text-[#333333] text-lg mb-16">
              Planeo combines intelligent automation with intuitive design to help you create, manage, and promote events efficiently.
            </p>
            
            <div className="grid grid-cols-3 gap-12 mb-16">
              <div>
                <div className="text-4xl mb-4">2x</div>
                <div className="text-[#333333]">Faster event planning</div>
              </div>
              <div>
                <div className="text-4xl mb-4">60%</div>
                <div className="text-[#333333]">Reduction in conflicts</div>
              </div>
              <div>
                <div className="text-4xl mb-4">100%</div>
                <div className="text-[#333333]">Organized workflows</div>
              </div>
            </div>

            <button
              onClick={onLogin}
              className="px-12 py-5 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-3 text-lg mx-auto"
            >
              Start Your Free Trial
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5F5F5] border-t border-[#1E1E1E] py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#1E1E1E]" />
              <span className="text-[#333333]">© 2025 Planeo. All rights reserved.</span>
            </div>
            <div className="flex gap-8 text-[#333333]">
              <button className="hover:text-[#1E1E1E] transition-colors">Privacy</button>
              <button className="hover:text-[#1E1E1E] transition-colors">Terms</button>
              <button className="hover:text-[#1E1E1E] transition-colors">Contact</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
