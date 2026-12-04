import React from 'react';

interface BlogIllustrationProps {
  slug: string;
  alt: string;
  compact?: boolean;
}

export const BlogIllustration: React.FC<BlogIllustrationProps> = ({
  slug,
  alt,
  compact = false,
}) => {
  if (slug === 'mehrdad-mahmoudkhanli') {
    return (
      <div
        className={`relative w-full aspect-video rounded-lg overflow-hidden border border-[#2a2a2a] bg-[#07070c] flex items-center justify-between ${
          compact ? 'p-3' : 'p-5 sm:p-8'
        }`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-40"
          viewBox="0 0 1600 900"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bg-g1" x1="0" y1="0" x2="1600" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#121426" />
              <stop offset="100%" stopColor="#050508" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#bg-g1)" />
          <g stroke="#2a2d45" strokeWidth="1.5">
            <line x1="160" y1="0" x2="160" y2="900" />
            <line x1="480" y1="0" x2="480" y2="900" />
            <line x1="800" y1="0" x2="800" y2="900" />
            <line x1="1120" y1="0" x2="1120" y2="900" />
            <line x1="0" y1="225" x2="1600" y2="225" />
            <line x1="0" y1="450" x2="1600" y2="450" />
            <line x1="0" y1="675" x2="1600" y2="675" />
          </g>
          <rect x="780" y="180" width="640" height="440" rx="18" fill="#0d1020" stroke="#aa88ff" strokeWidth="2.5" />
          <path d="M880 340 H1020 L1100 420 H1280" stroke="#aa88ff" strokeWidth="4" strokeLinecap="round" />
          <path d="M880 480 H1060 L1140 420" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="880" cy="340" r="14" fill="#aa88ff" />
          <circle cx="1100" cy="420" r="16" fill="#60a5fa" />
          <circle cx="1280" cy="420" r="14" fill="#aa88ff" />
          <circle cx="880" cy="480" r="12" fill="#60a5fa" />
        </svg>

        <div className="relative z-10 flex items-center gap-4 sm:gap-6 w-full">
          <div
            className={`${
              compact ? 'w-16 h-16' : 'w-24 h-24 sm:w-32 sm:h-32'
            } rounded-xl overflow-hidden border border-[#aa88ff]/60 bg-black shrink-0`}
          >
            <img
              src="/assets/aistudio/file_00000000490081f49e53d6ddd2167a62_fe3bbe49.png"
              alt={alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[center_20%]"
            />
          </div>
          <div className="min-w-0 text-right">
            <div className="text-[11px] sm:text-[12px] text-[#aa88ff] font-medium mb-1">
              معرفی تخصصی و خدمات دیجیتال
            </div>
            <div
              className={`${
                compact ? 'text-[14px]' : 'text-[18px] sm:text-[24px]'
              } font-bold text-white leading-snug`}
            >
              مهرداد محمودخانلی
            </div>
            {!compact && (
              <div className="text-[12px] sm:text-[13.5px] text-[#cfcfcf] mt-1">
                مدیر فناوری · توسعه‌دهنده وب و ربات هوشمند · متخصص اتوماسیون n8n
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const renderSvgContent = () => {
    switch (slug) {
      case 'ai-website-design':
        return (
          <svg viewBox="0 0 1600 900" className="w-full h-full" fill="none" role="img" aria-label={alt}>
            <title>{alt}</title>
            <rect width="1600" height="900" fill="#090814" />
            <rect x="200" y="130" width="900" height="640" rx="20" fill="#111024" stroke="#aa88ff" strokeWidth="3" />
            <rect x="200" y="130" width="900" height="72" rx="20" fill="#181633" />
            <rect x="260" y="250" width="460" height="36" rx="8" fill="#aa88ff" fillOpacity="0.85" />
            <rect x="260" y="315" width="380" height="20" rx="6" fill="#6b7280" fillOpacity="0.5" />
            <rect x="260" y="385" width="780" height="160" rx="14" fill="#171530" stroke="#4f46e5" strokeWidth="2" />
            <rect x="260" y="585" width="240" height="130" rx="12" fill="#15142b" stroke="#2e2b59" strokeWidth="2" />
            <rect x="530" y="585" width="240" height="130" rx="12" fill="#15142b" stroke="#2e2b59" strokeWidth="2" />
            <rect x="800" y="585" width="240" height="130" rx="12" fill="#15142b" stroke="#2e2b59" strokeWidth="2" />
            <circle cx="1290" cy="450" r="145" fill="#17122e" stroke="#aa88ff" strokeWidth="3" />
            <path d="M1290 340 L1315 425 L1400 450 L1315 475 L1290 560 L1265 475 L1180 450 L1265 425 Z" fill="#aa88ff" />
            <line x1="1100" y1="450" x2="1145" y2="450" stroke="#aa88ff" strokeWidth="4" strokeDasharray="8 8" />
          </svg>
        );
      case 'smart-bot-design':
        return (
          <svg viewBox="0 0 1600 900" className="w-full h-full" fill="none" role="img" aria-label={alt}>
            <title>{alt}</title>
            <rect width="1600" height="900" fill="#070d14" />
            <rect x="240" y="210" width="380" height="420" rx="36" fill="#0f1b2b" stroke="#38bdf8" strokeWidth="3" />
            <circle cx="370" cy="360" r="32" fill="#38bdf8" />
            <circle cx="490" cy="360" r="32" fill="#38bdf8" />
            <rect x="355" y="465" width="150" height="28" rx="14" fill="#aa88ff" />
            <line x1="430" y1="210" x2="430" y2="145" stroke="#38bdf8" strokeWidth="4" />
            <circle cx="430" cy="130" r="20" fill="#aa88ff" />
            <rect x="740" y="190" width="600" height="120" rx="22" fill="#112236" stroke="#38bdf8" strokeWidth="2.5" />
            <rect x="810" y="236" width="340" height="26" rx="8" fill="#cbd5e1" fillOpacity="0.8" />
            <rect x="820" y="380" width="540" height="120" rx="22" fill="#181633" stroke="#aa88ff" strokeWidth="2.5" />
            <rect x="890" y="426" width="380" height="26" rx="8" fill="#aa88ff" fillOpacity="0.85" />
            <rect x="740" y="570" width="600" height="120" rx="22" fill="#112236" stroke="#2dd4bf" strokeWidth="2.5" />
            <rect x="810" y="616" width="280" height="26" rx="8" fill="#2dd4bf" fillOpacity="0.8" />
          </svg>
        );
      case 'telegram-bot-development':
        return (
          <svg viewBox="0 0 1600 900" className="w-full h-full" fill="none" role="img" aria-label={alt}>
            <title>{alt}</title>
            <rect width="1600" height="900" fill="#060c18" />
            <rect x="560" y="90" width="480" height="720" rx="44" fill="#0d172a" stroke="#60a5fa" strokeWidth="3" />
            <rect x="610" y="170" width="380" height="110" rx="18" fill="#162544" />
            <rect x="610" y="310" width="310" height="90" rx="18" fill="#1d183b" stroke="#aa88ff" strokeWidth="2" />
            <rect x="610" y="460" width="180" height="72" rx="14" fill="#1f365c" stroke="#60a5fa" strokeWidth="2" />
            <rect x="810" y="460" width="180" height="72" rx="14" fill="#1f365c" stroke="#60a5fa" strokeWidth="2" />
            <rect x="610" y="555" width="380" height="72" rx="14" fill="#aa88ff" fillOpacity="0.25" stroke="#aa88ff" strokeWidth="2" />
            <path d="M230 470 L460 350 L375 560 L330 485 Z" fill="#60a5fa" fillOpacity="0.85" />
            <path d="M1140 440 H1360" stroke="#aa88ff" strokeWidth="4" strokeDasharray="10 10" />
            <circle cx="1380" cy="440" r="54" fill="#161b33" stroke="#aa88ff" strokeWidth="3" />
          </svg>
        );
      case 'business-automation':
        return (
          <svg viewBox="0 0 1600 900" className="w-full h-full" fill="none" role="img" aria-label={alt}>
            <title>{alt}</title>
            <rect width="1600" height="900" fill="#080910" />
            <path d="M360 450 H640 M960 450 L1140 280 M960 450 L1140 620" stroke="#aa88ff" strokeWidth="4" strokeLinecap="round" />
            <rect x="160" y="360" width="220" height="180" rx="22" fill="#111827" stroke="#60a5fa" strokeWidth="3" />
            <rect x="640" y="340" width="320" height="220" rx="26" fill="#1c142e" stroke="#f97316" strokeWidth="3" />
            <rect x="1140" y="190" width="260" height="180" rx="22" fill="#111827" stroke="#aa88ff" strokeWidth="3" />
            <rect x="1140" y="530" width="260" height="180" rx="22" fill="#111827" stroke="#34d399" strokeWidth="3" />
            <circle cx="380" cy="450" r="12" fill="#60a5fa" />
            <circle cx="640" cy="450" r="12" fill="#f97316" />
            <circle cx="960" cy="450" r="12" fill="#aa88ff" />
            <circle cx="1140" cy="280" r="12" fill="#aa88ff" />
            <circle cx="1140" cy="620" r="12" fill="#34d399" />
          </svg>
        );
      case 'connect-ai-to-business':
        return (
          <svg viewBox="0 0 1600 900" className="w-full h-full" fill="none" role="img" aria-label={alt}>
            <title>{alt}</title>
            <rect width="1600" height="900" fill="#090712" />
            <line x1="800" y1="450" x2="360" y2="230" stroke="#aa88ff" strokeWidth="3" />
            <line x1="800" y1="450" x2="1240" y2="230" stroke="#60a5fa" strokeWidth="3" />
            <line x1="800" y1="450" x2="360" y2="670" stroke="#60a5fa" strokeWidth="3" />
            <line x1="800" y1="450" x2="1240" y2="670" stroke="#aa88ff" strokeWidth="3" />
            <circle cx="800" cy="450" r="130" fill="#181230" stroke="#aa88ff" strokeWidth="4" />
            <circle cx="800" cy="450" r="56" fill="#aa88ff" fillOpacity="0.25" stroke="#aa88ff" strokeWidth="2" />
            <rect x="220" y="160" width="240" height="140" rx="20" fill="#121426" stroke="#aa88ff" strokeWidth="2.5" />
            <rect x="1140" y="160" width="240" height="140" rx="20" fill="#121426" stroke="#60a5fa" strokeWidth="2.5" />
            <rect x="220" y="600" width="240" height="140" rx="20" fill="#121426" stroke="#60a5fa" strokeWidth="2.5" />
            <rect x="1140" y="600" width="240" height="140" rx="20" fill="#121426" stroke="#aa88ff" strokeWidth="2.5" />
          </svg>
        );
      case 'website-and-app-design':
      default:
        return (
          <svg viewBox="0 0 1600 900" className="w-full h-full" fill="none" role="img" aria-label={alt}>
            <title>{alt}</title>
            <rect width="1600" height="900" fill="#070a10" />
            <rect x="180" y="180" width="840" height="520" rx="22" fill="#0e1726" stroke="#60a5fa" strokeWidth="3" />
            <rect x="120" y="700" width="960" height="32" rx="16" fill="#1e293b" />
            <rect x="240" y="250" width="720" height="140" rx="14" fill="#152238" />
            <rect x="240" y="425" width="340" height="210" rx="14" fill="#152238" stroke="#34d399" strokeWidth="2" />
            <rect x="620" y="425" width="340" height="210" rx="14" fill="#152238" stroke="#60a5fa" strokeWidth="2" />
            <rect x="1120" y="230" width="280" height="510" rx="34" fill="#0e1924" stroke="#34d399" strokeWidth="3" />
            <rect x="1155" y="300" width="210" height="120" rx="14" fill="#172b3a" />
            <rect x="1155" y="445" width="210" height="95" rx="14" fill="#172b3a" />
            <rect x="1155" y="565" width="210" height="95" rx="14" fill="#34d399" fillOpacity="0.25" stroke="#34d399" strokeWidth="2" />
          </svg>
        );
    }
  };

  return (
    <div className="w-full aspect-video rounded-lg overflow-hidden border border-[#2a2a2a] bg-[#07070c]">
      {renderSvgContent()}
    </div>
  );
};
