import { useState, useEffect } from "react";
import { X, Check, Copy, Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { services, addOns, Service, AddOn } from "../data/services";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string | null;
}

export default function BookingModal({
  isOpen,
  onClose,
  preselectedServiceId,
}: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  // Form selections states
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [displayedMonth, setDisplayedMonth] = useState<Date>(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(1);
    return d;
  });
  const [hoveredDateStr, setHoveredDateStr] = useState<string | null>(null);
  
  // User input details
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [designNotes, setDesignNotes] = useState("");
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  // Feedback states
  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState("");

  // Handle pre-selection
  useEffect(() => {
    if (isOpen) {
      const initialDate = new Date();
      initialDate.setHours(0, 0, 0, 0);
      initialDate.setDate(1);
      setDisplayedMonth(initialDate);

      if (preselectedServiceId) {
        const found = services.find((s) => s.id === preselectedServiceId);
        if (found) {
          setSelectedService(found);
          setStep(2); // opens directly on step 2 (add-ons) with step 1 already filled
        }
      } else {
        // Reset state on clean open
        setSelectedService(null);
        setSelectedAddOns([]);
        setSelectedDate(null);
        setSelectedTimeSlot("");
        setFullName("");
        setPhoneNumber("");
        setEmail("");
        setDesignNotes("");
        setIsFirstVisit(true);
        setStep(1);
      }
      setSuccess(false);
      setCopied(false);
      setValidationError("");
    }
  }, [isOpen, preselectedServiceId]);

  if (!isOpen) return null;

  // Calculate estimated total price
  const estimatedTotal =
    (selectedService?.price || 0) +
    selectedAddOns.reduce((acc, curr) => acc + curr.price, 0);

  // Toggle add-on inclusion
  const handleToggleAddOn = (addon: AddOn) => {
    if (selectedAddOns.some((a) => a.id === addon.id)) {
      setSelectedAddOns(selectedAddOns.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  // SETUP — Date constants on component mount:
  const today = new Date();
  today.setHours(0, 0, 0, 0); // normalize to midnight

  const MAX_MONTHS_AHEAD = 2;

  const maxAllowedMonth = new Date(
    today.getFullYear(),
    today.getMonth() + MAX_MONTHS_AHEAD,
    1
  );

  // DISABLE CONDITIONS — Apply to every calendar day cell:
  const isDisabled = (date: Date): boolean => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);

    const isPast = d <= today;        // blocks today and all past dates
    const isSunday = d.getDay() === 0; // 0 = Sunday, always closed

    return isPast || isSunday;
  };

  const isToday = (date: Date): boolean => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d.getTime() === today.getTime();
  };

  const isSelected = (date: Date): boolean => {
    if (!selectedDate) return false;
    const d1 = new Date(date);
    d1.setHours(0, 0, 0, 0);
    const d2 = new Date(selectedDate);
    d2.setHours(0, 0, 0, 0);
    return d1.getTime() === d2.getTime();
  };

  // MONTH NAVIGATION — Prev and Next arrow buttons:
  const isCurrentMonth =
    displayedMonth.getMonth() === today.getMonth() &&
    displayedMonth.getFullYear() === today.getFullYear();

  const isMaxMonth =
    displayedMonth.getMonth() === maxAllowedMonth.getMonth() &&
    displayedMonth.getFullYear() === maxAllowedMonth.getFullYear();

  const goToPrevMonth = () => {
    setDisplayedMonth((prev) => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() - 1);
      return d;
    });
  };

  const goToNextMonth = () => {
    setDisplayedMonth((prev) => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() + 1);
      return d;
    });
  };

  // Helper to convert getDay() to Monday-based index (Monday = 0, Tuesday = 1, ..., Sunday = 6)
  const getMondayBasedDayOfWeek = (date: Date): number => {
    const day = date.getDay();
    return day === 0 ? 6 : day - 1;
  };

  // Helper to get array of Dates representing the calendar grid for displayedMonth
  const getDaysArray = () => {
    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1);
    const startOffset = getMondayBasedDayOfWeek(firstDay);
    
    const days: (Date | null)[] = [];
    
    // Empty prefix cells
    for (let i = 0; i < startOffset; i++) {
      days.push(null);
    }
    
    // Actual days
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(new Date(year, month, d));
    }
    
    return days;
  };

  const daysArray = getDaysArray();

  // WEDNESDAY TIME SLOT FILTER:
  const ALL_TIME_SLOTS = [
    '9:00 AM',
    '10:30 AM',
    '12:00 PM',
    '1:30 PM',
    '3:00 PM',
    '4:30 PM',
  ];

  const getAvailableSlots = (date: Date | null): string[] => {
    if (!date) return [];
    if (date.getDay() === 0) return []; // Sunday is fully closed
    const isWednesday = date.getDay() === 3;
    return isWednesday
      ? ALL_TIME_SLOTS.filter(slot =>
          !['1:30 PM', '3:00 PM', '4:30 PM'].includes(slot)
        )
      : ALL_TIME_SLOTS;
  };

  const getTimeSlotsForDate = getAvailableSlots;

  // 1. DISABLED (past dates + Sundays)
  const disabledStyle = {
    color: '#D4B8BB',
    cursor: 'not-allowed',
    background: 'transparent',
    borderRadius: '50%',
    pointerEvents: 'none' as const,
    opacity: 0.5,
  };

  // 2. TODAY (first available date)
  const todayStyle = {
    border: '2px solid #C9848D',
    borderRadius: '50%',
    color: '#9B4F5A',
    fontWeight: '600',
    cursor: 'pointer',
    background: 'transparent',
  };

  // 3. SELECTED
  const selectedStyle = {
    background: '#9B4F5A',
    color: 'white',
    borderRadius: '50%',
    fontWeight: '600',
    cursor: 'pointer',
  };

  // 4. AVAILABLE (default hoverable)
  const availableStyle = {
    cursor: 'pointer',
    borderRadius: '50%',
    color: '#2C2020',
    transition: 'background 0.15s ease, color 0.15s ease',
  };

  const formattedSelectedDate = selectedDate
    ? selectedDate.toLocaleDateString("en-AU", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  // Dynamic message template draft composition
  const messageBody = `Hi Aicha! 🌸 I'd love to book a nail session at Nailed by Aicha:
💅 Service: ${selectedService?.name || ""} (A$${estimatedTotal})
${selectedAddOns.length > 0 ? `✨ Add-Ons: ${selectedAddOns.map(a => a.name).join(", ")}\n` : ""}📅 Date: ${formattedSelectedDate}
⏰ Time: ${selectedTimeSlot}
👤 Name: ${fullName}
📞 Phone: ${phoneNumber}
${isFirstVisit ? "☑ This is my first visit!" : ""}
${designNotes ? `💭 Design Idea: ${designNotes}` : ""}
Looking forward to it! ✨`;

  const handleCopyText = () => {
    try {
      navigator.clipboard.writeText(messageBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      // fallback
      const textArea = document.createElement("textarea");
      textArea.value = messageBody;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleConfirmRequest = () => {
    setSuccess(true);
  };

  // Steps navigation validation
  const handleNextStep = () => {
    setValidationError("");
    if (step === 1 && !selectedService) {
      setValidationError("Please select a primary service set to continue.");
      return;
    }
    if (step === 3 && (!selectedDate || !selectedTimeSlot)) {
      setValidationError("Please pick an available date and a time slot.");
      return;
    }
    if (step === 4) {
      if (!fullName.trim()) {
        setValidationError("Full Name is required.");
        return;
      }
      if (!phoneNumber.trim()) {
        setValidationError("Phone Number is required.");
        return;
      }
    }
    setStep((prev) => Math.min(prev + 1, 5));
  };

  const handlePrevStep = () => {
    setValidationError("");
    setStep((prev) => Math.max(prev - 1, 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-charcoal/40 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", duration: 0.5 }}
          id="booking-modal-content"
          className="relative bg-blush bg-grain rounded-[32px] w-full max-w-2xl border border-rose-border p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col justify-between"
        >
          {/* Header row with modal close control */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-rose-border/50 shrink-0">
            <div className="text-left">
              <span className="font-serif italic text-xs text-deep-rose font-medium">Boutique Booking Studio</span>
              <h2 className="font-serif italic text-xl font-bold text-charcoal">
                Nailed by Aicha
              </h2>
            </div>
            <button
              onClick={onClose}
              id="modal-close-btn"
              className="p-2 hover:bg-white/60 rounded-full text-muted-text hover:text-charcoal transition-colors border border-rose-border/20 shadow-sm"
              aria-label="Close booking modal"
            >
              <X size={20} />
            </button>
          </div>

          {!success ? (
            <>
              {/* Stepper Progress Bar indicators */}
              <div className="mb-6 shrink-0" id="booking-stepper">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] tracking-widest font-bold uppercase text-deep-rose">
                    STEP {step} OF 5 — {step === 1 && "SELECT SERVICE"}
                    {step === 2 && "ADD-ONS"}
                    {step === 3 && "DATE & TIME"}
                    {step === 4 && "YOUR DETAILS"}
                    {step === 5 && "SUMMARY & CONFIRM"}
                  </span>
                  <span className="text-xs font-semibold text-muted-text">
                    {step === 1 && "25% Complete"}
                    {step === 2 && "40% Complete"}
                    {step === 3 && "60% Complete"}
                    {step === 4 && "80% Complete"}
                    {step === 5 && "100% Ready!"}
                  </span>
                </div>
                
                {/* Visual Progress tube */}
                <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-rose-border/30">
                  <div
                    className="bg-deep-rose h-full transition-all duration-300"
                    style={{
                      width: `${
                        step === 1
                          ? 25
                          : step === 2
                          ? 40
                          : step === 3
                          ? 60
                          : step === 4
                          ? 80
                          : 100
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Validation alert banner if present */}
              {validationError && (
                <div
                  id="validation-error-alert"
                  className="mb-4 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl text-left shrink-0 animate-pulse flex items-center gap-2"
                >
                  <span>⚠️</span> {validationError}
                </div>
              )}

              {/* Main Content Areas depends on active step */}
              <div className="flex-1 overflow-y-auto pr-1 py-1 text-left min-h-[300px]" id="step-content">
                
                {/* STEP 1: SELECT SERVICE */}
                {step === 1 && (
                  <div className="space-y-4" id="booking-step-1">
                    <div className="mb-4">
                      <h3 className="font-serif italic text-lg sm:text-xl font-bold text-charcoal">
                        What are we creating today? 💅
                      </h3>
                      <p className="font-sans text-xs text-muted-text">
                        Select one service. Add-ons can be added in the next step.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                      {services.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => {
                            setSelectedService(item);
                            setValidationError("");
                          }}
                          id={`modal-service-card-${item.id}`}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                            selectedService?.id === item.id
                              ? "bg-white border-deep-rose ring-2 ring-dusty-rose/20 shadow-md"
                              : "bg-white/80 border-rose-border/50 hover:bg-white hover:border-dusty-rose/50 shadow-sm"
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-1 mb-1">
                              <h4 className="font-serif text-sm font-bold text-charcoal text-left">
                                {item.name}
                              </h4>
                              {selectedService?.id === item.id && (
                                <Check size={14} className="text-deep-rose shrink-0" />
                              )}
                            </div>
                            <span className="text-[10px] uppercase font-bold text-dusty-rose bg-blush px-2 py-0.5 rounded-full inline-block mb-2">
                              {item.badge}
                            </span>
                            <p className="font-sans text-[11px] text-muted-text line-clamp-2 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between border-t border-rose-border/20 pt-2.5 mt-3 text-xs">
                            <span className="font-bold text-deep-rose">
                              A${item.price}
                            </span>
                            <span className="text-muted-text text-[10px]">
                              ⏱ {item.duration}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: ADD-ONS */}
                {step === 2 && (
                  <div className="space-y-4" id="booking-step-2">
                    <div className="mb-4">
                      <h3 className="font-serif italic text-lg sm:text-xl font-bold text-charcoal">
                        Any finishing touches? ✨
                      </h3>
                      <p className="font-sans text-xs text-muted-text">
                        This step is completely optional — skip if you don't need anything extra.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {addOns.map((add) => {
                        const isSelected = selectedAddOns.some((a) => a.id === add.id);
                        return (
                          <div
                            key={add.id}
                            onClick={() => handleToggleAddOn(add)}
                            id={`modal-addon-card-${add.id}`}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                              isSelected
                                ? "bg-white border-deep-rose ring-2 ring-dusty-rose/20 shadow-md"
                                : "bg-white/80 border-rose-border/50 hover:bg-white"
                            }`}
                          >
                            <div className="flex-1 text-left min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-serif text-sm font-bold text-charcoal truncate">
                                  {add.name}
                                </h4>
                                {isSelected && (
                                  <span className="bg-deep-rose text-warm-white text-[9px] px-1.5 py-0.5 rounded-full uppercase font-bold shrink-0">
                                    Selected
                                  </span>
                                )}
                              </div>
                              <p className="font-sans text-[11px] text-muted-text truncate">
                                {add.description}
                              </p>
                              <span className="text-[10px] text-muted-text italic">⏱ {add.duration} duration</span>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="block font-serif italic text-sm font-semibold text-deep-rose">
                                {add.price === 0 ? "FREE" : `A$${add.price}`}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* running total sticker */}
                    <div className="p-4 bg-white/60 border border-rose-border/40 rounded-2xl flex items-center justify-between mt-6 shadow-inner">
                      <span className="font-sans text-xs text-muted-text">Estimated Charges:</span>
                      <span className="font-serif italic text-lg font-bold text-deep-rose">
                        Total: A${estimatedTotal}
                      </span>
                    </div>
                  </div>
                )}
                {step === 3 && (
                  <div className="space-y-4 animate-fade-in" id="booking-step-3">
                    <div className="mb-2">
                      <h3 className="font-serif italic text-lg sm:text-xl font-bold text-charcoal">
                        Pick a time that works for you. 📅
                      </h3>
                      <p className="font-sans text-xs text-muted-text">
                        All sessions are 1-on-1 for private focus. No overlap, no salon crowds.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      {/* Left: Custom Monthly Date Grid picker */}
                      <div className="md:col-span-7 bg-white p-4 rounded-2xl border border-rose-border/45 shadow-sm">
                        
                        {/* MONTH NAVIGATION ROW */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '16px'
                        }}>
                          {/* PREV MONTH BUTTON */}
                          <button
                            type="button"
                            onClick={goToPrevMonth}
                            disabled={isCurrentMonth}
                            title={isCurrentMonth ? 'Cannot go to past months' : 'Previous month'}
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              border: '1px solid #EDD9DC',
                              background: isCurrentMonth ? '#F9EEF0' : 'white',
                              color: isCurrentMonth ? '#D4B8BB' : '#9B4F5A',
                              cursor: isCurrentMonth ? 'not-allowed' : 'pointer',
                              fontSize: '16px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'all 0.2s ease',
                            }}
                          >
                            ‹
                          </button>

                          {/* MONTH + YEAR LABEL */}
                          <span style={{
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '16px',
                            color: '#2C2020',
                            fontWeight: '600'
                          }}>
                            {displayedMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                          </span>

                          {/* NEXT MONTH BUTTON */}
                          <button
                            type="button"
                            onClick={goToNextMonth}
                            disabled={isMaxMonth}
                            title={isMaxMonth ? 'Bookings only available up to 2 months ahead' : 'Next month'}
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              border: '1px solid #EDD9DC',
                              background: isMaxMonth ? '#F9EEF0' : 'white',
                              color: isMaxMonth ? '#D4B8BB' : '#9B4F5A',
                              cursor: isMaxMonth ? 'not-allowed' : 'pointer',
                              fontSize: '16px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'all 0.2s ease',
                            }}
                          >
                            ›
                          </button>
                        </div>

                        {/* Weekday titles */}
                        <div className="grid grid-cols-7 gap-1 text-center mb-1 text-[10px] font-bold text-muted-text uppercase">
                          <span>M</span>
                          <span>T</span>
                          <span>W</span>
                          <span>T</span>
                          <span>F</span>
                          <span>S</span>
                          <span className="text-deep-rose">S</span>
                        </div>

                        {/* Month Days Numbers Grid */}
                        <div className="grid grid-cols-7 gap-1 text-center">
                          {daysArray.map((date, idx) => {
                            if (date === null) {
                              return <div key={`empty-${idx}`} className="h-8 w-8" />;
                            }

                            const isSunday = date.getDay() === 0;
                            const isSelectedDate = isSelected(date);
                            const dayNum = date.getDate();
                            const isTodayDate = isToday(date);
                            const disabledActive = isDisabled(date);

                            // Determine styles as per priority
                            let cellStyle: React.CSSProperties = {};
                            let isHoverable = false;

                            if (disabledActive) {
                              cellStyle = { ...disabledStyle };
                              if (isSunday) {
                                cellStyle = {
                                  ...cellStyle,
                                  color: '#D4B8BB',
                                  opacity: 0.4,
                                  cursor: 'not-allowed',
                                };
                              }
                            } else if (isSelectedDate) {
                              cellStyle = { ...selectedStyle };
                            } else if (isTodayDate) {
                              cellStyle = { ...todayStyle };
                              isHoverable = true;
                            } else {
                              cellStyle = { ...availableStyle };
                              isHoverable = true;
                            }

                            // Inject dynamic hover styles
                            const dateIso = date.toISOString();
                            const isHovered = isHoverable && hoveredDateStr === dateIso;
                            if (isHovered) {
                              cellStyle = {
                                ...cellStyle,
                                background: '#F9EEF0',
                                color: '#9B4F5A',
                              };
                            }

                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={disabledActive}
                                onClick={() => {
                                  setSelectedDate(date);
                                  setSelectedTimeSlot(""); // reset time slot on date change
                                  setValidationError("");
                                }}
                                onMouseEnter={() => isHoverable && setHoveredDateStr(dateIso)}
                                onMouseLeave={() => isHoverable && setHoveredDateStr(null)}
                                id={`calendar-day-${dayNum}`}
                                title={isSunday ? "Closed on Sundays" : undefined}
                                className="h-8 w-8 text-xs font-semibold flex items-center justify-center transition-all"
                                style={cellStyle}
                              >
                                {dayNum}
                              </button>
                            );
                          })}
                        </div>

                        {/* Inline limit warning context message */}
                        {isMaxMonth && (
                          <p style={{
                            fontSize: '12px',
                            color: '#9B4F5A',
                            textAlign: 'center',
                            marginTop: '8px',
                            fontFamily: 'DM Sans, sans-serif',
                            background: '#F9EEF0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                          }}>
                            📅 Bookings are available up to 2 months in advance.
                            Check back soon for more availability.
                          </p>
                        )}

                        {/* HELPER TEXT BELOW CALENDAR */}
                        <p style={{
                          fontSize: '12px',
                          color: '#7A6060',
                          fontFamily: 'DM Sans, sans-serif',
                          textAlign: 'center',
                          marginTop: '12px',
                        }}>
                          Available Mon – Sat · Closed Sundays · Wed until 3:00 PM only
                        </p>
                      </div>

                      {/* Right: Available time slots container */}
                      <div className="md:col-span-5 space-y-3">
                        <div className="bg-white/60 p-4 rounded-xl border border-rose-border/30">
                          <h4 className="font-serif italic text-xs font-bold text-charcoal mb-2 inline-flex items-center gap-1">
                            <Clock size={12} className="text-deep-rose" /> AVAILABLE TIMES
                          </h4>

                          {selectedDate ? (
                            <div className="grid grid-cols-2 gap-2" id="timeslots-grid">
                              {getTimeSlotsForDate(selectedDate).length > 0 ? (
                                getTimeSlotsForDate(selectedDate).map((time) => {
                                  const isSelectedTime = selectedTimeSlot === time;
                                  return (
                                    <button
                                      key={time}
                                      type="button"
                                      onClick={() => {
                                        setSelectedTimeSlot(time);
                                        setValidationError("");
                                      }}
                                      id={`time-slot-${time.replace(/[:\s]/g, '-').toLowerCase()}`}
                                      className={`py-2 px-3 text-xs font-semibold rounded-full transition-all border ${
                                        isSelectedTime
                                          ? "bg-deep-rose text-white border-deep-rose shadow"
                                          : "bg-white hover:bg-[#F9EEF0] text-charcoal border-rose-border/40"
                                      }`}
                                    >
                                      {time}
                                    </button>
                                  );
                                })
                              ) : (
                                <p className="col-span-2 text-xs italic text-muted-text text-center">
                                  No slots available
                                </p>
                              )}
                            </div>
                          ) : (
                            <div className="py-6 text-center text-xs text-muted-text/80 bg-white/40 rounded-xl border border-dashed border-rose-border/40">
                              Please pick a date to see available times.
                            </div>
                          )}
                        </div>

                        {/* WEDNESDAY EARLY TIMELINE REMINDER NOTE */}
                        {selectedDate?.getDay() === 3 && (
                          <p style={{
                            fontSize: '11px',
                            color: '#9B4F5A',
                            fontFamily: 'DM Sans, sans-serif',
                            marginTop: '8px',
                            textAlign: 'center',
                            background: '#F9EEF0',
                            borderRadius: '8px',
                            padding: '6px 10px',
                          }}>
                            ⏰ Wednesday hours are 9:00 AM – 3:00 PM only.
                          </p>
                        )}

                        {selectedDate && selectedTimeSlot && (
                          <div className="p-3 bg-white border border-[#C9848D]/40 rounded-xl shadow-inner text-xs text-charcoal font-medium">
                            Selected Slot: <span className="text-deep-rose font-bold">{selectedDate.toLocaleString('default', { month: 'long' })} {selectedDate.getDate()}, {selectedTimeSlot}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: YOUR DETAILS */}
                {step === 4 && (
                  <div className="space-y-4" id="booking-step-4">
                    <div className="mb-4">
                      <h3 className="font-serif italic text-lg sm:text-xl font-bold text-charcoal">
                        Almost there — just a little about you. 🌸
                      </h3>
                      <p className="font-sans text-xs text-muted-text">
                        Aicha's studio holds one client at a time — this helps her prepare just for you.
                      </p>
                    </div>

                    <div className="space-y-3.5" id="details-fields-group">
                      <div>
                        <label className="block text-xs font-bold text-[#7A6060] uppercase tracking-wider mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sarah Jenkins"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setValidationError("");
                          }}
                          id="input-full-name"
                          className="w-full bg-white border border-rose-border px-4 py-3 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-dusty-rose/40 focus:border-dusty-rose text-charcoal"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#7A6060] uppercase tracking-wider mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 0400 123 456"
                          value={phoneNumber}
                          onChange={(e) => {
                            setPhoneNumber(e.target.value);
                            setValidationError("");
                          }}
                          id="input-phone-number"
                          className="w-full bg-white border border-rose-border px-4 py-3 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-dusty-rose/40 focus:border-dusty-rose text-charcoal"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#7A6060] uppercase tracking-wider mb-1.5">
                          Email Address (optional)
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. sarah.jenkins@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          id="input-email-address"
                          className="w-full bg-white border border-rose-border px-4 py-3 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-dusty-rose/40 focus:border-dusty-rose text-charcoal"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#7A6060] uppercase tracking-wider mb-1.5">
                          Design & Inspiration (optional)
                        </label>
                        <textarea
                          placeholder="Tell Aicha about your dream set! e.g. Medium almond length, pastel pink marble, chrome flower details..."
                          rows={2}
                          value={designNotes}
                          onChange={(e) => setDesignNotes(e.target.value)}
                          id="input-design-notes"
                          className="w-full bg-white border border-rose-border px-4 py-3 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-dusty-rose/40 focus:border-dusty-rose text-charcoal"
                        />
                      </div>

                      <div className="pt-2">
                        <label className="flex items-center space-x-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={isFirstVisit}
                            onChange={(e) => setIsFirstVisit(e.target.checked)}
                            id="input-first-visit-checkbox"
                            className="w-4.5 h-4.5 accent-deep-rose border-rose-border rounded"
                          />
                          <span className="font-sans text-xs text-muted-text font-semibold flex items-center gap-1.5">
                            This is my first visit <span className="text-deep-rose">☑</span>
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 5: SUMMARY & CONFIRM */}
                {step === 5 && (
                  <div className="space-y-4" id="booking-step-5">
                    <div className="mb-2">
                      <h3 className="font-serif italic text-lg sm:text-xl font-bold text-charcoal">
                        You're on Aicha's radar. 🌸
                      </h3>
                      <p className="font-sans text-xs text-muted-text">
                        She'll review your details and be in touch shortly via call or text.
                      </p>
                    </div>

                    {/* Dashed Border Appointment Ticket Card */}
                    <div
                      id="ticket-card"
                      className="bg-white rounded-[24px] border-2 border-dashed border-rose-border p-6 shadow-sm relative overflow-hidden"
                    >
                      {/* Left circular indentation mockup */}
                      <div className="absolute left-[-10px] top-[45%] w-5 h-5 bg-[#F9EEF0] rounded-full border-r border-rose-border" />
                      {/* Right circular indentation mockup */}
                      <div className="absolute right-[-10px] top-[45%] w-5 h-5 bg-[#F9EEF0] rounded-full border-l border-rose-border" />

                      <div className="border-b border-rose-border/30 pb-3 mb-4 text-center">
                        <span className="font-serif italic text-lg text-deep-rose font-bold block">
                          Studio Appointment Ticket
                        </span>
                        <span className="text-[9px] tracking-wider uppercase text-muted-text/80 font-bold block">
                          50 Earl Street, Canley Heights
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="text-left space-y-1">
                          <span className="block text-[9px] tracking-wider uppercase font-bold text-muted-text">
                            SELECTED SET
                          </span>
                          <span className="font-serif font-bold text-charcoal text-sm block leading-tight">
                            {selectedService?.name}
                          </span>
                          <span className="font-sans text-[10px] text-deep-rose bg-blush px-2 py-0.5 rounded-full inline-block">
                            {selectedService?.badge}
                          </span>
                        </div>

                        <div className="text-right space-y-1">
                          <span className="block text-[9px] tracking-wider uppercase font-bold text-muted-text">
                            DATE & TIME
                          </span>
                          <span className="font-sans font-bold text-charcoal block">
                            {formattedSelectedDate}
                          </span>
                          <span className="font-sans font-medium text-deep-rose block">
                            ⏱ {selectedTimeSlot}
                          </span>
                        </div>
                      </div>

                      {/* Add-ons label block */}
                      {selectedAddOns.length > 0 && (
                        <div className="mt-4 text-left bg-[#FFFAF8] p-2.5 rounded-lg border border-rose-border/30">
                          <span className="block text-[9px] font-bold text-muted-text uppercase tracking-wide mb-1">
                            Add-Ons Chosen:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedAddOns.map((a) => (
                              <span key={a.id} className="text-[10px] bg-white border border-rose-border/50 px-2 py-0.5 rounded text-muted-text font-medium">
                                {a.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="border-t border-rose-border/30 pt-4 mt-4 flex items-center justify-between text-xs">
                        <div className="text-left">
                          <span className="block text-[9px] tracking-wider uppercase font-bold text-muted-text">
                            GUEST DETAILS
                          </span>
                          <span className="font-sans font-semibold text-charcoal">
                            {fullName} ({phoneNumber})
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="block text-[9px] tracking-wider uppercase font-bold text-muted-text">
                            TOTAL CHARGE
                          </span>
                          <span className="font-serif italic text-lg font-bold text-deep-rose block">
                            A${estimatedTotal}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Pre-filled Message Draft layout box */}
                    <div className="space-y-1.5 text-left">
                      <label className="block text-[10px] tracking-wider font-bold text-[#7A6060] uppercase">
                        Booking Draft Message Box (Copyable)
                      </label>
                      <div className="relative">
                        <textarea
                          readOnly
                          value={messageBody}
                          rows={6}
                          id="booking-message-box-draft"
                          className="w-full bg-white border border-rose-border/70 p-3.5 pr-10 rounded-2xl text-xs font-mono text-muted-text leading-relaxed cursor-default focus:outline-none"
                        />
                        <button
                          onClick={handleCopyText}
                          id="modal-copy-draft-btn"
                          className="absolute right-3.5 top-3 p-2 bg-blush/80 hover:bg-blush text-deep-rose border border-rose-border/20 rounded-full transition-all"
                          title="Copy Draft Text"
                        >
                          <Copy size={14} />
                        </button>
                      </div>
                      
                      {copied && (
                        <p className="text-right text-[10px] text-green-600 font-bold transition-all animate-bounce">
                          ✓ Draft messages copied to clipboard successfully!
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Step Navigation Controls row */}
              <div className="flex items-center justify-between mt-8 pt-4 border-t border-rose-border/50 shrink-0 gap-4">
                {/* Back / Skip buttons */}
                {step > 1 ? (
                  <button
                    onClick={handlePrevStep}
                    id="booking-prev-step-btn"
                    className="flex items-center text-xs font-bold text-charcoal bg-white/70 hover:bg-white border border-rose-border/60 py-3.5 px-6 rounded-full transition-colors"
                  >
                    <ChevronLeft size={16} className="mr-1" />
                    Back
                  </button>
                ) : (
                  <div /> // spacer
                )}

                {/* Next / Proceed Actions */}
                <div className="flex items-center gap-2">
                  {step === 2 && (
                    <button
                      onClick={() => {
                        setSelectedAddOns([]);
                        handleNextStep();
                      }}
                      id="booking-skip-addons-btn"
                      className="text-xs font-bold text-[#7A6060] hover:text-charcoal bg-transparent py-3.5 px-5 rounded-full"
                    >
                      Skip Add-ons
                    </button>
                  )}

                   {step < 5 ? (
                    (() => {
                      const isStep3 = step === 3;
                      const canContinueStep3 = !isStep3 || (selectedDate !== null && selectedTimeSlot !== null && selectedTimeSlot !== "");
                      return (
                        <button
                          onClick={handleNextStep}
                          disabled={!canContinueStep3}
                          id="booking-next-step-btn"
                          style={{
                            opacity: canContinueStep3 ? 1 : 0.5,
                            cursor: canContinueStep3 ? 'pointer' : 'not-allowed',
                          }}
                          className="bg-deep-rose text-warm-white font-sans text-xs font-bold tracking-wider uppercase py-4 px-8 rounded-full border-2 border-deep-rose hover:bg-deep-rose/90 shadow-md flex items-center justify-center space-x-1"
                        >
                          <span>Continue Set</span>
                          <ChevronRight size={14} />
                        </button>
                      );
                    })()
                  ) : (
                    <button
                      onClick={handleConfirmRequest}
                      id="booking-confirm-btn"
                      className="bg-deep-rose text-warm-white font-sans text-xs font-bold tracking-wider uppercase py-4 px-8 rounded-full border-2 border-deep-rose hover:bg-deep-rose/90 shadow-md flex items-center justify-center space-x-1.5"
                    >
                      <span>CONFIRM BOOKING REQUEST →</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* SUCCESS COMPLETE SCREEN */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              id="booking-success-screen"
              className="py-10 text-center flex flex-col items-center justify-center"
            >
              {/* Large animated checkmark in dusty-rose */}
              <div className="w-24 h-24 bg-[#F9EEF0] rounded-full flex items-center justify-center mb-6 relative">
                <motion.svg
                  className="w-12 h-12 text-[#C9848D]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <motion.path
                    d="M20 6L9 17l-5-5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </motion.svg>
              </div>

              {/* Small label */}
              <span className="font-sans text-xs font-bold tracking-widest text-[#C9848D] uppercase block mb-2">
                YOU'RE ALL SET! 🌸
              </span>

              {/* Heading */}
              <h2 className="playfair text-3xl sm:text-4xl text-charcoal mb-4 font-semibold">
                Aicha has received your booking!
              </h2>

              {/* Body text */}
              <p className="font-sans text-sm text-muted-text max-w-md mx-auto leading-relaxed mb-8">
                She'll review your details and get back to you shortly to confirm your appointment time. Keep an eye on your phone — she'll be in touch via call or text!
              </p>

              {/* Pill Done button */}
              <button
                onClick={onClose}
                id="booking-done-btn"
                className="bg-deep-rose hover:bg-deep-rose/95 text-white font-sans text-xs font-bold tracking-wider uppercase py-4 px-10 rounded-full shadow-lg"
              >
                Done
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
