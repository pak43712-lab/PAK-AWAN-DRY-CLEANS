import { CheckCircle2, ShoppingBag, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { RevealSection } from './RevealSection';

const STEP_ICONS = {
  shoppingBag: ShoppingBag,
  sparkles: Sparkles,
  checkCircle: CheckCircle2,
};

export function ProcessSection() {
  return (
    <RevealSection className="py-20 sm:py-24 bg-[#DCEEFF]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
            How It Works
          </p>
          <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.15] tracking-[-0.02em] text-[#1D2939] text-balance">
            Fresh Clothes, Made Simple
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#526071]">
            Three straightforward steps for reliable laundry and dry cleaning care
            in Wah Model Town Phase 2.
          </p>
        </div>

        <div className="mt-12 sm:mt-14 relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Subtle connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[18%] right-[18%] h-px border-t border-dashed border-[#087FF5]/35"
          />

          {BUSINESS_CONFIG.processSteps.map((step) => {
            const Icon = STEP_ICONS[step.iconName];
            return (
              <div
                key={step.number}
                className="relative bg-white rounded-[22px] p-7 sm:p-8 border border-[#087FF5]/10 shadow-[0_10px_28px_rgba(6,38,90,0.05)] flex flex-col"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-[42px] leading-none font-medium text-[#087FF5] tabular-nums">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#DCEEFF] text-[#1296CF] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                </div>
                <h3 className="mt-6 text-[20px] font-semibold text-[#1D2939]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#7B8490]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
