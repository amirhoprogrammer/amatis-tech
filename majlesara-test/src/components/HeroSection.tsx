import {
  ArrowLeft,
  Award,
  CalendarCheck,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: "experience" | "vip" | "events" | "coverage";
}

interface HeroSectionProps {
  heroImageUrl?: string;
  onServicesClick?: () => void;
  onContactClick?: () => void;
}

const STATS: StatItem[] = [
  { id: "experience", value: "+10", label: "سال تجربه", icon: "experience" },
  { id: "vip", value: "پذیرایی VIP", label: "تخصصی", icon: "vip" },
  { id: "events", value: "+500", label: "مراسم برگزار شده", icon: "events" },
  {
    id: "coverage",
    value: "پوشش گسترده",
    label: "در سراسر ایران",
    icon: "coverage",
  },
];

function StatIcon({ type }: { type: StatItem["icon"] }) {
  const iconClass = "h-5 w-5 text-brand-primary shrink-0";

  switch (type) {
    case "experience":
      return <CalendarCheck className={iconClass} />;
    case "vip":
      return <Sparkles className={iconClass} />;
    case "events":
      return <Award className={iconClass} />;
    case "coverage":
      return <MapPin className={iconClass} />;
  }
}

export function HeroSection({
  heroImageUrl = "/HeroBanner.webp",
  onServicesClick,
  onContactClick,
}: HeroSectionProps) {
  return (
    <section
      className="relative w-full bg-brand-accent overflow-x-clip"
      dir="rtl"
    >
      <div
        className="relative min-h-[500px] lg:min-h-[580px] w-full bg-cover bg-[left_center] bg-no-repeat flex items-center"
        style={{ backgroundImage: `url(${heroImageUrl})` }}
      >

        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 bg-brand-accent/80"
        />

        <div className="relative z-10 w-full max-w-8xl mx-auto px-4 sm:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-start-0 lg:col-span-14 text-right flex flex-col items-start gap-4">
            <div className="flex items-center justify-center">
              <h2 className="text-sm sm:text-base font-medium text-brand-text text-center">
                خدمات پذیرایی و تشریفات
              </h2>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-text leading-tight text-center">
              مجلس <span className="text-brand-secondary">آرا</span>
            </h1>

            <p className="text-sm sm:text-base leading-7 text-brand-muted max-w-lg">
              مجلس آرا مجری تخصصی نمایشگاه‌های لوکس و رویدادهای رسمی با خدماتی
              بی‌نقص، طراحی چشم‌نواز و تشریفاتی در شأن برند شما.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 ">
              <button
                type="button"
                onClick={onServicesClick}
                className="btn-brand-secondary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base cursor-pointer shadow-sm bg-brand-secondary text-white/95 hover:bg-white/95 hover:text-brand-text hover:border-brand-secondary hover:border"
              >
                <span>مشاهده خدمات</span>
                <ArrowLeft className="h-4 w-4" />
              </button>

              <a
                href="#contact"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 rounded-full border border-brand-secondary bg-white/95 px-5 py-3 text-sm sm:text-base font-medium text-brand-text hover:bg-brand-secondary hover:text-white/95 transition-colors"
              >
                <span>ارتباط با ما</span>
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 -mt-8 lg:-mt-12 pb-8">
        <div className="surface-elevated rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden py-4">
          {STATS.map((item, index) => (
            <div
              key={item.id}
              className={[
                "flex items-center justify-center gap-3 px-6 ",
                index < STATS.length - 1
                  ? "border-b sm:border-b-0 lg:border-l border-brand-secondary/50"
                  : "",
                index === 0 || index === 2 ? "sm:border-l lg:border-l" : "",
              ].join(" ")}
            >
              <div className="leading-snug text-right">
                <div className="text-base sm:text-lg font-bold text-brand-text">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm text-brand-muted">
                  {item.label}
                </div>
              </div>
              <StatIcon type={item.icon} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
