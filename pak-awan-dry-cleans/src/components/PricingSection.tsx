import { useState } from 'react';
import {
  ArrowRight,
  Info,
  MessageCircle,
  Ruler,
  Shirt,
  Sparkles,
  Waves,
  Wind,
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppLink } from '../config/businessConfig';
import {
  formatPKR,
  PRICE_LIST_ITEMS,
  SERVICE_OPTIONS,
  type PriceListItem,
  type PricingFilter,
  type ServiceCode,
} from '../config/pricing';
import { RevealSection } from './RevealSection';

interface PricingSectionProps {
  onAskAboutPricing?: (label: string) => void;
}

function getServiceIcon(code: ServiceCode) {
  if (code === 'W') return Waves;
  if (code === 'P') return Wind;
  return Sparkles;
}

export function PricingSection({ onAskAboutPricing }: PricingSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PricingFilter>('ALL');
  const whatsappLink = getWhatsAppLink(
    `Hello ${BUSINESS_CONFIG.name}, I would like help with your pricing list.`
  );

  const visibleItems =
    activeFilter === 'ALL'
      ? PRICE_LIST_ITEMS
      : PRICE_LIST_ITEMS.filter(
          (item) => item.measuredAtShop || item.prices[activeFilter] !== null
        );

  const renderPriceCell = (item: PriceListItem, code: ServiceCode) => {
    if (item.measuredAtShop) {
      return (
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#087FF5]">
          <Ruler className="w-3.5 h-3.5 text-[#1296CF] shrink-0" />
          <span>Price determined after measurement at shop.</span>
        </span>
      );
    }

    const amount = item.prices[code];
    if (amount === null) {
      return (
        <span className="text-[13px] text-[#7B8490]/80">Not Available</span>
      );
    }

    return (
      <span className="text-[17px] font-bold text-[#087FF5] tabular-nums whitespace-nowrap">
        {formatPKR(amount)}
      </span>
    );
  };

  return (
    <RevealSection id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading & Service Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
              Service Rates
            </p>
            <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.14] tracking-[-0.02em] text-[#1D2939] text-balance">
              Our Price List
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#7B8490]">
              Professional garment care at transparent prices. Choose washing,
              steam pressing, or both where available.
            </p>
          </div>

          {/* Interactive Filter Buttons (Full Names Only) */}
          <div
            role="tablist"
            aria-label="Filter price list by service"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#F5F7FA] rounded-xl border border-[#1D2939]/6 self-start lg:self-auto"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeFilter === 'ALL'}
              onClick={() => setActiveFilter('ALL')}
              className={`px-4 py-2 text-[13px] font-semibold rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] ${
                activeFilter === 'ALL'
                  ? 'bg-white text-[#087FF5] shadow-sm'
                  : 'text-[#7B8490] hover:text-[#1D2939]'
              }`}
            >
              All Items
            </button>
            {SERVICE_OPTIONS.map((option) => {
              const isActive = activeFilter === option.code;
              const Icon = getServiceIcon(option.code);
              return (
                <button
                  key={option.code}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.code)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] ${
                    isActive
                      ? 'bg-white text-[#087FF5] shadow-sm'
                      : 'text-[#7B8490] hover:text-[#1D2939]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-[#087FF5]' : 'text-[#1296CF]'
                    }`}
                    strokeWidth={1.9}
                  />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Legend Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SERVICE_OPTIONS.map((option) => {
            const Icon = getServiceIcon(option.code);
            return (
              <div
                key={option.code}
                className="flex items-center gap-3.5 rounded-2xl bg-[#F5F7FA] border border-[#1D2939]/6 px-5 py-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-white text-[#1296CF] shadow-xs flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" strokeWidth={1.9} />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#1D2939]">
                    {option.label}
                  </p>
                  <p className="text-[12px] text-[#7B8490] truncate">
                    {option.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop & Tablet Responsive Table */}
        <div className="hidden md:block mt-8 bg-white rounded-[22px] border border-[#1D2939]/10 shadow-[0_10px_34px_rgba(6,38,90,0.05)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F7FA] border-b border-[#1D2939]/10">
                  <th
                    scope="col"
                    className="py-4 px-6 text-[13px] font-semibold text-[#1D2939] w-[30%]"
                  >
                    Clothing Item
                  </th>
                  {SERVICE_OPTIONS.map((option) => {
                    const Icon = getServiceIcon(option.code);
                    return (
                      <th
                        key={option.code}
                        scope="col"
                        className={`py-4 px-6 text-[13px] font-semibold text-right ${
                          activeFilter === option.code
                            ? 'text-[#087FF5]'
                            : 'text-[#1D2939]'
                        }`}
                      >
                        <span className="inline-flex items-center justify-end gap-1.5">
                          <Icon
                            className="w-4 h-4 text-[#1296CF]"
                            strokeWidth={1.9}
                          />
                          <span>{option.label}</span>
                        </span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D2939]/7">
                {visibleItems.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors duration-150 hover:bg-[#F5F7FA]/80"
                  >
                    <th
                      scope="row"
                      className="py-4 px-6 text-[16px] font-semibold text-[#1D2939] whitespace-nowrap"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#DCEEFF]/70 text-[#1296CF] flex items-center justify-center shrink-0">
                          {item.measuredAtShop ? (
                            <Ruler className="w-4 h-4" strokeWidth={1.8} />
                          ) : (
                            <Shirt className="w-4 h-4" strokeWidth={1.8} />
                          )}
                        </span>
                        <span>{item.item}</span>
                      </span>
                    </th>

                    {item.measuredAtShop ? (
                      <td colSpan={3} className="py-4 px-6 text-right">
                        <span className="inline-flex items-center justify-end gap-2 text-[14px] font-semibold text-[#087FF5]">
                          <Ruler className="w-4 h-4 text-[#1296CF] shrink-0" />
                          <span>
                            Price determined after measurement at shop.
                          </span>
                        </span>
                      </td>
                    ) : (
                      SERVICE_OPTIONS.map((option) => (
                        <td
                          key={option.code}
                          className="py-4 px-6 text-right align-middle"
                        >
                          {renderPriceCell(item, option.code)}
                        </td>
                      ))
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Individual Clothing Cards */}
        <div className="md:hidden mt-7 space-y-4">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[20px] p-5 border border-[#1D2939]/10 shadow-[0_6px_22px_rgba(6,38,90,0.04)]"
            >
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#1D2939]/8">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#DCEEFF]/75 text-[#1296CF] flex items-center justify-center shrink-0">
                    {item.measuredAtShop ? (
                      <Ruler className="w-4 h-4" strokeWidth={1.8} />
                    ) : (
                      <Shirt className="w-4 h-4" strokeWidth={1.8} />
                    )}
                  </span>
                  <h3 className="text-[17px] font-semibold text-[#1D2939]">
                    {item.item}
                  </h3>
                </div>
                {!item.measuredAtShop && (
                  <a
                    href="#contact"
                    onClick={() => onAskAboutPricing?.(item.item)}
                    className="text-[12px] font-semibold text-[#087FF5] hover:underline whitespace-nowrap"
                  >
                    Ask →
                  </a>
                )}
              </div>

              {item.measuredAtShop ? (
                <div className="pt-3.5 flex items-start gap-2.5 text-[14px] font-medium text-[#087FF5]">
                  <Ruler className="w-4 h-4 text-[#1296CF] shrink-0 mt-0.5" />
                  <span>Price determined after measurement at shop.</span>
                </div>
              ) : (
                <div className="pt-3 space-y-2.5">
                  {SERVICE_OPTIONS.map((option) => {
                    const Icon = getServiceIcon(option.code);
                    const amount = item.prices[option.code];
                    return (
                      <div
                        key={option.code}
                        className="flex items-center justify-between gap-3 py-1"
                      >
                        <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1D2939]/85">
                          <Icon
                            className="w-4 h-4 text-[#1296CF] shrink-0"
                            strokeWidth={1.8}
                          />
                          <span>{option.label}</span>
                        </span>
                        {amount === null ? (
                          <span className="text-[13px] text-[#7B8490]/80">
                            Not Available
                          </span>
                        ) : (
                          <span className="text-[16px] font-bold text-[#087FF5] tabular-nums whitespace-nowrap">
                            {formatPKR(amount)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Helpful Pricing Notes */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#7B8490] px-1">
          <p className="inline-flex items-center gap-2">
            <Info className="w-4 h-4 text-[#1296CF] shrink-0" strokeWidth={1.8} />
            <span>All prices are in Pakistani Rupees (PKR).</span>
          </p>
          <p>
            Curtain prices are determined according to measurements at the shop.
          </p>
        </div>

        {/* Bottom Pricing Call To Action */}
        <div className="mt-12 rounded-[22px] bg-[#F5F7FA] border border-[#1D2939]/8 px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="font-display font-medium text-[24px] sm:text-[26px] text-[#1D2939]">
              Need Help With Pricing?
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#7B8490]">
              Visit {BUSINESS_CONFIG.name} in Wah Model Town Phase 2, Wah Cantt,
              or contact us for more information.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {whatsappLink ? (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] shadow-[0_10px_24px_rgba(8,127,245,0.24)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact Us</span>
              </a>
            ) : (
              <a
                href="#contact"
                onClick={() => onAskAboutPricing?.('General Price List')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] shadow-[0_10px_24px_rgba(8,127,245,0.24)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] focus-visible:ring-offset-2"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
