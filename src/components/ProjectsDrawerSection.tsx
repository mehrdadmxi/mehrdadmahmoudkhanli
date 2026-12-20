import React, { useEffect, useState } from 'react';
import { ChevronDown, LayoutGrid, ArrowUpLeft } from 'lucide-react';

interface FeaturedProject {
  id: string;
  titlePrefix: string;
  name: string;
  url: string;
  domain: string;
  description?: string;
}

const SHOWCASE_URL = 'https://fresh-brook-269e.repaintsite.com/';
const SHOWCASE_DOMAIN = 'fresh-brook-269e.repaintsite.com';

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'botform',
    titlePrefix: 'طراحی و توسعه',
    name: 'وب‌سایت سه‌بعدی ثبت سفارش و نمونه‌کارها (BotForm)',
    url: 'https://botformweb.pages.dev/',
    domain: 'botformweb.pages.dev',
  },
  {
    id: 'aurumai',
    titlePrefix: 'طراحی و پیاده‌سازی',
    name: 'سیستم تحلیل تکنیکال چندتایم‌فریمی XAUUSD (AurumAI)',
    url: 'https://aurumai-73x.pages.dev/',
    domain: 'aurumai-73x.pages.dev',
  },
  {
    id: 'quotepro',
    titlePrefix: 'طراحی و توسعه',
    name: 'وب‌اپلیکیشن صدور پیش‌فاکتور و فاکتور رسمی (QuotePro)',
    url: 'https://quotepro.ir/',
    domain: 'quotepro.ir',
  },
  {
    id: 'nerkhnama',
    titlePrefix: 'طراحی و توسعه',
    name: 'وب‌اپلیکیشن نمایش لحظه‌ای قیمت طلا در بازار ایران (Nerkhnama)',
    url: 'https://nerkhnama.ai.studio/',
    domain: 'nerkhnama.ai.studio',
  },
  {
    id: 'meditime',
    titlePrefix: 'طراحی و توسعه',
    name: 'اپلیکیشن مدیریت و یادآوری دارو (MediTime)',
    url: 'https://meditime.nova-73c9a2.workers.dev/',
    domain: 'meditime.nova-73c9a2.workers.dev',
    description:
      'دستیار هوشمند و دقیق برای مصرف به‌موقع داروها؛ با آلارم تمام‌صفحه همراه با عکس دارو، حالت سالمند با صدای راهنمای فارسی، تقویم شمسی و مدیریت داروهای خانواده.',
  },
  {
    id: 'urmia-ai',
    titlePrefix: 'طراحی و توسعه',
    name: 'هوش مصنوعی اختصاصی و نامحدود (Urmia AI)',
    url: 'https://urmia-ai.pages.dev',
    domain: 'urmia-ai.pages.dev',
  },
  {
    id: 'digivcard',
    titlePrefix: 'طراحی و توسعه',
    name: 'کارت ویزیت الکترونیکی اختصاصی (DigiVCard)',
    url: 'https://digivcard.mahmudkhanlimehrdad.workers.dev',
    domain: 'digivcard.mahmudkhanlimehrdad.workers.dev',
    description:
      'ساخت کارت ویزیت الکترونیکی اختصاصی با امکان ثبت موقعیت مکانی و تمامی شبکه‌های مجازی، ساخت QR Code و لینک اختصاصی کارت ویزیت دیجیتالی، و امکان جستجو بر اساس فاصله و دسته‌بندی بین کارت‌های ویزیت دیجیتالی.',
  },
  {
    id: 'windowsweb',
    titlePrefix: 'طراحی و توسعه',
    name: 'ویندوز وب اختصاصی (WindowsWeb)',
    url: 'https://windowsweb.ir',
    domain: 'windowsweb.ir',
    description:
      'ویندوز وب اختصاصی برای هر کاربر با امکانات ذخیره فایل و تم‌های کلاسیک ۹۸، ۷، ۱۰ و ۱۱.',
  },
];

