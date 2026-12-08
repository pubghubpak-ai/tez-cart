import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ANNOUNCEMENT_MESSAGES } from '../config';
import { useStore } from '../context/StoreContext';

export function AnnouncementBar() {
  const { state, dismissAnnouncement } = useStore();
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  if (state.announcementDismissed) return null;

  return (
    <div className="bg-[#065F46] text-white text-xs sm:text-[13px] relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-3">
        <div className="flex-1 text-center truncate font-medium tracking-tight">
          <span className="hidden md:inline">{ANNOUNCEMENT_MESSAGES[0]}</span>
          <span className="md:hidden">{ANNOUNCEMENT_MESSAGES[msgIndex]}</span>
        </div>
        <button
          type="button"
          onClick={dismissAnnouncement}
          aria-label="Dismiss announcement"
          className="p-1 rounded-md text-emerald-100 hover:text-white hover:bg-[#047857] transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
