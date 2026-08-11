import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-20 right-4 sm:right-8 z-50 animate-bounce-in max-w-sm w-full p-4 rounded-2xl bg-[#18181c] border border-amber-500/40 text-zinc-100 shadow-2xl flex items-center justify-between space-x-3">
      <div className="flex items-center space-x-2.5">
        <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
        <span className="text-xs font-medium">{message}</span>
      </div>
      <button onClick={onClose} className="text-zinc-400 hover:text-white p-1">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
