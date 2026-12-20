import { ArrowRight, ShieldCheck, Waves, Wind } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { SafeImage } from './SafeImage';

const HERO_ICONS = {
  wind: Wind,
  waves: Waves,
  shield: ShieldCheck,
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#00174B] text-white"
    >
      {/* Seamless full-bleed studio backdrop spanning navy sky -> cobalt horizon -> icy floor */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #00113B 0%, #01205C 36%, #023686 58%, #0A5EC4 68%, #9BC7F6 76%, #CBE4FD 88%, #EEF6FF 97%, #FFFFFF 100%)',
        }}
      />

      {/* Soft cobalt ambient studio halo centered behind headline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 50% 42%, rgba(8, 118, 232, 0.34) 0%, rgba(1, 32, 92, 0) 72%)',
        }}
      />

      {/* Normal-flow vertical stack: Text ALWAYS sits cleanly above the Machine */}
      <div className="relative z-10 flex flex-col">
        {/* 1. Centered Editorial Headline Block */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 lg:pt-[108px] pb-4 sm:pb-6 text-center animate-hero-in">
          <h1 className="font-display font-normal tracking-[-0.015em] leading-[1.08] text-[clamp(2.25rem,4.9vw,4.35rem)] text-white text-balance">
            <span className="block">Wah Cantt&apos;s Best</span>
            <span className="block mt-0.5">
              <span className="text-[#19A9FF] font-semibold">Dry Cleaning</span>{' '}
              <span className="text-white/95 font-normal">&amp;</span>{' '}
              <span className="text-white font-semibold">Laundry Service</span>
            </span>
          </h1>

          <p className="mt-4 max-w-xl mx-auto text-[14px] sm:text-[16px] leading-[1.6] text-[#DCEEFF]/92">
            {BUSINESS_CONFIG.name} keeps your everyday wear and formal suits crisp,
            fresh, and neatly finished. Garment care done &ndash;{' '}
            <span className="font-display italic text-white">just</span> &ndash;
            right.
          </p>

          {/* Signature Horizontal Line + Glowing Tilted Diamond */}
          <div
            className="mt-5 flex items-center justify-center gap-3.5"
            aria-hidden="true"
          >
            <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-white/45" />
            <span className="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-white via-[#BAE6FF] to-[#087FF5] shadow-[0_0_12px_rgba(25,169,255,0.85)]" />
            <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-white/45" />
          </div>
        </div>

        {/* 2. Dedicated Center Machine Showcase (strictly BELOW the text — zero overlap possible) */}
        <div className="relative w-full max-w-[1180px] mx-auto px-0 sm:px-6">
          {/* Cropped cleanly to show top of steamer (31%) through full icy-blue floor (100%) */}
          <div
            className="relative w-full aspect-[100/43] sm:aspect-[100/42] overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            }}
          >
            <SafeImage
              src={BUSINESS_CONFIG.images.hero}
              alt="Centered matte royal-blue front-loading washing machine with glowing blue drum, wire laundry basket, standing garment steamer, and folded shirts"
              loading="eager"
              className="w-full h-auto absolute left-0 bottom-0 select-none pointer-events-none"
              fallbackLabel={BUSINESS_CONFIG.name}
            />
            {/* Soft top fade into empty sky strictly above machine & steamer */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[12%] pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(1,29,82,0.72) 0%, rgba(1,29,82,0) 100%)',
              }}
            />
            {/* Seamless bottom edge blend into icy-blue floor strip */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[14%] pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(203,228,253,0) 0%, #CBE4FD 100%)',
              }}
            />
          </div>
        </div>

        {/* 3. Luminous Icy-Blue Floor Bar with 3 Clean Feature Highlights + CTA */}
        <div className="relative w-full bg-gradient-to-b from-[#CBE4FD] via-[#E1F0FF] to-[#FFFFFF] -mt-px pt-6 sm:pt-7 pb-10 sm:pb-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 flex-1">
                {BUSINESS_CONFIG.heroHighlights.map((item, idx) => {
                  const Icon = HERO_ICONS[item.iconName];
                  return (
                    <div
                      key={item.title}
                      className={`flex items-start gap-3.5 ${
                        idx === 0
                          ? 'sm:pr-5'
                          : idx === 1
                            ? 'sm:px-5 sm:border-l sm:border-[#1296CF]/30'
                            : 'sm:pl-5 sm:border-l sm:border-[#1296CF]/30'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-lg text-[#0EA5E9] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-6 h-6" strokeWidth={1.65} />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-[14px] sm:text-[15px] font-bold text-[#0B2C5E] leading-snug">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-[12px] sm:text-[13px] leading-[1.45] text-[#2F4E75]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-center lg:justify-end shrink-0">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-[14px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] shadow-[0_10px_26px_rgba(8,127,245,0.34)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06265A]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
