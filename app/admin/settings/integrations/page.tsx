'use client';

import { BentoCard } from '@/components/ui/BentoCard';
import { Clock } from 'lucide-react';

/**
 * Parked until the integrations are actually built. The page used to show
 * five Connect buttons that only raised an "coming soon" alert, which reads
 * as a broken product rather than an unfinished one.
 */
const PLANNED = [
  { id: 'google', name: 'Google Calendar', desc: 'Two-way sync for all bookings and crew schedules.', icon: '📅' },
  { id: 'stripe', name: 'Stripe', desc: 'Accept credit card payments directly on your invoices.', icon: '💳' },
  { id: 'whatsapp', name: 'WhatsApp Business', desc: 'Send automated job alerts and reminders to crew.', icon: '💬' },
  { id: 'quickbooks', name: 'QuickBooks Online', desc: 'Automatically sync invoices and expenses for accounting.', icon: '📊' },
  { id: 'slack', name: 'Slack', desc: 'Get notifications for new bookings and paid invoices.', icon: '📱' },
];

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <BentoCard className="p-6">
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-gray-900">Integrations</h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-gray-100 border border-black/5 rounded-full px-2.5 py-1">
              <Clock size={12} />
              Coming soon
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Connecting Task.me to your other tools is on the way. Here is what
            we are building first — nothing to set up yet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PLANNED.map((app) => (
            <div
              key={app.id}
              className="border border-gray-100 rounded-xl p-5 flex flex-col h-full bg-white opacity-70"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-xl shadow-sm grayscale">
                  {app.icon}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  Planned
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-1">{app.name}</h3>
              <p className="text-xs text-gray-500 flex-1">{app.desc}</p>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
