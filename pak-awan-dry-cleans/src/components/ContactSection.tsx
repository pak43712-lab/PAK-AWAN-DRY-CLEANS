import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  getDirectionsLink,
  getPhoneLink,
  getWhatsAppLink,
} from '../config/businessConfig';
import { RevealSection } from './RevealSection';

interface ContactSectionProps {
  prefilledSubject?: string;
}

export function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [service, setService] = useState(prefilledSubject || 'Dry Cleaning');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setService(prefilledSubject);
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const phoneLink = getPhoneLink();
  const whatsappLink = getWhatsAppLink();
  const directionsLink = getDirectionsLink();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name so we can assist you.');
      return;
    }
    if (phoneInput.trim() && phoneInput.trim().length < 7) {
      setError('Please enter a valid contact number.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please share a short message about the garments or service you need.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <RevealSection id="contact" className="py-20 sm:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
            Location &amp; Contact
          </p>
          <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.14] tracking-[-0.02em] text-[#1D2939] text-balance">
            Visit PAK AWAN DRY CLEANS
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#7B8490]">
            Stop by our shop in Wah Model Town Phase 2 for dry cleaning, steam
            pressing, and everyday laundry care.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Shop Details & Action Links */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-[22px] p-7 sm:p-8 border border-[#1D2939]/7 shadow-[0_10px_30px_rgba(6,38,90,0.04)] flex flex-col gap-6 h-full">
              <div>
                <h3 className="text-[20px] font-bold tracking-tight text-[#1D2939]">
                  {BUSINESS_CONFIG.name}
                </h3>
                <p className="mt-1 text-[14px] text-[#7B8490]">
                  One of the best dry cleaners in Wah Cantt
                </p>
              </div>

              <div className="space-y-5 border-t border-[#1D2939]/8 pt-6">
                {/* Address (verified) */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#DCEEFF]/70 text-[#1296CF] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium text-[#7B8490]">Address</p>
                    <p className="text-[15px] font-medium text-[#1D2939] mt-0.5 leading-snug">
                      {BUSINESS_CONFIG.locationFull}
                    </p>
                  </div>
                </div>

                {/* Phone (editable) */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#DCEEFF]/70 text-[#1296CF] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium text-[#7B8490]">Phone Number</p>
                    {phoneLink ? (
                      <a
                        href={phoneLink}
                        className="text-[15px] font-semibold text-[#087FF5] hover:underline mt-0.5 inline-block tabular-nums"
                      >
                        {BUSINESS_CONFIG.phone}
                      </a>
                    ) : (
                      <p className="text-[14px] text-[#7B8490] mt-0.5">
                        Add phone number in shop settings
                      </p>
                    )}
                  </div>
                </div>

                {/* WhatsApp (editable) */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#DCEEFF]/70 text-[#1296CF] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium text-[#7B8490]">WhatsApp</p>
                    {whatsappLink ? (
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] font-semibold text-[#087FF5] hover:underline mt-0.5 inline-block tabular-nums"
                      >
                        +{BUSINESS_CONFIG.whatsappNumber}
                      </a>
                    ) : (
                      <p className="text-[14px] text-[#7B8490] mt-0.5">
                        Add WhatsApp number in shop settings
                      </p>
                    )}
                  </div>
                </div>

                {/* Opening Hours (editable) */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#DCEEFF]/70 text-[#1296CF] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium text-[#7B8490]">Business Hours</p>
                    <p className="text-[14px] text-[#1D2939] mt-0.5">
                      {BUSINESS_CONFIG.businessHours || 'Confirm hours directly at the shop'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto pt-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                {directionsLink ? (
                  <a
                    href={directionsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[14px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>
                ) : (
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Wah+Model+Town+Phase+2+Wah+Cantt+Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[14px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] transition-colors"
                  >
                    <span>Get Directions</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}

                {whatsappLink ? (
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[14px] font-semibold text-[#06265A] bg-[#DCEEFF] hover:bg-[#C6E2FF] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#087FF5]" />
                    <span>Contact Us on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('contact-message-form');
                      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[14px] font-semibold text-[#06265A] bg-[#DCEEFF] hover:bg-[#C6E2FF] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#087FF5]" />
                    <span>Contact Us on WhatsApp</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Stylish Location Visual & Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Location Banner Card */}
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#061D49] via-[#06265A] to-[#087FF5] text-white p-7 sm:p-8 shadow-[0_14px_38px_rgba(6,29,73,0.16)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[#DCEEFF]" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium text-[#DCEEFF]/85">
                      Service Area Map Reference
                    </p>
                    <h3 className="text-[20px] font-semibold text-white mt-0.5">
                      Wah Model Town Phase 2
                    </h3>
                    <p className="text-[14px] text-[#DCEEFF]/85 mt-1">
                      Wah Cantt, Pakistan
                    </p>
                  </div>
                </div>
                <a
                  href={
                    directionsLink ||
                    'https://www.google.com/maps/search/?api=1&query=Wah+Model+Town+Phase+2+Wah+Cantt+Pakistan'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-[#06265A] bg-white hover:bg-[#DCEEFF] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <Navigation className="w-4 h-4 text-[#087FF5]" />
                  <span>Open Map</span>
                </a>
              </div>
            </div>

            {/* Interactive Inquiry Form */}
            <form
              id="contact-message-form"
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-[22px] p-7 sm:p-8 border border-[#1D2939]/7 shadow-[0_10px_30px_rgba(6,38,90,0.04)] flex-1 flex flex-col"
            >
              <h3 className="text-[20px] font-semibold text-[#1D2939]">
                Send an Inquiry
              </h3>
              <p className="text-[14px] text-[#7B8490] mt-1">
                Ask about pricing, special garments, or visiting our shop.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl bg-[#DCEEFF]/45 border border-[#087FF5]/20 p-6 flex flex-col items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#087FF5] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[17px] font-semibold text-[#1D2939]">
                      Inquiry Prepared
                    </h4>
                    <p className="text-[14px] text-[#526071] mt-1 leading-relaxed">
                      Thank you, {name}. Your inquiry regarding{' '}
                      <span className="font-medium text-[#1D2939]">{service}</span>{' '}
                      is ready. Once the shop phone or WhatsApp number is configured,
                      messages can be sent directly with one tap.
                    </p>
                  </div>
                  {whatsappLink && (
                    <a
                      href={getWhatsAppLink(
                        `Hello ${BUSINESS_CONFIG.name}, my name is ${name}. Inquiry about ${service}: ${message}`
                      ) || whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhoneInput('');
                      setMessage('');
                    }}
                    className="text-[13px] font-semibold text-[#087FF5] hover:text-[#06265A] cursor-pointer mt-1"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#1D2939] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1D2939]/15 bg-[#F5F7FA]/60 text-[15px] text-[#1D2939] placeholder:text-[#7B8490]/75 focus:outline-none focus:bg-white focus:border-[#087FF5] focus:ring-2 focus:ring-[#087FF5]/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-medium text-[#1D2939] mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="Your contact number"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1D2939]/15 bg-[#F5F7FA]/60 text-[15px] text-[#1D2939] placeholder:text-[#7B8490]/75 focus:outline-none focus:bg-white focus:border-[#087FF5] focus:ring-2 focus:ring-[#087FF5]/15 transition-all tabular-nums"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-service"
                      className="block text-[13px] font-medium text-[#1D2939] mb-1.5"
                    >
                      Service of Interest
                    </label>
                    <input
                      id="contact-service"
                      type="text"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1D2939]/15 bg-[#F5F7FA]/60 text-[15px] text-[#1D2939] focus:outline-none focus:bg-white focus:border-[#087FF5] focus:ring-2 focus:ring-[#087FF5]/15 transition-all"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-medium text-[#1D2939] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your shirts, suits, or laundry needs..."
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1D2939]/15 bg-[#F5F7FA]/60 text-[15px] text-[#1D2939] placeholder:text-[#7B8490]/75 focus:outline-none focus:bg-white focus:border-[#087FF5] focus:ring-2 focus:ring-[#087FF5]/15 transition-all resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="sm:col-span-2 text-[13px] font-medium text-red-600"
                    >
                      {error}
                    </p>
                  )}

                  <div className="sm:col-span-2 pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-[15px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] transition-colors cursor-pointer shadow-[0_8px_20px_rgba(8,127,245,0.24)]"
                    >
                      <span>Prepare Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
