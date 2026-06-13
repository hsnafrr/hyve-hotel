'use client';

import { useBookingStore } from '@/lib/store';
import Header from '@/components/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Step1Dates from '@/components/booking/step1-dates';
import Step2Rooms from '@/components/booking/step2-rooms';
import Step3Services from '@/components/booking/step3-services';
import Step4GuestInfo from '@/components/booking/step4-guest-info';
import Step5Review from '@/components/booking/step5-review';
import Step6Confirmation from '@/components/booking/step6-confirmation';

export default function BookingPage() {
  const { currentStep, nextStep, prevStep, resetBooking } = useBookingStore();

  const steps = [
    { number: 1, label: 'Dates' },
    { number: 2, label: 'Room Type' },
    { number: 3, label: 'Services' },
    { number: 4, label: 'Guest Info' },
    { number: 5, label: 'Review' },
    { number: 6, label: 'Confirmation' },
  ];

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Dates />;
      case 2:
        return <Step2Rooms />;
      case 3:
        return <Step3Services />;
      case 4:
        return <Step4GuestInfo />;
      case 5:
        return <Step5Review />;
      case 6:
        return <Step6Confirmation />;
      default:
        return <Step1Dates />;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-between mb-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  className="flex flex-1 items-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      currentStep >= step.number
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-700 text-slate-400'
                    }`}
                  >
                    {step.number}
                  </div>
                  <div className="hidden sm:block ml-2">
                    <p className="text-sm font-semibold text-white">{step.label}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 transition-all ${
                        currentStep > step.number
                          ? 'bg-amber-400'
                          : 'bg-slate-700'
                      }`}
                    />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Step Title */}
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {steps[currentStep - 1].label}
              </h2>
              <p className="text-slate-400">Step {currentStep} of 6</p>
            </motion.div>
          </motion.div>

          {/* Step Content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 md:p-12 mb-8"
          >
            {renderStep()}
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-4">
            {currentStep > 1 ? (
              <button
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>
            ) : (
              <Link
                href="/"
                className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Back Home
              </Link>
            )}

            {currentStep < 6 ? (
              <button
                onClick={nextStep}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-lg hover:shadow-amber-500/50 text-slate-950 font-semibold rounded-lg transition-all"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => {
                  resetBooking();
                  window.location.href = '/dashboard';
                }}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:shadow-lg hover:shadow-emerald-500/50 text-slate-950 font-bold rounded-lg transition-all"
              >
                View Dashboard
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
