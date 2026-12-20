import { Quote } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { RevealSection } from './RevealSection';

/**
 * Editable Testimonials Section
 * Remains hidden until genuine customer feedback is added in
 * `src/config/businessConfig.ts` and `showTestimonials` is set to `true`.
 */
export function TestimonialsSection() {
  if (!BUSINESS_CONFIG.showTestimonials || BUSINESS_CONFIG.testimonials.length === 0) {
    return null;
  }

  return (
    <RevealSection id="testimonials" className="py-20 sm:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
            Customer Feedback
          </p>
          <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.15] tracking-[-0.02em] text-[#1D2939] text-balance">
            Trusted Garment Care Starts Here
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_CONFIG.testimonials.map((t) => (
            <figure
              key={t.id}
              className="bg-white rounded-[20px] p-7 border border-[#1D2939]/7 shadow-[0_8px_28px_rgba(6,38,90,0.04)] flex flex-col"
            >
              <Quote className="w-7 h-7 text-[#1296CF]/60 mb-4" strokeWidth={1.6} />
              <blockquote className="text-[15px] leading-[1.7] text-[#1D2939] flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-[#1D2939]/7">
                <p className="text-[15px] font-semibold text-[#1D2939]">
                  {t.customerName}
                </p>
                {(t.neighborhood || t.serviceUsed) && (
                  <p className="text-[13px] text-[#7B8490] mt-0.5">
                    {[t.neighborhood, t.serviceUsed].filter(Boolean).join(' · ')}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