const ACHIEVEMENTS: Array<{ before: string; highlight?: string; after?: string }> = [
  { before: 'طراحی ربات‌های هوشمند ', highlight: 'Music Finder', after: ' و App Finder' },
  { before: 'طراحی و پیاده‌سازی ', highlight: 'ربات رزرو نوبت و مدیریت هوشمند خدمات' },
  { before: 'توسعه سیستم‌های ', highlight: 'اتوماسیون چندعاملی با n8n', after: ' جهت اتصال وب‌سرویس‌ها' },
  { before: 'طراحی و اجرای وب‌سایت ', highlight: 'اجاره آنلاین کنسول‌های PS4 و PS5' },
  { before: 'طراحی و استقرار سامانه‌های دیجیتال و ابزارهای کاربردی کسب‌وکار' },
];

interface ProjectsDrawerSectionProps {
  defaultOpen?: boolean;
}

const toPersianDigits = (n: number): string =>
  String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const ProjectsDrawerSection: React.FC<ProjectsDrawerSectionProps> = ({
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  useEffect(() => {
    setIsOpen(defaultOpen);
  }, [defaultOpen]);

  const projectCountFa = toPersianDigits(FEATURED_PROJECTS.length);
  const achievementCountFa = toPersianDigits(ACHIEVEMENTS.length);

  return (
    <section aria-labelledby="projects-section-heading" className="scroll-mt-4">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <h2
          id="projects-section-heading"
          className="text-[12px] font-medium tracking-[0.02em]"
          style={{ color: 'var(--accent)' }}
        >
          [ پروژه‌ها و دستاوردها ]
        </h2>
        <span className="text-[10.5px] text-[#9f9fb0]">
          {projectCountFa} پروژه فعال
        </span>
      </div>

      {/* Featured All-Projects Showcase Link directly above the drawer arrow */}
      <a
        href={SHOWCASE_URL}
        target="_blank"
        rel="noreferrer noopener"
        className="group relative block overflow-hidden rounded-lg border border-[#aa88ff]/60 bg-gradient-to-l from-[#1e1533]/95 via-[#13101f]/95 to-[#0b0a10]/95 p-3.5 mb-2 transition-all duration-300 hover:border-[#d8c8ff] hover:shadow-[0_10px_28px_-12px_rgba(170,136,255,0.45)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#aa88ff]/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#d8c8ff]/70 to-transparent"
        />

        <div className="relative flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#aa88ff]/45 bg-[#aa88ff]/15 text-[#e6dcff] transition-colors duration-300 group-hover:bg-[#aa88ff] group-hover:text-black">
            <LayoutGrid className="h-4 w-4" strokeWidth={1.8} />
          </div>

          <div className="min-w-0 flex-1 text-right">
            <div className="text-[13px] font-bold text-white leading-[1.5]">
              نمایشگاه تمام پروژه‌های من
            </div>
            <p className="mt-0.5 text-[11.5px] leading-[1.65] text-[#c7c2d6]">
              مشاهده یکجای تمام وب‌اپلیکیشن‌ها، ربات‌ها و نمونه‌کارهای فعال
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <span
                className="truncate text-[10.5px] font-mono text-[#bfa6ff] group-hover:text-[#e6dcff] transition-colors"
                dir="ltr"
              >
                {SHOWCASE_DOMAIN}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#aa88ff] px-2.5 py-1 text-[11px] font-semibold text-black transition-colors duration-200 group-hover:bg-white shrink-0">
                <span>ورود به نمایشگاه</span>
                <ArrowUpLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>
      </a>

      {/* Drawer Toggle Bar & Arrow */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="projects-drawer-panel"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`group w-full flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-right transition-all duration-300 cursor-pointer ${
          isOpen
            ? 'border-[#aa88ff]/60 bg-[#151122]/95 shadow-[0_6px_18px_-12px_rgba(170,136,255,0.5)]'
            : 'border-[#2d293a] bg-[#0b0a10]/85 hover:border-[#aa88ff]/50 hover:bg-[#13101d]/90'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${
              isOpen ? 'bg-[#aa88ff]' : 'bg-[#6f668a] group-hover:bg-[#aa88ff]'
            }`}
          />
          <div className="flex flex-col items-start gap-0.5 min-w-0">
            <span className="text-[12px] font-semibold text-white leading-[1.4]">
              {isOpen ? 'فهرست پروژه‌ها و دستاوردها' : 'مشاهده پروژه‌ها و دستاوردها'}
            </span>
            <span className="text-[10.5px] text-[#9b96ad] leading-[1.4]">
              {`${projectCountFa} پروژه لینک‌دار · ${achievementCountFa} دستاورد اجرایی`}
            </span>
          </div>
        </div>

        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10.5px] font-medium text-[#bfa6ff] group-hover:text-white transition-colors">
            {isOpen ? 'بستن' : 'باز کردن'}
          </span>
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-md border transition-all duration-300 ${
              isOpen
                ? 'border-[#aa88ff]/70 bg-[#aa88ff] text-black'
                : 'border-[#aa88ff]/35 bg-[#aa88ff]/12 text-[#d8c8ff] group-hover:bg-[#aa88ff]/25 group-hover:border-[#aa88ff]/60'
            }`}
            aria-hidden="true"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                isOpen ? 'rotate-180' : 'translate-y-[0.5px] group-hover:translate-y-[2px]'
              }`}
              strokeWidth={2.2}
            />
          </span>
        </span>
      </button>

      {/* Smooth Animated Drawer Content */}
      <div
        id="projects-drawer-panel"
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? 'grid-rows-[1fr] opacity-100 visible'
            : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-2 rounded-lg border border-[#2a2538] bg-[#07060b]/90 p-3 space-y-3">
            <div className="space-y-2">
              {FEATURED_PROJECTS.map((project, index) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  tabIndex={isOpen ? 0 : -1}
                  className="group flex flex-col gap-2 rounded-md border border-[#aa88ff]/30 bg-[#aa88ff]/[0.05] p-2.5 text-right transition-all duration-200 hover:border-[#aa88ff]/80 hover:bg-[#aa88ff]/[0.12]"
                >
                  <div className="flex items-start gap-2 w-full">
                    <span
                      className="mt-0.5 rounded bg-[#aa88ff]/15 px-1.5 py-0.5 text-[9.5px] font-mono text-[#c9b4ff] shrink-0 leading-none"
                      dir="ltr"
                    >
                      0{index + 1}
                    </span>
                    <div className="text-[12px] leading-[1.6] text-white font-medium min-w-0 flex-1">
                      {project.titlePrefix}{' '}
                      <span className="text-[#dfd3ff] font-semibold">
                        {project.name}
                      </span>
                    </div>
                  </div>

                  {project.description && (
                    <p className="text-[11px] leading-[1.7] text-[#c7c7d1] pr-7">
                      {project.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 pr-7">
                    <span className="text-[10.5px] text-[#8f89a3] group-hover:text-[#d8c8ff] transition-colors shrink-0">
                      مشاهده پروژه
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded bg-[#aa88ff]/90 px-2 py-0.5 text-[9.5px] font-semibold font-mono text-black transition-colors group-hover:bg-white max-w-full break-all"
                      dir="ltr"
                    >
                      <span>{project.domain}</span>
                      <span className="shrink-0">↗</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="border-t border-[#23202e] pt-2.5">
              <div className="text-[11px] font-medium text-[#b59eff] mb-2">
                سایر دستاوردها و سامانه‌های اجرایی
              </div>
              <ul className="space-y-1.5 text-[12px] leading-[1.75] text-[#d5d5de]">
                {ACHIEVEMENTS.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#aa88ff]/80"
                    />
                    <span>
                      {item.before}
                      {item.highlight && (
                        <span className="text-white font-medium">{item.highlight}</span>
                      )}
                      {item.after}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
