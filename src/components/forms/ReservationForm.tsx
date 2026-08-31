"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Calendar, 
  Clock, 
  Users, 
  Armchair, 
  Sun, 
  Wine, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Plus,
  Minus,
  HeartHandshake,
  Crown,
  User,
  Mail,
  Phone,
  MessageSquare
} from "lucide-react";
import SuccessModal from "@/components/ui/SuccessModal";

interface ReservationFormProps {
  defaultOccasion?: string;
}

export default function ReservationForm({ defaultOccasion }: ReservationFormProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedDate, setSelectedDate] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedSeating, setSelectedSeating] = useState<string>("");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [mealType, setMealType] = useState<"lunch" | "dinner">("dinner");
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");
  const [customOccasion, setCustomOccasion] = useState<string>("");
  const [showLeftArrow, setShowLeftArrow] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialRequests: "",
  });
  const dateRailRef = useRef<HTMLDivElement>(null);

  // Generate 30 days starting from today
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        day: date.toLocaleDateString("en-US", { weekday: "short" }),
        date: date.getDate(),
        month: date.toLocaleDateString("en-US", { month: "short" }),
        fullDate: date.toISOString().split("T")[0],
      });
    }
    return dates;
  };

  const dates = generateDates();

  const timeSlots = {
    lunch: ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM"],
    dinner: ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM"],
  };

  const seatingOptions = [
    {
      id: "indoor",
      label: "Indoor",
      description: "Climate-controlled dining",
      icon: <Armchair className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "terrace",
      label: "Terrace",
      description: "Open-air rooftop views",
      icon: <Sun className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "bar",
      label: "Bar",
      description: "Cocktails & ambiance",
      icon: <Wine className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const occasionOptions = [
    { 
      id: "birthday", 
      label: "Birthday", 
      image: "https://png.pngtree.com/thumb_back/fh260/background/20241224/pngtree-happy-birthday-amit-in-glittery-cursive-text-with-festive-design-image_16862488.jpg" 
    },
    { 
      id: "anniversary", 
      label: "Anniversary", 
      image: "https://static.vecteezy.com/system/resources/thumbnails/072/226/593/small/elegant-white-and-pink-flower-bouquet-on-a-light-table-with-romantic-bokeh-lights-and-soft-drapery-backdrop-photo.jpg" 
    },
    { 
      id: "date-night", 
      label: "Date Night", 
      image: "https://png.pngtree.com/thumb_back/fh260/background/20230605/pngtree-couple-having-dinner-at-a-table-and-lanterns-in-the-sky-image_2884383.jpg" 
    },
    { 
      id: "business", 
      label: "Business Meeting", 
      image: "https://png.pngtree.com/thumb_back/fh260/background/20250828/pngtree-business-lunch-meeting-outdoors-at-rooftop-restaurant-image_18334737.webp" 
    },
    { 
      id: "family", 
      label: "Family Gathering", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqtc00NW6ym7ws7cUedvYS_iY2RsltzGGv8edVPd3tZ0MiP0YQ6DXrtHU&s=10" 
    },
    { 
      id: "casual", 
      label: "Casual Dining", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZwq2kgb4nI_qZBofadFIfCOb2qEobZJuIcmhxW581sw&s=10" 
    },
    { 
      id: "proposal", 
      label: "Proposal", 
      image: "https://thumbs.dreamstime.com/b/loving-man-making-proposal-to-girlfriend-romantic-date-restaurant-his-surprised-presenting-engagement-ring-468291743.jpg" 
    },
    { 
      id: "friends", 
      label: "Friends Outing", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5tvkpqU76Uon0dIml74btZ4J09M4FbJg7lCfmLgKTPQ&s=10" 
    },
    { 
      id: "pre-wedding", 
      label: "Pre-Wedding", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5xBp-Ri98g-DMKORWD5bw5HwKfMl9NilJ8XOS-SjjIw&s=10" 
    },
    { 
      id: "cocktail", 
      label: "Cocktail Party", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMiTRDFpH5BGU99VElkTlIgpDH9Et-tkjiVKsTlmBq2w&s=10" 
    },
    { 
      id: "reception", 
      label: "Reception", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPDWE1mqG-wa8mmbmyM5m_yuQr20cinY49jpOdZmgMlA&s=10" 
    },
    { 
      id: "other", 
      label: "Other Request", 
      isCustom: true 
    },
  ];

  // Handle scroll for left arrow visibility
  const handleScroll = () => {
    if (dateRailRef.current) {
      setShowLeftArrow(dateRailRef.current.scrollLeft > 10);
    }
  };

  // Scroll the date rail
  const scrollDateRail = (direction: "left" | "right") => {
    if (dateRailRef.current) {
      dateRailRef.current.scrollBy({
        left: direction === "left" ? -260 : 260,
        behavior: "smooth",
      });
    }
  };

  // Initialize scroll listener
  useEffect(() => {
    const rail = dateRailRef.current;
    if (rail) {
      rail.addEventListener("scroll", handleScroll);
      return () => rail.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const reservationData = {
      date: dates[selectedDate]?.fullDate || "",
      time: selectedTime || "",
      guests: guestCount,
      seating: selectedSeating || "",
      mealType,
      occasion: selectedOccasion === "other" ? customOccasion : selectedOccasion,
    };

    console.log("Form submitted:", {
      ...reservationData,
      ...formData,
    });

    console.log("Opening modal with data:", reservationData);
    setShowSuccessModal(true);
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Seating & Table Size";
      case 2:
        return "Select Date & Time";
      case 3:
        return "Occasion & Contact Info";
      default:
        return "";
    }
  };

  const getSelectedDateDisplay = () => {
    const date = dates[selectedDate];
    if (!date) return "";
    return `${date.day}, ${date.date} ${date.month}`;
  };

  const getSelectedSeatingDisplay = () => {
    const seating = seatingOptions.find((s) => s.id === selectedSeating);
    return seating ? seating.label : "";
  };

  const getSelectedOccasionDisplay = () => {
    if (selectedOccasion === "other") return customOccasion || "Custom request";
    const occasion = occasionOptions.find((o) => o.id === selectedOccasion);
    return occasion ? occasion.label : "";
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative w-full max-w-2xl mx-auto p-6 md:p-10 rounded-3xl bg-[#0B0E14]/95 backdrop-blur-3xl border border-[#8C6D3B]/30 relative overflow-hidden"
    >
      {/* Ambient Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8C6D3B]/5 via-transparent to-[#8C6D3B]/5 pointer-events-none" />
      
      {/* Progress Indicator */}
      <div className="mb-8 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#E4C590]">Table Booking</p>
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    currentStep === step
                      ? "bg-[#E4C590] text-[#0B0E14]"
                      : currentStep > step
                      ? "bg-[#8C6D3B]/30 text-[#E4C590]"
                      : "bg-white/5 text-white/30 border border-white/10"
                  }`}
                >
                  {currentStep > step ? <Check className="w-3 h-3" /> : step}
                </div>
                {step < 3 && (
                  <div
                    className={`w-10 h-px mx-1 transition-all ${
                      currentStep > step ? "bg-[#E4C590]" : "bg-white/10"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <h2 className="font-serif text-3xl text-[#E4C590] md:text-4xl mb-2">
          {getStepTitle()}
        </h2>
        <div className="flex flex-wrap gap-2 md:gap-4 text-xs text-white/50">
          <span className={currentStep >= 1 ? "text-[#E4C590]" : ""}>
            {currentStep >= 1 ? <Check className="w-3 h-3 inline mr-1" /> : <span className="inline-block w-3 h-3 border border-white/20 rounded-full mr-1" />}
            Seating & Guests
          </span>
          <span className={currentStep >= 2 ? "text-[#E4C590]" : ""}>
            {currentStep >= 2 ? <Check className="w-3 h-3 inline mr-1" /> : <span className="inline-block w-3 h-3 border border-white/20 rounded-full mr-1" />}
            Date & Time
          </span>
          <span className={currentStep >= 3 ? "text-[#E4C590]" : ""}>
            {currentStep >= 3 ? <Check className="w-3 h-3 inline mr-1" /> : <span className="inline-block w-3 h-3 border border-white/20 rounded-full mr-1" />}
            Occasion & Contact Info
          </span>
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[400px] relative z-10">
        {/* STEP 1: Seating & Guest Count */}
        {currentStep === 1 && (
          <div className="animate-step-transition space-y-8" key="step1">
            {/* Guest Count */}
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#E4C590] font-semibold flex items-center gap-2">
                <Users className="w-4 h-4" />
                Number of Guests
              </p>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/5 text-white/50 hover:border-[#E4C590] hover:text-[#E4C590] transition-all flex items-center justify-center group"
                >
                  <Minus className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                </button>

                <span className="text-[#E4C590] text-4xl md:text-5xl font-serif font-semibold w-16 md:w-20 text-center">
                  {guestCount}
                </span>

                <button
                  type="button"
                  onClick={() => setGuestCount(Math.min(20, guestCount + 1))}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/5 text-white/50 hover:border-[#E4C590] hover:text-[#E4C590] transition-all flex items-center justify-center group"
                >
                  <Plus className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>

            {/* Seating Preference */}
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#E4C590] font-semibold flex items-center gap-2">
                <Armchair className="w-4 h-4" />
                Seating Preference
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {seatingOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedSeating(option.id)}
                    className={`relative min-h-[140px] md:min-h-[180px] rounded-2xl border-2 overflow-hidden transition-all cursor-pointer group ${
                      selectedSeating === option.id
                        ? "border-[#E4C590]"
                        : "border-white/10 hover:border-[#E4C590]/50"
                    }`}
                    style={{
                      backgroundImage: `url(${option.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    {/* Overlay */}
                    <div
                      className={`absolute inset-0 transition-all ${
                        selectedSeating === option.id
                          ? "bg-gradient-to-b from-[rgba(228,197,144,0.2)] to-[rgba(140,109,59,0.6)]"
                          : "bg-gradient-to-b from-[rgba(11,14,20,0.4)] to-[rgba(11,14,20,0.9)]"
                      }`}
                    />

                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center justify-center h-full gap-3 p-4">
                      <div className={`transition-all ${selectedSeating === option.id ? "text-[#E4C590] scale-110" : "text-white/70 group-hover:text-white"}`}>
                        {option.icon}
                      </div>
                      <strong className={`text-sm font-medium transition-all ${selectedSeating === option.id ? "text-[#E4C590]" : "text-white"}`}>
                        {option.label}
                      </strong>
                      <small className="text-white/60 text-[10px]">
                        {option.description}
                      </small>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Continue Button */}
            <button
              type="button"
              onClick={handleNextStep}
              className="group relative inline-flex items-center justify-center gap-3 w-full px-8 py-3 md:py-4 overflow-hidden rounded-full font-semibold tracking-widest text-xs uppercase text-white transition-all duration-500 cursor-pointer bg-[linear-gradient(110deg,#8C6D3B,45%,#E4C590,55%,#8C6D3B)] bg-[length:200%_100%] hover:bg-[position:100%_0] border border-[#E4C590]/40 hover:scale-[1.01]"
            >
              <span>Select Date & Time</span>
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:translate-x-1 transition-all duration-300">
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
              </div>
            </button>
          </div>
        )}

        {/* STEP 2: Date & Time Selection */}
        {currentStep === 2 && (
          <div className="animate-step-transition space-y-8" key="step2">
            {/* Date Selection Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#E4C590] font-semibold flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Select Date
                </p>
                <button
                  type="button"
                  className="text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-[#E4C590] transition-colors flex items-center gap-1"
                >
                  <Calendar className="w-3 h-3" />
                  More Dates
                </button>
              </div>

              {/* Date Rail Container with Navigation Arrows */}
              <div className="relative">
                {/* Left Arrow - Dynamic Visibility */}
                {showLeftArrow && (
                  <button
                    type="button"
                    onClick={() => scrollDateRail("left")}
                    className="absolute left-1 top-1/2 -translate-y-1/2 z-[100] flex items-center justify-center w-10 h-10 rounded-full bg-[#8C6D3B] text-white cursor-pointer hover:scale-110 active:scale-95 transition-all"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}

                {/* Date Rail - NO overflow-hidden on parent */}
                <div
                  ref={dateRailRef}
                  className="flex items-center gap-3 overflow-x-auto scrollbar-none py-3 px-8 snap-x snap-mandatory scroll-smooth touch-pan-x w-full"
                >
                  {dates.map((date, index) => (
                    <button
                      key={date.fullDate}
                      type="button"
                      onClick={() => setSelectedDate(index)}
                      className={`shrink-0 snap-start min-w-[70px] h-[82px] flex flex-col items-center justify-center rounded-xl border transition-all cursor-pointer select-none ${
                        selectedDate === index
                          ? "bg-[#8C6D3B] border-[#8C6D3B] text-white"
                          : "border-white/10 bg-white/5 text-white/60 hover:border-[#8C6D3B]/50 hover:bg-white/10"
                      }`}
                    >
                      <span className="text-[9px] font-semibold tracking-[0.14em] uppercase mb-1">
                        {date.day}
                      </span>
                      <strong className="text-[31px] font-serif font-semibold leading-none">
                        {date.date}
                      </strong>
                      <small className="text-[9px] font-semibold tracking-[0.14em] uppercase mt-1">
                        {date.month}
                      </small>
                    </button>
                  ))}
                </div>

                {/* Right Arrow - ALWAYS VISIBLE */}
                <button
                  type="button"
                  onClick={() => scrollDateRail("right")}
                  className="absolute right-1 top-1/2 -translate-y-1/2 z-[100] flex items-center justify-center w-10 h-10 rounded-full bg-[#8C6D3B] text-white cursor-pointer hover:scale-110 active:scale-95 transition-all animate-pulse"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Time Selection Section */}
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#E4C590] font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Select Time
              </p>

              {/* Meal Type Segmented Control */}
              <div className="inline-flex border border-white/10 rounded-full p-1 mb-4">
                <button
                  type="button"
                  onClick={() => setMealType("lunch")}
                  className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase transition-all ${
                    mealType === "lunch"
                      ? "bg-[#8C6D3B] text-[#17100a]"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  Lunch
                </button>
                <button
                  type="button"
                  onClick={() => setMealType("dinner")}
                  className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase transition-all ${
                    mealType === "dinner"
                      ? "bg-[#8C6D3B] text-[#17100a]"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  Dinner
                </button>
              </div>

              {/* Time Slots */}
              <div className="flex flex-wrap gap-2">
                {timeSlots[mealType].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`inline-flex items-center justify-center gap-2 min-h-[38px] rounded-full border px-4 py-2 text-[11px] font-semibold capitalize transition-all cursor-pointer ${
                      selectedTime === time
                        ? "border-[#8C6D3B] bg-[#8C6D3B] text-white"
                        : "border-white/10 bg-white/5 text-white/60 hover:border-[#8C6D3B]/50 hover:bg-white/10"
                    }`}
                  >
                    <span className="text-[8px] tracking-[0.1em] uppercase opacity-70">
                      {mealType === "lunch" ? "Lunch" : "Dinner"}
                    </span>
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              <button
                type="button"
                onClick={handleNextStep}
                className="flex-1 group relative inline-flex items-center justify-center gap-3 px-8 py-3 md:py-4 overflow-hidden rounded-full font-semibold tracking-widest text-xs uppercase text-white transition-all duration-500 cursor-pointer bg-[linear-gradient(110deg,#8C6D3B,45%,#E4C590,55%,#8C6D3B)] bg-[length:200%_100%] hover:bg-[position:100%_0] border border-[#E4C590]/40 hover:scale-[1.01]"
              >
                <span>Continue</span>
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:translate-x-1 transition-all duration-300">
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
                </div>
              </button>
              <button
                type="button"
                onClick={handlePrevStep}
                className="flex-1 relative inline-flex items-center justify-center gap-3 px-6 py-3 md:py-4 rounded-full font-semibold tracking-widest text-xs uppercase text-white/80 bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 hover:border-[#D4AF37]/60 transition-all duration-300 group cursor-pointer hover:scale-[1.02]"
              >
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:-translate-x-1 transition-all duration-300">
                  <ArrowLeft className="w-3 h-3 md:w-4 md:h-4 text-[#D4AF37]" />
                </div>
                Back
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Occasion & Contact Information */}
        {currentStep === 3 && (
          <div className="animate-step-transition space-y-8" key="step3">
            {/* Reservation Summary Badge */}
            <div className="bg-white/5 border border-[#8C6D3B]/30 rounded-2xl p-5 backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#E4C590] font-semibold mb-4 flex items-center gap-2">
                <Check className="w-4 h-4" />
                Reservation Summary
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#E4C590]" />
                  <span className="text-white/70">{getSelectedDateDisplay()}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#E4C590]" />
                  <span className="text-white/70">{selectedTime || "Not selected"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-[#E4C590]" />
                  <span className="text-white/70">{guestCount} Guests</span>
                </div>
                <div className="flex items-center gap-3">
                  <Armchair className="w-4 h-4 text-[#E4C590]" />
                  <span className="text-white/70">{getSelectedSeatingDisplay() || "Not selected"}</span>
                </div>
              </div>
            </div>

            {/* Occasion Selection */}
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#E4C590] font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Occasion (Optional)
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {occasionOptions.map((occasion) => (
                  <button
                    key={occasion.id}
                    type="button"
                    onClick={() => setSelectedOccasion(occasion.id)}
                    className={`relative h-20 md:h-22 rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/80 cursor-pointer group transition-all duration-300 ${
                      selectedOccasion === occasion.id
                        ? "border-[#D4AF37] ring-1 ring-[#D4AF37] scale-[1.02]"
                        : ""
                    }`}
                  >
                    {occasion.isCustom ? (
                      <div className="absolute inset-0 bg-white/5 border-2 border-dashed border-white/20 hover:border-[#D4AF37] flex items-center justify-center transition-all">
                        <div className="text-center">
                          <Plus className="w-8 h-8 mx-auto mb-2 text-white/50" />
                          <span className="text-sm font-semibold tracking-wide text-white/70">Other Request</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          src={occasion.image}
                          alt={occasion.label}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/60 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 text-sm font-semibold tracking-wide text-white">
                          {occasion.label}
                        </div>
                      </>
                    )}
                  </button>
                ))}
              </div>

              {/* Dynamic "Other" Input */}
              {selectedOccasion === "other" && (
                <div className="mt-4 animate-fadeIn">
                  <input
                    type="text"
                    placeholder="Specify custom occasion details..."
                    value={customOccasion}
                    onChange={(e) => setCustomOccasion(e.target.value)}
                    className="w-full bg-[#05070A]/80 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all placeholder:text-white/30"
                  />
                </div>
              )}
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#E4C590] font-semibold flex items-center gap-2">
                <Users className="w-4 h-4" />
                Contact Details
              </p>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#07090E]/90 backdrop-blur-md border border-white/10 focus:border-[#D4AF37] rounded-2xl px-11 py-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:bg-white/[0.04]"
                  required
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#07090E]/90 backdrop-blur-md border border-white/10 focus:border-[#D4AF37] rounded-2xl px-11 py-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:bg-white/[0.04]"
                  required
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#07090E]/90 backdrop-blur-md border border-white/10 focus:border-[#D4AF37] rounded-2xl px-11 py-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:bg-white/[0.04]"
                  required
                />
              </div>

              <div className="relative">
                <MessageSquare className="absolute left-4 top-5 w-4 h-4 text-[#D4AF37]" />
                <textarea
                  placeholder="Special Requests (Optional)"
                  rows={3}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-[#07090E]/90 backdrop-blur-md border border-white/10 focus:border-[#D4AF37] rounded-2xl px-11 py-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:bg-white/[0.04] resize-none"
                />
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              <button
                type="submit"
                className="flex-1 group relative inline-flex items-center justify-center gap-3 px-8 py-3 md:py-4 overflow-hidden rounded-full font-semibold tracking-widest text-xs uppercase text-white transition-all duration-500 cursor-pointer bg-[linear-gradient(110deg,#8C6D3B,45%,#E4C590,55%,#8C6D3B)] bg-[length:200%_100%] hover:bg-[position:100%_0] border border-[#E4C590]/40 hover:scale-[1.01]"
              >
                <span>Confirm Reservation</span>
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:translate-x-1 transition-all duration-300">
                  <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />
                </div>
              </button>
              <button
                type="button"
                onClick={handlePrevStep}
                className="flex-1 relative inline-flex items-center justify-center gap-3 px-6 py-3 md:py-4 rounded-full font-semibold tracking-widest text-xs uppercase text-white/80 bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 hover:border-[#D4AF37]/60 transition-all duration-300 group cursor-pointer hover:scale-[1.02]"
              >
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:-translate-x-1 transition-all duration-300">
                  <ArrowLeft className="w-3 h-3 md:w-4 md:h-4 text-[#D4AF37]" />
                </div>
                Back
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        reservationData={{
          date: dates[selectedDate]?.fullDate || "",
          time: selectedTime || "",
          guests: guestCount,
          seating: selectedSeating || "",
          mealType,
          occasion: selectedOccasion === "other" ? customOccasion : selectedOccasion,
        }}
      />
    </form>
  );
}
