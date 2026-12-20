import { ArrowRight } from 'lucide-react';
import { RevealSection } from './RevealSection';

export function FinalCtaSection() {
  return (
    <RevealSection className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-[28px] px-6 py-16 sm:px-12 sm:py-20 text-center text-white shadow-[0_24px_60px_rgba(6,29,73,0.18)]"
          style={{
            background:
              'linear-gradient(135deg, #061D49 0%, #06265A 42%, #087FF5 100%)',
          }}
        >
          {/* Ambient glow highlight */}
          <div
            aria-hidden="true"
            className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#45B8FF]/25 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 left-1/4 w-80 h-80 rounded-full bg-[#1296CF]/25 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div
              className="flex items-center justify-center gap-3 mb-6"
              aria-hidden="true"
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-white/40" />
              <span className="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-white to-[#45B8FF]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-white/40" />
            </div>

            <h2 className="font-display font-medium text-[clamp(2rem,4vw,3.1rem)] leading-[1.12] tracking-[-0.02em] text-white text-balance">
              Give Your Clothes the Care They Deserve.
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-[#DCEEFF]/90">
              Visit PAK AWAN DRY CLEANS for professional dry cleaning, laundry,
              and steam-pressing services in Wah Model Town Phase 2, Wah Cantt.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-semibold text-[#06265A] bg-white hover:bg-[#DCEEFF] transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
              >
                <span>Visit Our Shop</span>
                <ArrowRight className="w-4 h-4 text-[#087FF5]" />
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/25 transition-colors"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
