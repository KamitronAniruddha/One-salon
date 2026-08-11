import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  Calendar, 
  User, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Download, 
  Trash2, 
  ShieldAlert,
  Sparkles,
  Filter
} from 'lucide-react';
import { AppointmentRequest, ThemeMode } from '../types';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToast: (msg: string) => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  theme,
  onToast,
}) => {
  const [bookings, setBookings] = useState<AppointmentRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    if (isOpen) {
      loadBookings();
    }
  }, [isOpen]);

  const loadBookings = () => {
    try {
      const data = JSON.parse(localStorage.getItem('one_salon_bookings') || '[]');
      setBookings(data);
    } catch (e) {
      console.error(e);
      setBookings([]);
    }
  };

  if (!isOpen) return null;

  const isLight = theme === 'light';

  const updateStatus = (id: string, newStatus: AppointmentRequest['status']) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: newStatus } : b);
    setBookings(updated);
    localStorage.setItem('one_salon_bookings', JSON.stringify(updated));
    onToast(`Appointment ${id} status updated to ${newStatus}`);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all appointment records from this browser?')) {
      localStorage.removeItem('one_salon_bookings');
      setBookings([]);
      onToast('All appointment records cleared.');
    }
  };

  const handleExportCSV = () => {
    if (bookings.length === 0) {
      onToast('No bookings to export.');
      return;
    }

    const headers = ['ID', 'Date', 'Time', 'Service', 'Customer', 'Phone', 'Email', 'Stylist', 'Status', 'Notes'];
    const rows = bookings.map(b => [
      b.id,
      b.preferredDate,
      b.preferredTime,
      `"${b.serviceName}"`,
      `"${b.customerName}"`,
      b.customerPhone,
      b.customerEmail || '',
      `"${b.stylistPreference || ''}"`,
      b.status,
      `"${b.specialNotes || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `one_salon_bookings_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onToast('Exported CSV file successfully!');
  };

  const filteredBookings = bookings.filter(b => {
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        b.customerName.toLowerCase().includes(q) ||
        b.customerPhone.includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.serviceName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className={`w-full max-w-5xl p-6 sm:p-8 border shadow-2xl relative transition-all my-auto ${
        isLight ? 'bg-[#FDFBF7] border-zinc-300 text-zinc-900' : 'glass border-white/20 text-zinc-100'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SALON OWNER DESK · DEMO BACKEND</span>
            </div>
            <h2 className="serif text-3xl font-medium mt-1">
              APPOINTMENT <span className="text-gold-gradient italic">REQUEST LOG</span>
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-semibold flex items-center space-x-1.5 hover:bg-amber-900/30 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">EXPORT CSV</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-6">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guest name, phone, ref ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-xl text-xs font-medium border outline-none ${
                isLight ? 'bg-white border-zinc-300 text-zinc-900' : 'bg-[#1a1a1f] border-white/10 text-zinc-100'
              }`}
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto no-scrollbar">
            {['all', 'Pending Confirmation', 'Confirmed', 'Completed', 'Cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono tracking-wider uppercase transition-all flex-shrink-0 ${
                  statusFilter === st
                    ? 'bg-amber-400 text-zinc-950 font-bold'
                    : 'bg-white/5 text-zinc-400 border border-white/10'
                }`}
              >
                {st === 'all' ? 'ALL' : st}
              </button>
            ))}
          </div>
        </div>

        {/* Table / List */}
        {filteredBookings.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl border border-dashed border-white/10 my-4">
            <ShieldAlert className="w-10 h-10 text-amber-400/50 mx-auto mb-2" />
            <p className="text-sm text-zinc-400">No appointment requests found in storage.</p>
            <p className="text-xs text-zinc-500 mt-1">
              Submit an appointment request through the website booking modal to test live synchronization!
            </p>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto space-y-3 pr-2">
            {filteredBookings.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all ${
                  isLight ? 'bg-white border-zinc-200' : 'bg-[#18181d] border-white/10'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-amber-400">
                      #{b.id}
                    </span>
                    <span className="text-xs font-semibold text-zinc-100">
                      {b.customerName} ({b.customerPhone})
                    </span>
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full ${
                      b.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-300' :
                      b.status === 'Completed' ? 'bg-sky-500/20 text-sky-300' :
                      b.status === 'Cancelled' ? 'bg-rose-500/20 text-rose-300' :
                      'bg-amber-500/20 text-amber-300'
                    }`}>
                      {b.status}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300">
                    <strong className="text-amber-300">{b.serviceName}</strong> · Scheduled for{' '}
                    <span className="font-mono text-zinc-200">{b.preferredDate} @ {b.preferredTime}</span>
                  </p>

                  {b.specialNotes && (
                    <p className="text-[11px] text-zinc-400 italic">
                      Note: "{b.specialNotes}"
                    </p>
                  )}
                </div>

                {/* Status Update & Quick Action */}
                <div className="flex items-center space-x-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-white/10">
                  {/* WhatsApp Quick Confirm */}
                  <a
                    href={`https://wa.me/91${b.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                      `Hello ${b.customerName}, your appointment for ${b.serviceName} at #ONE SALON Basavanagudi on ${b.preferredDate} at ${b.preferredTime} is CONFIRMED. Thank you!`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/60 text-xs font-medium flex items-center space-x-1"
                    title="Send WhatsApp confirmation to guest"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </a>

                  {/* Status Dropdown */}
                  <select
                    value={b.status}
                    onChange={(e) => updateStatus(b.id, e.target.value as AppointmentRequest['status'])}
                    className="p-1.5 rounded-lg border border-white/10 bg-zinc-900 text-xs text-zinc-200 outline-none"
                  >
                    <option value="Pending Confirmation">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
          <span>Total Requests: {bookings.length}</span>
          <button
            onClick={handleClearAll}
            className="text-rose-400 hover:underline flex items-center space-x-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Local Storage</span>
          </button>
        </div>

      </div>
    </div>
  );
};
