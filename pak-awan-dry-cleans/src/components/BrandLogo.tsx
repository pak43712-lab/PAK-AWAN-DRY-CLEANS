interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="9"
          fill="#087FF5"
        />
        <rect
          x="6.5"
          y="6.5"
          width="19"
          height="19"
          rx="4"
          stroke="#FFFFFF"
          strokeWidth="1.75"
        />
        <circle cx="16" cy="17.5" r="5" stroke="#DCEEFF" strokeWidth="1.75" />
        <path
          d="M12.2 17.8C13.4 16.5 14.8 16.5 16 17.5C17.2 18.5 18.6 18.5 19.8 17.2"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="10.5" cy="10" r="1.1" fill="#DCEEFF" />
        <circle cx="14" cy="10" r="1.1" fill="#DCEEFF" />
      </svg>
      <span
        className={`text-[15px] sm:text-base font-bold tracking-tight transition-colors duration-200 ${
          inverted ? 'text-white' : 'text-[#1D2939]'
        }`}
      >
        PAK AWAN{' '}
        <span className={inverted ? 'text-[#20A8FF]' : 'text-[#087FF5]'}>
          DRY CLEANS
        </span>
      </span>
    </span>
  );
}
