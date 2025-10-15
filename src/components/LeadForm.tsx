import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Heart, Users, UserCircle, UserPlus, HeartHandshake } from 'lucide-react';

interface FormData {
  beneficiaries: string[];
  dateOfBirth: string;
  fullName: string;
  phoneNumber: string;
  agreedToTerms: boolean;
}

export default function LeadForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    beneficiaries: [],
    dateOfBirth: '',
    fullName: '',
    phoneNumber: '',
    agreedToTerms: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const beneficiaryOptions = [
    { value: 'spouse', label: 'Spouse', icon: Heart },
    { value: 'son-daughter', label: 'Son/Daughter', icon: Users },
    { value: 'parent', label: 'Parent', icon: UserCircle },
    { value: 'friend', label: 'Friend', icon: UserPlus },
    { value: 'loved-one', label: 'Loved one', icon: HeartHandshake },
  ];

  const toggleBeneficiary = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      beneficiaries: prev.beneficiaries.includes(value)
        ? prev.beneficiaries.filter((b) => b !== value)
        : [...prev.beneficiaries, value],
    }));
  };

  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
    if (match) {
      const formatted = !match[2]
        ? match[1]
        : `(${match[1]}) ${match[2]}${match[3] ? `-${match[3]}` : ''}`;
      return formatted;
    }
    return value;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData((prev) => ({ ...prev, phoneNumber: formatted }));
  };

  const canProceedStep1 = formData.beneficiaries.length > 0;
  const canProceedStep2 = formData.dateOfBirth.trim() !== '';
  const canProceedStep3 = formData.fullName.trim() !== '';
  const canProceedStep4 =
    formData.phoneNumber.replace(/\D/g, '').length === 10 &&
    formData.agreedToTerms;

  const getProgress = () => {
    return (currentStep / 4) * 100;
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('lead_submissions').insert([
        {
          beneficiaries: formData.beneficiaries,
          date_of_birth: formData.dateOfBirth,
          full_name: formData.fullName,
          phone_number: formData.phoneNumber,
          agreed_to_terms: formData.agreedToTerms,
        },
      ]);

      if (error) throw error;

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        window.location.href = '/';
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4 transition-opacity duration-500">
        <div className="max-w-[600px] w-full text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-[#4AFFA5] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-[#007C70]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1
              className="text-[#1A1A1A] text-[40px] md:text-[48px] font-bold leading-[1.2] mb-4"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Thank you!
            </h1>
            <p className="text-[#666] text-[18px] leading-[1.6]">
              One of our licensed agents will be giving you a call within 24 hours.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-h-screen bg-white flex flex-col overflow-hidden">
      <div className="max-w-[700px] mx-auto w-full flex flex-col h-full">
        <div className="py-6 px-4">
          <div className="text-[#1A1A1A] font-bold text-sm text-center">
            Step {currentStep} of 4 — {getProgress().toFixed(0)}% Complete
          </div>
        </div>

        <div className="w-full bg-gray-200 h-2 rounded-full mb-6 px-4">
          <div
            className="bg-[#007C70] h-2 rounded-full transition-all duration-300"
            style={{ width: `${getProgress()}%` }}
          />
        </div>

        {currentStep === 1 && (
          <div className="flex-1 flex flex-col px-4">
            <div className="flex-1 overflow-y-auto pb-4">
              <h1
                className="text-[#1A1A1A] text-[28px] md:text-[40px] font-bold leading-[1.2] mb-2"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Let's get started! Who would your life insurance protect?
              </h1>
              <p className="text-[#666] text-[15px] mb-6">Select all that apply.</p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {beneficiaryOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = formData.beneficiaries.includes(option.value);
                  return (
                    <button
                      key={option.value}
                      onClick={() => toggleBeneficiary(option.value)}
                      className={`bg-white rounded-2xl p-5 flex flex-col items-center text-center transition-all hover:scale-[1.02] ${
                        isSelected
                          ? 'border-2 border-[#007C70] shadow-lg'
                          : 'border-2 border-gray-200 shadow-md'
                      }`}
                    >
                      <Icon
                        size={32}
                        className={isSelected ? 'text-[#007C70] mb-2' : 'text-[#666] mb-2'}
                      />
                      <span
                        className={`text-[14px] font-semibold ${
                          isSelected ? 'text-[#007C70]' : 'text-[#1A1A1A]'
                        }`}
                      >
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sticky bottom-0 bg-white pt-3 pb-5 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-50">
              <button
                onClick={handleNext}
                disabled={!canProceedStep1}
                className={`w-full max-w-[360px] mx-auto block py-4 rounded-lg font-bold text-sm tracking-wider transition-all ${
                  canProceedStep1
                    ? 'bg-[#007C70] text-white hover:bg-[#006157] hover:scale-[1.01]'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                NEXT →
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="flex-1 flex flex-col px-4">
            <div className="flex-1 overflow-y-auto pb-4">
              <h1
                className="text-[#1A1A1A] text-[28px] md:text-[40px] font-bold leading-[1.2] mb-6"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                What's your date of birth?
              </h1>

              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, dateOfBirth: e.target.value }))
                  }
                  className="w-full text-[18px] text-[#1A1A1A] outline-none"
                  placeholder="MM/DD/YYYY"
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-white pt-3 pb-5 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-50">
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="w-full py-4 rounded-lg font-bold text-sm tracking-wider bg-gray-200 text-[#1A1A1A] hover:bg-gray-300 transition-all"
                >
                  BACK
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canProceedStep2}
                  className={`w-full py-4 rounded-lg font-bold text-sm tracking-wider transition-all ${
                    canProceedStep2
                      ? 'bg-[#007C70] text-white hover:bg-[#006157] hover:scale-[1.01]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="flex-1 flex flex-col px-4">
            <div className="flex-1 overflow-y-auto pb-4">
              <h1
                className="text-[#1A1A1A] text-[28px] md:text-[40px] font-bold leading-[1.2] mb-6"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                What's your full name?
              </h1>

              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  className="w-full text-[18px] text-[#1A1A1A] outline-none"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-white pt-3 pb-5 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-50">
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="w-full py-4 rounded-lg font-bold text-sm tracking-wider bg-gray-200 text-[#1A1A1A] hover:bg-gray-300 transition-all"
                >
                  BACK
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canProceedStep3}
                  className={`w-full py-4 rounded-lg font-bold text-sm tracking-wider transition-all ${
                    canProceedStep3
                      ? 'bg-[#007C70] text-white hover:bg-[#006157] hover:scale-[1.01]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="flex-1 flex flex-col px-4">
            <div className="flex-1 overflow-y-auto pb-4">
              <h1
                className="text-[#1A1A1A] text-[28px] md:text-[40px] font-bold leading-[1.2] mb-6"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Almost done! What's the best number to reach you at?
              </h1>

              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 mb-5">
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handlePhoneChange}
                  className="w-full text-[18px] text-[#1A1A1A] outline-none"
                  placeholder="(XXX) XXX-XXXX"
                  maxLength={14}
                />
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreedToTerms}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, agreedToTerms: e.target.checked }))
                    }
                    className="mt-1 w-5 h-5 accent-[#007C70]"
                  />
                  <div className="flex flex-col">
                    <span className="text-[#666] text-[14px] leading-[1.6]">
                      I agree to the terms & conditions provided by the company. By providing my
                      phone number, I agree to receive a call from a licensed agent.
                    </span>
                    <span className="text-[#333333] text-[15px] font-medium leading-[1.5] mt-1.5 block">
                      <span className="font-semibold">Your privacy is our priority.</span> You will not receive any spam calls or unsolicited messages after providing your phone number.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white pt-3 pb-5 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-50">
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="w-full py-4 rounded-lg font-bold text-sm tracking-wider bg-gray-200 text-[#1A1A1A] hover:bg-gray-300 transition-all"
                >
                  BACK
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!canProceedStep4 || isSubmitting}
                  className={`w-full py-4 rounded-lg font-bold text-sm tracking-wider transition-all ${
                    canProceedStep4 && !isSubmitting
                      ? 'bg-[#007C70] text-white hover:bg-[#006157] hover:scale-[1.01]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'SUBMITTING...' : 'SUBMIT'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
