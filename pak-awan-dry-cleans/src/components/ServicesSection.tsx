import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Shirt,
  Sparkles,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  type ServiceItem,
} from '../config/businessConfig';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

const SERVICE_ICONS = {
  wind: Wind,
  waves: Waves,
  shirt: Shirt,
  sparkles: Sparkles,
};

interface ServicesSectionProps {
  onSelectServiceInquiry?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeService]);

  return (
    <RevealSection id="services" className="py-20 sm:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
            Our Services
          </p>
          <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.14] tracking-[-0.02em] text-[#1D2939] text-balance">
            Professional Services for Every Garment
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#7B8490]">
            From everyday laundry to perfectly pressed outfits, discover
            garment-care services designed around your needs in Wah Cantt.
          </p>
        </div>

        {/* 2x2 Asymmetric-feel Editorial Grid with crisp photography */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {BUSINESS_CONFIG.services.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.id}
                className="group bg-white rounded-[22px] overflow-hidden border border-[#1D2939]/7 shadow-[0_8px_30px_rgba(6,38,90,0.04)] hover:shadow-[0_18px_42px_rgba(6,38,90,0.09)] transition-all duration-300 flex flex-col"
              >
                <div className="relative overflow-hidden aspect-[4/3] bg-[#DCEEFF]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackLabel={service.title}
                  />
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-medium text-[#7B8490] tabular-nums">
                        {service.number}. Garment Care
                      </p>
                      <h3 className="mt-1.5 text-[22px] font-semibold tracking-tight text-[#1D2939]">
                        {service.title}
                      </h3>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-[#DCEEFF]/70 text-[#1296CF] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                  </div>

                  <p className="mt-3 text-[15px] leading-[1.65] text-[#7B8490]">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2 text-[14px] text-[#1D2939]/85">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#1296CF] shrink-0"
                          strokeWidth={2.2}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6 border-t border-[#1D2939]/7 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#087FF5] hover:text-[#06265A] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] rounded-md"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                    <a
                      href="#pricing"
                      className="text-[13px] font-medium text-[#7B8490] hover:text-[#1D2939] transition-colors whitespace-nowrap"
                    >
                      View Pricing
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Service Details Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061D49]/65 backdrop-blur-sm"
          onClick={() => setActiveService(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-[24px] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#DCEEFF]">
              <SafeImage
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={activeService.title}
              />
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#1D2939] hover:bg-white flex items-center justify-center shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[13px] font-medium text-[#087FF5] tabular-nums">
                Service {activeService.number}
              </p>
              <h3
                id="service-modal-title"
                className="mt-1 font-display text-[28px] font-medium text-[#1D2939]"
              >
                {activeService.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#7B8490]">
                {activeService.fullDescription}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#1D2939]/8 pt-5">
                {activeService.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-[15px] text-[#1D2939]"
                  >
                    <Check
                      className="w-4 h-4 text-[#1296CF] shrink-0"
                      strokeWidth={2.5}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  onClick={() => {
                    onSelectServiceInquiry?.(activeService.title);
                    setActiveService(null);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[15px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] transition-colors"
                >
                  <span>Inquire About {activeService.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-[15px] font-medium text-[#1D2939] bg-[#F5F7FA] hover:bg-[#DCEEFF]/60 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
