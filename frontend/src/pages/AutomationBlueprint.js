import React from 'react';
import { CheckCircle2, Database, Workflow, ShieldCheck, Bot, FileSearch2 } from 'lucide-react';

const modules = [
  {
    title: 'Client 360',
    description: 'Centralized profile with GST, PAN, compliance calendar, and engagement history.',
    icon: Database,
    outcomes: ['Single source of truth', 'Reduced onboarding errors', 'Instant client search']
  },
  {
    title: 'Compliance Workflow Engine',
    description: 'Automated task creation for GST, ITR, TDS, ROC, and audit cycles with SLA tracking.',
    icon: Workflow,
    outcomes: ['Auto-generated deadlines', 'Escalations before due date', 'Clear owner accountability']
  },
  {
    title: 'Document Intelligence',
    description: 'OCR + classification pipeline for invoices, challans, notices, and working papers.',
    icon: FileSearch2,
    outcomes: ['Faster data extraction', 'Lower manual data entry', 'Searchable document vault']
  },
  {
    title: 'Automation + AI Assistant',
    description: 'Smart reminders, email drafting, anomaly detection, and response recommendations.',
    icon: Bot,
    outcomes: ['Higher team productivity', 'Fewer missed follow-ups', 'Standardized client communication']
  }
];

const milestones = [
  { phase: 'Phase 1 (Weeks 1-2)', deliverable: 'Foundation setup', status: 'Completed' },
  { phase: 'Phase 2 (Weeks 3-5)', deliverable: 'Core modules: Clients, Tasks, Documents, Invoices', status: 'In Progress' },
  { phase: 'Phase 3 (Weeks 6-8)', deliverable: 'CA workflow automation + bulk operations', status: 'Planned' },
  { phase: 'Phase 4 (Weeks 9-10)', deliverable: 'AI copilots + production hardening', status: 'Planned' }
];

export const AutomationBlueprint = () => {
  return (
    <div className="space-y-8" data-testid="automation-blueprint-page">
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl text-white p-8 shadow-lg">
        <p className="text-sm uppercase tracking-widest text-emerald-100">CA Practice Automation System</p>
        <h1 className="text-3xl md:text-4xl font-bold mt-2">Automation Blueprint</h1>
        <p className="mt-3 text-emerald-50 max-w-3xl">
          This roadmap converts your CA firm into a workflow-driven, low-manual-entry practice with centralized data,
          intelligent document processing, and proactive compliance execution.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6" data-testid="blueprint-modules-grid">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <article key={module.title} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-lg">
                  <Icon className="text-emerald-700" size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{module.title}</h2>
                  <p className="text-sm text-slate-600 mt-1">{module.description}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {module.outcomes.map((outcome) => (
                  <li key={outcome} className="text-sm text-slate-700 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>

      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden" data-testid="blueprint-milestones">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
          <ShieldCheck className="text-slate-600" size={18} />
          <h2 className="text-lg font-semibold text-slate-900">Execution Milestones</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {milestones.map((milestone) => (
            <div key={milestone.phase} className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">{milestone.phase}</p>
                <p className="text-sm text-slate-600">{milestone.deliverable}</p>
              </div>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  milestone.status === 'Completed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : milestone.status === 'In Progress'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-slate-100 text-slate-700'
                }`}
              >
                {milestone.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AutomationBlueprint;
