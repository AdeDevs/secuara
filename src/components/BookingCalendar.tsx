/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  User,
  Building,
  Mail,
  Globe,
  MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:30 PM",
  "02:30 PM",
  "03:30 PM",
  "04:30 PM",
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function BookingCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Date/Time, 2: Details, 3: Confirmed
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Form states
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("United States");
  const [notes, setNotes] = useState("");

  // Generate calendar days
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const days: (Date | null)[] = [];
    const startingDayOfWeek = firstDay.getDay();

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    );
  };

  const isPastDate = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const isWeekend = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const handleDateSelect = (date: Date) => {
    if (isPastDate(date) || isWeekend(date)) return;
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setStep(3);
  };

  const resetBooking = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setName("");
    setCompany("");
    setEmail("");
    setNotes("");
    setStep(1);
  };

  const monthName = currentMonth.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
  const calendarDays = getDaysInMonth(currentMonth);

  return (
    <div
      id="booking-widget"
      className="bg-white rounded-2xl border-2 border-slate-200 shadow-xl shadow-slate-100/50 hover:border-slate-900 hover:shadow-2xl hover:shadow-slate-900/10 transition duration-300 overflow-hidden max-w-full mx-auto group"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Column: Event Context Info */}
        <div
          id="booking-sidebar"
          className="md:col-span-5 bg-slate-50 p-5 border-b md:border-b-0 md:border-r border-slate-250"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-sky-100 text-sky-800 text-xs font-mono font-medium rounded-2xl">
              Primary Action
            </span>
            <span className="px-3 py-1 bg-teal-100 text-teal-800 text-xs font-mono font-medium rounded-2xl">
              Secure
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
            Book a Free 20-Minute Advisory Call
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">
            Discuss your compliance gaps, upcoming audits, or strategic
            cybersecurity requirements with our principal advisor.
          </p>

          <div className="space-y-4 text-slate-700 text-sm">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-sky-600 shrink-0" />
              <span>20 Minutes - Free Consultation</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-sky-600 shrink-0" />
              <span>Conducted via secure Google Meet</span>
            </div>
            {selectedDate && (
              <div className="flex items-start gap-3 p-3 bg-white rounded-2xl border border-slate-250 shadow-sm">
                <Calendar className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-800 text-xs">
                    Selected Date & Time
                  </p>
                  <p className="text-slate-600 text-xs mt-0.5">
                    {selectedDate.toLocaleDateString("default", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  {selectedTime && (
                    <p className="text-teal-600 font-mono font-medium text-xs mt-0.5">
                      {selectedTime}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Interactive State Flow */}
        <div id="booking-flow" className="md:col-span-7 p-5">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">
                    Select a Date & Time
                  </h4>
                  <p className="text-xs text-slate-500">
                    Advisors are available Monday to Friday.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Month Select */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800 text-sm">
                      {monthName}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={handlePrevMonth}
                        className="p-1.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleNextMonth}
                        className="p-1.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Grid */}
                  <div>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500 mb-2">
                      {DAYS_OF_WEEK.map((d) => (
                        <div key={d} className="py-1">
                          {d}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                      {calendarDays.map((date, idx) => {
                        if (!date) {
                          return (
                            <div key={`empty-${idx}`} className="py-2"></div>
                          );
                        }

                        const disabled = isPastDate(date) || isWeekend(date);
                        const isSelected =
                          selectedDate &&
                          selectedDate.toDateString() === date.toDateString();

                        return (
                          <button
                            key={date.toISOString()}
                            disabled={disabled}
                            onClick={() => handleDateSelect(date)}
                            className={`py-2 text-xs rounded-2xl font-medium transition duration-150 ${
                              isSelected
                                ? "bg-sky-600 text-white shadow-md shadow-sky-600/20 font-semibold"
                                : disabled
                                  ? "text-slate-300 cursor-not-allowed bg-slate-50/50"
                                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950 bg-white border border-slate-50"
                            }`}
                          >
                            {date.getDate()}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots Selection */}
                  {selectedDate && (
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Available Times (GMT Timezone):
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {TIME_SLOTS.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-3 text-xs font-mono rounded-2xl border text-center transition duration-150 ${
                              selectedTime === time
                                ? "bg-teal-600 border-teal-600 text-white shadow-md shadow-teal-600/10"
                                : "border-slate-200 text-slate-700 hover:border-slate-900 hover:bg-slate-50"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-4 flex justify-end">
                    <button
                      disabled={!selectedDate || !selectedTime}
                      onClick={() => setStep(2)}
                      className={`w-full sm:w-auto px-6 py-2.5 rounded-2xl text-sm font-semibold transition flex items-center justify-center gap-2 ${
                        selectedDate && selectedTime
                          ? "bg-slate-900 text-white hover:bg-slate-800 shadow-md cursor-pointer"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      <span>Continue Booking</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-4">
                  <button
                    onClick={() => setStep(1)}
                    className="hover:text-slate-900 flex items-center gap-1 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Back to calendar
                  </button>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">
                    Enter Call Details
                  </h4>
                  <p className="text-xs text-slate-500">
                    Provide direct context so we can prepare specialized advice.
                  </p>
                </div>

                <form onSubmit={handleBook} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" /> Full
                        Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Lawson"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 bg-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-slate-400" />{" "}
                        Organization
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Apex Biotech"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-slate-400" /> Email
                        Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. sarah@apexbiotech.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 bg-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5 text-slate-400" /> Country
                        / Focus Area
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 bg-white bg-[none]"
                      >
                        <option value="United States">
                          United States (Atlanta Focus)
                        </option>
                        <option value="United Kingdom">
                          United Kingdom (London Focus)
                        </option>
                        <option value="Nigeria">Nigeria (Lagos Focus)</option>
                        <option value="Other">Other Region</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-slate-400" />{" "}
                      What compliance or security gaps are you facing?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify regulations like HIPAA, SOC 2, NDPR, GDPR or audit deadlines..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 bg-white resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-4 flex justify-between items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-2 border border-slate-200 rounded-2xl text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-teal-600 text-white hover:bg-teal-700 rounded-2xl text-sm font-semibold shadow-md shadow-teal-600/15 flex items-center gap-2 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm 20-Min Advisory Booking</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 space-y-6"
              >
                <div className="inline-flex items-center justify-center p-3.5 bg-teal-50 rounded-2xl text-teal-600 mb-2">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Advisory Call Scheduled!
                  </h4>
                  <p className="text-slate-600 text-sm max-w-sm mx-auto">
                    A confirmation email and calendar invitation have been sent
                    directly to{" "}
                    <strong className="text-slate-900 font-medium">
                      {email}
                    </strong>
                    .
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 max-w-md mx-auto border border-slate-250 text-left space-y-2 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span className="font-semibold">Attendee:</span>
                    <span>
                      {name} ({company || "Independent"})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Advisor:</span>
                    <span>Secuara Consulting Lead</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Time:</span>
                    <span>
                      {selectedDate?.toLocaleDateString("default", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}{" "}
                      at {selectedTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Location:</span>
                    <span className="text-teal-600 font-mono font-medium">
                      Google Meet url inside email
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={resetBooking}
                    className="px-5 py-2 border border-slate-200 hover:bg-slate-100 rounded-2xl text-xs font-semibold text-slate-700 transition cursor-pointer"
                  >
                    Schedule Another Session
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
