import React from 'react';
import { MessageCircle, RotateCcw, Truck, X } from 'lucide-react';
import { STORE_NAME, SUPPORT_EMAIL, WHATSAPP_NUMBER } from '../config';
import { useStore } from '../context/StoreContext';
import type { PolicyType } from '../types';

const POLICY_CONTENT: Record<
  Exclude<PolicyType, null>,
  { title: string; icon: React.ReactNode; sections: { heading: string; body: string }[] }
> = {
  shipping: {
    title: 'Nationwide Shipping Policy',
    icon: <Truck className="w-5 h-5 text-[#065F46]" />,
    sections: [
      {
        heading: 'Delivery Coverage & Couriers',
        body: `${STORE_NAME} delivers across 100+ cities in Pakistan using TCS Express, Leopards Courier, and PostEx. Orders placed before 4:00 PM PKT are dispatched the same business day.`,
      },
      {
        heading: 'Rates & Free Shipping',
        body: 'Flat Rs. 150 shipping in Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, and Multan; Rs. 250 nationwide for all other cities. Orders above Rs. 2,999 automatically unlock FREE shipping.',
      },
      {
        heading: 'Estimated Transit Times',
        body: 'Major cities receive parcels within 2–3 working days. Regional cities and remote districts take 3–5 working days.',
      },
    ],
  },
  returns: {
    title: '7-Day Return & Refund Policy',
    icon: <RotateCcw className="w-5 h-5 text-[#065F46]" />,
    sections: [
      {
        heading: '7-Day Easy Return Guarantee',
        body: 'If you receive a damaged, defective, or incorrect item, request a free reverse pickup within 7 days of delivery via WhatsApp with your Order Reference.',
      },
      {
        heading: 'Seal & Quality Verification',
        body: 'Every delivered parcel includes seal-integrity and model-match verification rights within 7 days of delivery.',
      },
      {
        heading: 'Fast Refunds',
        body: 'Refunds are processed within 48 hours of inspection via JazzCash, EasyPaisa, or Raast IBFT bank transfer.',
      },
    ],
  },
  contact: {
    title: `Contact ${STORE_NAME} Care`,
    icon: <MessageCircle className="w-5 h-5 text-[#065F46]" />,
    sections: [
      {
        heading: 'Customer Support Hours',
        body: 'Monday – Saturday, 9:00 AM to 9:00 PM PKT.',
      },
      {
        heading: 'Direct Channels',
        body: `WhatsApp Support: +${WHATSAPP_NUMBER} · Email: ${SUPPORT_EMAIL} · Fulfillment Hubs: Gulberg III Lahore & Shahrah-e-Faisal Karachi.`,
      },
    ],
  },
};

export function PolicyModal() {
  const { state, setPolicy } = useStore();

  if (!state.activePolicy) return null;
  const info = POLICY_CONTENT[state.activePolicy];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
      onClick={() => setPolicy(null)}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {info.icon}
            <h2 className="font-heading text-lg font-extrabold text-[#0F172A]">
              {info.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPolicy(null)}
            aria-label="Close policy dialog"
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {info.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="text-sm font-bold text-[#0F172A]">{sec.heading}</h3>
              <p className="text-sm text-[#64748B] mt-1 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={() => setPolicy(null)}
            className="px-5 h-10 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-semibold"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
