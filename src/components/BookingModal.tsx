import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  Copy,
  Check,
  AlertCircle
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/servicesData';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BookingFormData, AppointmentRequest, ServiceCategoryId, ServiceItem, ThemeMode } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: ServiceItem | null;
  theme: ThemeMode;
  onToast: (msg: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preSelectedService,
  theme,
  onToast,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<AppointmentRequest | null>(null);

  // Form State
  const [formData, setFormData] = useState<BookingFormData>({
    categoryId: 'hair',
    serviceId: '',
    serviceName: '',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: '11:00 AM',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    stylistPreference: 'Any Available Master Stylist',
    specialNotes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (preSelectedService) {
      setFormData(prev => ({
        ...prev,
        categoryId: preSelectedService.categoryId,
        serviceId: preSelectedService.id,
        serviceName: preSelectedService.name,
      }));
      // Advance to step 3 (Date selection) if service pre-selected
      setCurrentStep(3);
    }
  }, [preSelectedService]);

  if (!isOpen) return null;

  const isLight = theme === 'light';

  // Category services
  const availableServicesForCategory = SERVICES_LIST.filter(
    s => s.categoryId === formData.categoryId
  );

  const timeSlots = [
    '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '01:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'
  ];

  // Validation
  const validateCurrentStep = () => {
    const newErr: Record<string, string> = {};

    if (currentStep === 1 && !formData.categoryId) {
      newErr.categoryId = 'Please select a service category.';
    }
    if (currentStep === 2 && (!formData.serviceId || !formData.serviceName)) {
      newErr.serviceId = 'Please select a service.';
    }
    if (currentStep === 3 && !formData.preferredDate) {
      newErr.preferredDate = 'Please select a date.';
    }
    if (currentStep === 4 && !formData.preferredTime) {
      newErr.preferredTime = 'Please select a preferred time slot.';
    }
    if (currentStep === 5) {
      if (!formData.customerName.trim()) {
        newErr.customerName = 'Name is required.';
      }
      if (!formData.customerPhone.trim() || formData.customerPhone.length < 10) {
        newErr.customerPhone = 'Valid phone number is required (at least 10 digits).';
      }
    }

    setErrors(newErr);
    return Object.keys(newErr).length === 0;
  };

  const handleNextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, 7));
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Submit appointment request
  const handleSubmitAppointment = () => {
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const refCode = `ONE-${Math.floor(1000 + Math.random() * 9000)}`;
      const newRequest: AppointmentRequest = {
        ...formData,
        id: refCode,
        createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        status: 'Pending Confirmation',
      };

      // Save locally
      try {
        const existing = JSON.parse(localStorage.getItem('one_salon_bookings') || '[]');
        localStorage.setItem('one_salon_bookings', JSON.stringify([newRequest, ...existing]));
      } catch (err) {
        console.error('LocalStorage error', err);
      }

      setIsSubmitting(false);
      setConfirmedAppointment(newRequest);
      onToast(`Appointment request ${refCode} created successfully!`);
    }, 1200);
  };

  const generateWhatsAppString = () => {
    const text = `Hello #ONE SALON Basavanagudi,\nI would like to request an appointment:\n\n` +
      `• Ref ID: ${confirmedAppointment?.id || 'NEW'}\n` +
      `• Name: ${formData.customerName}\n` +
      `• Phone: ${formData.customerPhone}\n` +
      `• Service: ${formData.serviceName}\n` +
      `• Date: ${formData.preferredDate}\n` +
      `• Time: ${formData.preferredTime}\n` +
      `• Stylist: ${formData.stylistPreference}\n` +
      `\nPlease confirm availability. Thank you!`;
    return encodeURIComponent(text);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address.fullFormatted);
    setCopiedAddress(true);
    onToast('Address copied to clipboard!');
    setTimeout(() => setCopiedAddress(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        className={`w-full max-w-2xl p-6 sm:p-8 border shadow-2xl relative transition-all my-auto ${
          isLight ? 'bg-[#FDFBF7] border-zinc-300 text-zinc-900' : 'glass border-white/20 text-zinc-100'
        }`}
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 border border-white/10 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        {!confirmedAppointment && (
          <div className="mb-6 space-y-2">
            <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>APPOINTMENT REQUEST ENGINE · STEP {currentStep} OF 7</span>
            </div>
            <h2 className="serif text-3xl sm:text-4xl font-medium">
              BOOK WITH <span className="text-gold-gradient italic">#ONE SALON</span>
            </h2>

            {/* Step Progress Bar */}
            <div className="w-full bg-white/10 h-1 overflow-hidden mt-3">
              <div 
                className="bg-[#C5A059] h-full transition-all duration-300"
                style={{ width: `${(currentStep / 7) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* SUCCESS CONFIRMATION SCREEN */}
        {confirmedAppointment ? (
          <div className="py-6 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono tracking-widest text-amber-400 uppercase">
                BOOKING REQUEST SUBMITTED
              </span>
              <h3 className="font-editorial text-3xl font-medium">
                REFERENCE: <span className="text-gold-gradient font-bold">{confirmedAppointment.id}</span>
              </h3>
              <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                Your appointment request for <strong>{confirmedAppointment.serviceName}</strong> has been received by our Basavanagudi front desk.
              </p>
            </div>

            {/* Ticket Summary Card */}
            <div className="p-5 rounded-2xl border border-amber-500/30 bg-amber-950/20 text-left space-y-3">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-zinc-500 block uppercase font-mono text-[10px]">Service</span>
                  <span className="font-semibold text-zinc-200">{confirmedAppointment.serviceName}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block uppercase font-mono text-[10px]">Date & Time</span>
                  <span className="font-semibold text-amber-300">{confirmedAppointment.preferredDate} @ {confirmedAppointment.preferredTime}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block uppercase font-mono text-[10px]">Guest Name</span>
                  <span className="font-semibold text-zinc-200">{confirmedAppointment.customerName}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block uppercase font-mono text-[10px]">Phone</span>
                  <span className="font-semibold text-zinc-200">{confirmedAppointment.customerPhone}</span>
                </div>
              </div>
              <p className="text-[11px] text-amber-200/80 italic pt-2 border-t border-amber-500/20">
                * Note: Requests are confirmed by salon staff via phone/WhatsApp prior to your visit.
              </p>
            </div>

            {/* Instant Actions */}
            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${generateWhatsAppString()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl text-xs tracking-widest font-semibold uppercase bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>CONFIRM FASTER VIA WHATSAPP</span>
              </a>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="py-3 rounded-xl border border-white/10 bg-white/5 text-zinc-200 flex items-center justify-center space-x-2"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call Salon</span>
                </a>
                <button
                  onClick={handleCopyAddress}
                  className="py-3 rounded-xl border border-white/10 bg-white/5 text-zinc-200 flex items-center justify-center space-x-2"
                >
                  {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{copiedAddress ? 'Copied!' : 'Copy Address'}</span>
                </button>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-xs text-zinc-400 hover:text-white pt-2 underline"
            >
              Done & Return to Website
            </button>
          </div>
        ) : (
          /* MULTI-STEP FORM FLOW */
          <div className="space-y-6">

            {/* STEP 1: Select Category */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                  Step 1: Choose Service Category
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICE_CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setFormData(prev => ({
                          ...prev,
                          categoryId: cat.id,
                          serviceId: '',
                          serviceName: '',
                        }));
                        setErrors({});
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        formData.categoryId === cat.id
                          ? 'border-amber-400 bg-amber-500/10 text-zinc-100 font-semibold shadow-md'
                          : isLight ? 'bg-white border-zinc-200 text-zinc-800 hover:border-amber-400' : 'bg-[#1a1a1f] border-white/10 text-zinc-300 hover:border-amber-400/40'
                      }`}
                    >
                      <div className="text-xs font-bold tracking-widest text-amber-400 uppercase mb-1">
                        {cat.name}
                      </div>
                      <p className="text-xs text-zinc-400 font-light line-clamp-2">
                        {cat.description}
                      </p>
                    </button>
                  ))}
                </div>
                {errors.categoryId && (
                  <p className="text-xs text-rose-400 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.categoryId}</span>
                  </p>
                )}
              </div>
            )}

            {/* STEP 2: Select Service */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                  Step 2: Select Specific Service
                </h3>
                <div className="max-h-72 overflow-y-auto space-y-2.5 pr-2">
                  {availableServicesForCategory.map(serv => (
                    <button
                      key={serv.id}
                      onClick={() => {
                        setFormData(prev => ({
                          ...prev,
                          serviceId: serv.id,
                          serviceName: serv.name,
                        }));
                        setErrors({});
                      }}
                      className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                        formData.serviceId === serv.id
                          ? 'border-amber-400 bg-amber-500/10 text-zinc-100 shadow-md'
                          : isLight ? 'bg-white border-zinc-200 text-zinc-800' : 'bg-[#1a1a1f] border-white/10 text-zinc-300'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-zinc-100">
                          {serv.name}
                        </div>
                        <p className="text-xs text-zinc-400 font-light">
                          {serv.description}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0 ml-3">
                        <span className="text-[11px] font-mono text-amber-400 block">
                          {serv.duration || '45m'}
                        </span>
                        {formData.serviceId === serv.id && (
                          <Check className="w-4 h-4 text-amber-400 ml-auto mt-1" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                {errors.serviceId && (
                  <p className="text-xs text-rose-400 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.serviceId}</span>
                  </p>
                )}
              </div>
            )}

            {/* STEP 3: Select Date */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                  Step 3: Preferred Appointment Date
                </h3>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400 block">
                    Pick a Date (Mon – Sun: 10:00 AM – 8:30 PM)
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className={`w-full p-3 rounded-xl border text-sm font-medium outline-none ${
                      isLight ? 'bg-white border-zinc-300 text-zinc-900' : 'bg-[#1a1a1f] border-white/10 text-zinc-100'
                    }`}
                  />
                </div>
                {errors.preferredDate && (
                  <p className="text-xs text-rose-400 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.preferredDate}</span>
                  </p>
                )}
              </div>
            )}

            {/* STEP 4: Select Time Slot */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                  Step 4: Select Time Slot
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setFormData({ ...formData, preferredTime: time })}
                      className={`p-2.5 rounded-xl text-xs font-mono font-medium border text-center transition-all ${
                        formData.preferredTime === time
                          ? 'border-amber-400 bg-amber-500/20 text-amber-300 font-bold shadow-md'
                          : isLight ? 'bg-white border-zinc-200 text-zinc-800' : 'bg-[#1a1a1f] border-white/10 text-zinc-300'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                {errors.preferredTime && (
                  <p className="text-xs text-rose-400 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.preferredTime}</span>
                  </p>
                )}
              </div>
            )}

            {/* STEP 5: Guest Contact Info */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                  Step 5: Contact Details
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      className={`w-full p-3 rounded-xl border text-xs font-medium outline-none ${
                        isLight ? 'bg-white border-zinc-300 text-zinc-900' : 'bg-[#1a1a1f] border-white/10 text-zinc-100'
                      }`}
                    />
                    {errors.customerName && (
                      <p className="text-[11px] text-rose-400 mt-1">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1">
                      Phone Number * (for WhatsApp & Phone confirmation)
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={formData.customerPhone}
                      onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                      className={`w-full p-3 rounded-xl border text-xs font-medium outline-none ${
                        isLight ? 'bg-white border-zinc-300 text-zinc-900' : 'bg-[#1a1a1f] border-white/10 text-zinc-100'
                      }`}
                    />
                    {errors.customerPhone && (
                      <p className="text-[11px] text-rose-400 mt-1">{errors.customerPhone}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-zinc-400 block mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. priya@example.com"
                      value={formData.customerEmail}
                      onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                      className={`w-full p-3 rounded-xl border text-xs font-medium outline-none ${
                        isLight ? 'bg-white border-zinc-300 text-zinc-900' : 'bg-[#1a1a1f] border-white/10 text-zinc-100'
                      }`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: Preferences & Notes */}
            {currentStep === 6 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                  Step 6: Stylist & Special Notes
                </h3>

                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1">
                    Stylist Preference
                  </label>
                  <select
                    value={formData.stylistPreference}
                    onChange={(e) => setFormData({ ...formData, stylistPreference: e.target.value })}
                    className={`w-full p-3 rounded-xl border text-xs font-medium outline-none ${
                      isLight ? 'bg-white border-zinc-300 text-zinc-900' : 'bg-[#1a1a1f] border-white/10 text-zinc-100'
                    }`}
                  >
                    <option value="Any Available Master Stylist">Any Available Master Stylist</option>
                    <option value="Senior Hair Specialist">Senior Hair Specialist</option>
                    <option value="L’Oréal Colour Expert">L’Oréal Colour Expert</option>
                    <option value="Bridal & Skin Specialist">Bridal & Skin Specialist</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400 block mb-1">
                    Special Requests or Hair/Skin Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Frizzy hair texture, sensitive skin, wedding event date..."
                    value={formData.specialNotes}
                    onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                    className={`w-full p-3 rounded-xl border text-xs font-medium outline-none ${
                      isLight ? 'bg-white border-zinc-300 text-zinc-900' : 'bg-[#1a1a1f] border-white/10 text-zinc-100'
                    }`}
                  />
                </div>
              </div>
            )}

            {/* STEP 7: Booking Summary Review */}
            {currentStep === 7 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                  Step 7: Confirm Booking Summary
                </h3>

                <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-950/20 space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-zinc-500 block uppercase text-[10px]">Service Name</span>
                      <span className="font-semibold text-zinc-100">{formData.serviceName}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block uppercase text-[10px]">Date & Slot</span>
                      <span className="font-semibold text-amber-300">{formData.preferredDate} @ {formData.preferredTime}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block uppercase text-[10px]">Guest Name</span>
                      <span className="font-semibold text-zinc-100">{formData.customerName}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block uppercase text-[10px]">Phone Number</span>
                      <span className="font-semibold text-zinc-100">{formData.customerPhone}</span>
                    </div>
                  </div>

                  {formData.specialNotes && (
                    <div className="pt-2 border-t border-amber-500/20">
                      <span className="text-zinc-500 block uppercase text-[10px]">Note</span>
                      <span className="text-zinc-300 italic">{formData.specialNotes}</span>
                    </div>
                  )}
                </div>

                <p className="text-[11px] text-zinc-400 leading-relaxed italic">
                  By clicking "REQUEST APPOINTMENT", your booking request will be logged and our Basavanagudi reception team will reach out to confirm your slot.
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              {currentStep > 1 ? (
                <button
                  onClick={handlePrevStep}
                  disabled={isSubmitting}
                  className="px-4 py-2.5 rounded-xl border border-white/10 text-xs font-semibold uppercase flex items-center space-x-1 text-zinc-300 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {currentStep < 7 ? (
                <button
                  onClick={handleNextStep}
                  className="px-6 py-2.5 rounded-full text-xs tracking-widest font-semibold uppercase bg-gold-gradient text-zinc-950 flex items-center space-x-1 shadow-md hover:brightness-110 cursor-pointer"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitAppointment}
                  disabled={isSubmitting}
                  className="px-8 py-3 rounded-full text-xs tracking-widest font-semibold uppercase bg-gold-gradient text-zinc-950 flex items-center space-x-2 shadow-xl hover:brightness-110 active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>PROCESSING...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>REQUEST APPOINTMENT</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
