import React from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function AutomationPage() {
  return (
    <DashboardLayout>

      {/* BEGIN: ContentHeader */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Automation Workflows
          </h1>
          <p className="mt-3 text-slate-400 text-lg">
            Chain bots together to create powerful automated workflows
          </p>
        </div>

        <button className="inline-flex items-center px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold shadow-lg shadow-blue-900/20 transition-all active:scale-95">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </svg>
          Create Workflow
        </button>
      </div>
      {/* END: ContentHeader */}

      {/* BEGIN: WorkflowList */}
      <div className="space-y-6 mb-12">

        <article className="p-8 bg-[#0b1120] border border-white/5 rounded-[32px] flex items-center justify-between hover:border-white/10 transition-all duration-300">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <h3 className="text-2xl font-bold text-white">Lead to CRM Pipeline</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-emerald-400 bg-emerald-400/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
                Active
              </span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-slate-500">
              <span>Trigger: New lead scraped</span>
              <span className="text-slate-700">→</span>
              <span>Action: Add to Salesforce</span>
              <span className="text-slate-700">•</span>
              <span>234 runs</span>
            </div>
          </div>
          <button className="px-6 py-2.5 text-blue-400 font-semibold border border-blue-400/20 rounded-xl hover:bg-blue-400/10 transition-colors">
            Edit Workflow
          </button>
        </article>

        <article className="p-8 bg-[#0b1120] border border-white/5 rounded-[32px] flex items-center justify-between hover:border-white/10 transition-all duration-300">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <h3 className="text-2xl font-bold text-white">Email Follow-up Sequence</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-emerald-400 bg-emerald-400/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
                Active
              </span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-slate-500">
              <span>Trigger: Contact imported</span>
              <span className="text-slate-700">→</span>
              <span>Action: Send email series</span>
              <span className="text-slate-700">•</span>
              <span>156 runs</span>
            </div>
          </div>
          <button className="px-6 py-2.5 text-blue-400 font-semibold border border-blue-400/20 rounded-xl hover:bg-blue-400/10 transition-colors">
            Edit Workflow
          </button>
        </article>

        <article className="p-8 bg-[#0b1120] border border-white/5 rounded-[32px] flex items-center justify-between hover:border-white/10 transition-all duration-300">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <h3 className="text-2xl font-bold text-white">Slack Notifications</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-slate-500 bg-slate-500/10">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mr-1.5"></span>
                Paused
              </span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-slate-500">
              <span>Trigger: Bot error detected</span>
              <span className="text-slate-700">→</span>
              <span>Action: Send Slack message</span>
              <span className="text-slate-700">•</span>
              <span>89 runs</span>
            </div>
          </div>
          <button className="px-6 py-2.5 text-blue-400 font-semibold border border-blue-400/20 rounded-xl hover:bg-blue-400/10 transition-colors">
            Edit Workflow
          </button>
        </article>

      </div>
      {/* END: WorkflowList */}

      {/* BEGIN: CallToAction */}
      <div className="relative flex flex-col items-center justify-center p-20 bg-[#0b1120] border border-white/5 rounded-[40px] text-center">
        <div className="mb-10 w-24 h-24 flex items-center justify-center bg-[#030712] rounded-3xl border border-white/5">
          <svg className="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Ready to automate more?</h2>
        <p className="text-slate-400 max-w-md mb-12">
          Connect your bots to external services and create powerful automation chains.
        </p>
        <button className="px-10 py-5 bg-[#1d4ed8] hover:bg-blue-700 text-white rounded-[24px] font-bold text-lg shadow-xl shadow-blue-600/10 transition-all hover:-translate-y-0.5 active:translate-y-0">
          Browse Integration Templates
        </button>
      </div>
      {/* END: CallToAction */}

    </DashboardLayout>
  )
}