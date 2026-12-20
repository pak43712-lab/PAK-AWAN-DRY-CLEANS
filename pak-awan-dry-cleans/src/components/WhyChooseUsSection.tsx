import {
  Award,
  Droplets,
  MapPin,
  ShieldCheck,
  Users,
  Wind,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { RevealSection } from './RevealSection';

const BENEFIT_ICONS = {
  shield: ShieldCheck,
  wind: Wind,
  droplets: Droplets,
  mapPin: MapPin,
  users: Users,
  award: Award,
};

export function WhyChooseUsSection() {
  return (
    <RevealSection id="why-choose-us" className="py-20 sm:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
            Our Standard of Care
          </p>
          <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.14] tracking-[-0.02em] text-[#1D2939] text-balance">
            Why Choose PAK AWAN DRY CLEANS?
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#7B8490]">
            Built around careful handling, clean finishing, and dependable local
            service for families, students, and professionals in Wah Cantt.
          </p>
        </div>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {BUSINESS_CONFIG.benefits.map((benefit) => {
            const Icon = BENEFIT_ICONS[benefit.iconName];
            return (
              <div
                key={benefit.id}
                className="group bg-white rounded-[20px] p-7 border border-[#1D2939]/7 hover:border-[#087FF5]/25 shadow-[0_6px_24px_rgba(6,38,90,0.03)] hover:shadow-[0_14px_34px_rgba(6,38,90,0.07)] transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#DCEEFF]/75 text-[#1296CF] group-hover:bg-[#087FF5] group-hover:text-white transition-colors duration-200 flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-[19px] font-semibold text-[#1D2939]">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#7B8490]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
