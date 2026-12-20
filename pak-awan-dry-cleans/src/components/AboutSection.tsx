import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <RevealSection id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Editorial Laundry Interior Photography */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[22px] bg-[#DCEEFF] aspect-[4/3] shadow-[0_20px_50px_rgba(6,38,90,0.08)]">
              <SafeImage
                src={BUSINESS_CONFIG.images.about}
                alt="Clean modern dry cleaning and laundry facility with front-loading machines and neatly folded towels"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                fallbackLabel="PAK AWAN DRY CLEANS"
              />
            </div>
          </div>

          {/* Right: Brand Story & Highlights */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
              About PAK AWAN DRY CLEANS
            </p>
            <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.14] tracking-[-0.02em] text-[#1D2939] text-balance">
              Keeping Wah Cantt Fresh, One Garment at a Time.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#7B8490] max-w-xl">
              At {BUSINESS_CONFIG.name}, we believe every garment deserves proper
              care. Located in Wah Model Town Phase 2, we provide professional dry
              cleaning, laundry, and steam-pressing services designed to keep your
              clothes fresh, neat, and ready to wear.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#7B8490] max-w-xl">
              Whether it is everyday clothing for your family or formal attire for
              an important occasion, our focus stays on dependable garment handling
              as one of the best dry cleaners in Wah Cantt.
            </p>

            {/* Three Quiet Highlights */}
            <ul className="mt-8 space-y-3.5 border-t border-[#1D2939]/8 pt-7">
              {BUSINESS_CONFIG.aboutHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-3 text-[15px] font-medium text-[#1D2939]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#DCEEFF] text-[#087FF5] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] transition-all duration-200 shadow-[0_8px_22px_rgba(8,127,245,0.24)] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] focus-visible:ring-offset-2"
              >
                <span>Discover Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
