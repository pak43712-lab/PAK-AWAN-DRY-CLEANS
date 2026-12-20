import { Facebook, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  getPhoneLink,
  getWhatsAppLink,
} from '../config/businessConfig';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const phoneLink = getPhoneLink();
  const whatsappLink = getWhatsAppLink();
  const { facebook, instagram } = BUSINESS_CONFIG.socialLinks;

  return (
    <footer className="bg-[#061D49] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <BrandLogo inverted />
            </a>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#DCEEFF]/75 max-w-sm">
              {BUSINESS_CONFIG.shortTagline} Dedicated to crisp steam pressing,
              reliable laundry care, and thoughtful garment handling.
            </p>

            {(facebook || instagram) && (
              <div className="mt-6 flex items-center gap-3">
                {facebook && (
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="PAK AWAN DRY CLEANS on Facebook"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#087FF5] text-white flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {instagram && (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="PAK AWAN DRY CLEANS on Instagram"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#087FF5] text-white flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[14px] font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#DCEEFF]/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Editable Contacts */}
          <div className="md:col-span-4">
            <h3 className="text-[14px] font-semibold text-white mb-4">
              Visit the Shop
            </h3>
            <ul className="space-y-3.5 text-[14px] text-[#DCEEFF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#45B8FF] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.locationFull}</span>
              </li>
              {phoneLink && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#45B8FF] shrink-0" />
                  <a
                    href={phoneLink}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {BUSINESS_CONFIG.phone}
                  </a>
                </li>
              )}
              {whatsappLink && (
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#45B8FF] shrink-0" />
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    WhatsApp: +{BUSINESS_CONFIG.whatsappNumber}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#DCEEFF]/65">
          <p>
            &copy; {BUSINESS_CONFIG.copyrightYear} {BUSINESS_CONFIG.name}. All
            Rights Reserved.
          </p>
          <p>{BUSINESS_CONFIG.locationShort}</p>
        </div>
      </div>
    </footer>
  );
}
