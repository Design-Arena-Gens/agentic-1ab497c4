import { CalendarDays, PhoneCall } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { title: "خانه", href: "#hero" },
  { title: "خدمات", href: "#services" },
  { title: "تکنولوژی", href: "#technology" },
  { title: "تیم ما", href: "#team" },
  { title: "نوبت‌گیری", href: "#booking" },
];

const services = [
  {
    title: "طراحی دیجیتال لبخند",
    description:
      "ارزیابی سه‌بعدی، شبیه‌سازی لبخند و ساخت روکش‌های پرسلن فوق‌العاده شفاف برای لبخندی طبیعی و هماهنگ.",
    icon: "✨",
    highlights: ["اسکنر داخل دهانی", "برنامه‌ریزی چهره محور", "روکش‌های نانو سرامیک"],
  },
  {
    title: "ایمپلنت فوری بدون بخیه",
    description:
      "جایگذاری ایمپلنت با تکنیک هدایت‌شده و پرهیز از جراحی‌های سنگین؛ بازگشت سریع به لبخند کامل در یک جلسه.",
    icon: "🦷",
    highlights: ["جراحی هدایت‌شده دیجیتال", "پروتز موقت همان روز", "پیگیری 360 درجه"],
  },
  {
    title: "ارتودنسی نامرئی",
    description:
      "الاینرهای شفاف با طراحی اختصاصی برای هر بیمار، حرکات دندان کنترل‌شده و نتایج قابل پیش‌بینی.",
    icon: "🪄",
    highlights: ["طراحی با هوش مصنوعی", "الاینرهای هایپراستیک", "مانیتورینگ آنلاین"],
  },
];

const stats = [
  { value: "۹۸٪", label: "رضایت بیماران در سال گذشته" },
  { value: "۳۲+", label: "سال تجربه متخصصان" },
  { value: "۴,۸۷۵", label: "طرح لبخند موفق" },
];

const testimonials = [
  {
    quote:
      "تجربه‌ای که در NovaDent داشتم کاملاً متفاوت از هر کلینیکی بود. تیم با آرامش کامل کار را جلو برد و نتیجه دقیقاً همان لبخند طبیعی بود که می‌خواستم.",
    name: "بهاره جعفری",
    role: "بنیان‌گذار استارتاپ مدیا",
  },
  {
    quote:
      "از اسکن سه‌بعدی تا طراحی روی آیپد، هر مرحله شفاف بود. ایمپلنت بدون درد انجام شد و بعد از چند ساعت با لبخند کامل از کلینیک خارج شدم.",
    name: "فرهاد کوهی",
    role: "مدیرعامل گروه صنعتی کوهی",
  },
  {
    quote:
      "الاینرهای نامرئی‌شان فوق‌العاده راحت بود. اپلیکیشن پیگیری باعث شد روند درمان را دقیق بدانم و هیچ مراقبتی را از دست ندادم.",
    name: "پریسا قاسمی",
    role: "مجری تلویزیون",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-[-20%] h-[32rem] bg-[radial-gradient(circle_at_top,rgba(55,176,182,0.12),transparent_65%)]" />
      <div className="absolute inset-y-0 left-0 hidden w-[24rem] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.45),transparent_70%)] sm:block" />

      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-32 pt-10 sm:px-10 lg:px-12">
        <header className="glass sticky top-4 z-30 flex items-center justify-between rounded-full px-6 py-3 shadow-lg">
          <div className="flex flex-row items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-2xl">
              🦷
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-muted">
                NovaDent Studio
              </p>
              <p className="text-sm text-muted/70">
                دندانپزشکی تخصصی زیبایی و دیجیتال
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="transition-colors hover:text-accent-dark"
              >
                {link.title}
              </a>
            ))}
          </nav>
          <a
            href="tel:02188888999"
            className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent-dark sm:flex"
          >
            <PhoneCall className="h-4 w-4" />
            ۰۲۱ ۸۸۸۸ ۸۹۹۹
          </a>
        </header>

        <section id="hero" className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-8">
            <span className="inline-flex max-w-fit items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold text-accent-dark shadow-lg shadow-accent/10">
              تجربه‌ای دقیق، آرام و لوکس
            </span>
            <h1 className="text-5xl font-semibold leading-tight text-foreground lg:text-6xl">
              دوباره عاشق لبخند خود شوید با
              <span className="block font-serif text-6xl font-semibold text-accent lg:text-7xl">
                NovaDent Studio
              </span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              از مشاوره دقیق دیجیتال تا بازسازی کامل لبخند؛ تیم ما با
              تجهیزات لیزر، اسکنر سه‌بعدی و فناوری هوش مصنوعی، تجربه‌ای بدون
              درد و با نتایج قابل پیش‌بینی برای شما می‌سازد.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="flex items-center gap-3 rounded-full bg-foreground px-7 py-3 text-sm font-semibold text-white shadow-2xl shadow-slate-500/20 transition hover:bg-accent-dark"
              >
                <CalendarDays className="h-4 w-4" />
                رزرو مشاوره تخصصی
              </a>
              <a
                href="#services"
                className="flex items-center gap-2 rounded-full border border-accent/40 px-6 py-3 text-sm font-semibold text-accent transition hover:bg-white/70"
              >
                مشاهده خدمات
              </a>
            </div>
            <div className="flex flex-wrap gap-8 pt-6 text-sm text-muted">
              {stats.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="text-3xl font-semibold text-foreground">
                    {item.value}
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <figure className="relative overflow-hidden rounded-[2.5rem]">
            <Image
              src="/hero-smile.jpg"
              alt="کلینیک دندانپزشکی NovaDent"
              className="h-full w-full object-cover"
              width={960}
              height={1280}
              priority
            />
            <figcaption className="absolute bottom-4 right-4 rounded-2xl bg-white/85 px-6 py-4 shadow-xl shadow-slate-600/15">
              <p className="text-sm font-semibold text-foreground">
                آرامش، دقت و لبخندی طبیعی
              </p>
              <p className="text-xs text-muted">اتاق‌های VIP با نور و موسیقی اختصاصی</p>
            </figcaption>
          </figure>
        </section>

        <section
          id="services"
          className="grid gap-8 rounded-[2.5rem] bg-white/80 p-10 shadow-[0_30px_60px_rgba(82,112,135,0.18)] lg:grid-cols-3"
        >
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col gap-6 rounded-3xl border border-white/60 bg-white/60 p-8 shadow-inner shadow-white/40 transition hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_18px_32px_rgba(47,120,142,0.12)]"
            >
              <span className="text-3xl">{service.icon}</span>
              <h3 className="text-2xl font-semibold text-foreground">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-2 flex flex-col gap-2 text-sm text-muted">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-full bg-secondary/70 px-4 py-2 text-foreground"
                  >
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section
          id="technology"
          className="grid gap-12 rounded-[2.5rem] bg-white/80 p-10 shadow-[0_30px_60px_rgba(82,112,135,0.18)] lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold text-accent-dark">
              فناوری‌های اختصاصی NovaLab
            </span>
            <h2 className="text-3xl font-semibold text-foreground">
              از اسکن سه‌بعدی تا پرینت دیجیتال، هر مرحله دقیق و سریع
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              لابراتوار اختصاصی ما با پرینترهای رزینی، ماشین‌های CAD/CAM و
              نرم‌افزارهای مدل‌سازی لبخند، روکش‌های فوق دقیق و الاینرهای
              اختصاصی را در همان روز آماده می‌کند. تمام مراحل با هوش مصنوعی
              تحلیل شده و فایل درمانی برای بررسی آنلاین در اختیار شما قرار می‌گیرد.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "اسکنر Prime 3D",
                  desc: "ثبت دیتای دندانی بدون پودر، دقت ۵ میکرون، انتقال ابری فوری.",
                },
                {
                  title: "لیزر Diode Blue",
                  desc: "جراحی‌های نرم بدون خونریزی، ترمیم بافت نرم و سفیدکنندگی سرد.",
                },
                {
                  title: "اتاق Motion Relax",
                  desc: "آرام‌بخش سینک‌شده با تنفس، مناسب بیماران نگران و کودکان.",
                },
                {
                  title: "مانیتورینگ NovaCare",
                  desc: "اپلیکیشن اختصاصی با چک‌لیست‌های تعاملی و چت مستقیم با پزشک.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-2 rounded-2xl border border-white/60 bg-white/70 p-5"
                >
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2.5rem]">
            <Image
              src="/tech-suite.jpg"
              alt="تجهیزات دیجیتال کلینیک NovaDent"
              width={960}
              height={1200}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-3xl bg-white/85 px-6 py-5 shadow-2xl shadow-slate-500/20">
              <p className="text-sm font-semibold text-foreground">NovaLab 24/7</p>
              <p className="text-xs text-muted">
                لابراتوار دیجیتال و پرینت سه‌بعدی اختصاصی برای آماده‌سازی فوری ترمیم‌ها
              </p>
            </div>
          </div>
        </section>

        <section
          id="team"
          className="grid gap-12 rounded-[2.5rem] bg-white/70 p-10 shadow-[0_30px_60px_rgba(82,112,135,0.18)] lg:grid-cols-[0.85fr_1.15fr]"
        >
          <figure className="relative overflow-hidden rounded-[2.5rem]">
            <Image
              src="/team.jpg"
              alt="تیم دندانپزشکی NovaDent"
              width={960}
              height={1200}
              className="h-full w-full object-cover"
            />
          </figure>
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold text-accent-dark">
              تیم متخصصان
            </span>
            <h2 className="text-3xl font-semibold text-foreground">
              ترکیب دانش دانشگاهی و هنر طراحی لبخند
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              تیم NovaDent از متخصصان دانشگاه‌های علوم پزشکی ایران، کلمبیا و
              میلان تشکیل شده است. ما درمان‌های پیچیده را با جلسات کوتاه،
              برنامه‌ریزی دقیق و پیگیری مستمر انجام می‌دهیم.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                "دکتر نرگس مرادی | متخصص پروتزهای دندانی و طرح لبخند دیجیتال",
                "دکتر سیاوش تیموری | فلوشیپ ایمپلنت‌های هدایت‌شده",
                "دکتر مایا اصلانی | ارتودنسی فلوئنت و الاینر نامرئی",
                "دکتر کسری موسوی | لیزر دندانپزشکی و درمان‌های بدون درد",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/70 p-4 text-sm text-muted"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[2.5rem] bg-white/85 p-10 shadow-[0_30px_60px_rgba(82,112,135,0.18)]">
          <div className="mb-10 flex flex-col gap-3 text-center">
            <span className="mx-auto w-fit rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold text-accent-dark">
              نظر بیماران
            </span>
            <h2 className="text-3xl font-semibold text-foreground">
              لبخندها، بهترین داستان ما هستند
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/60 bg-white/70 p-8 shadow-inner shadow-white/40"
              >
                <p className="text-sm leading-7 text-muted">{testimonial.quote}</p>
                <div>
                  <p className="text-base font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted">{testimonial.role}</p>
                </div>
              </blockquote>
            ))}
          </div>
        </section>

        <section
          id="booking"
          className="glass flex flex-col items-center gap-6 rounded-[2.75rem] px-12 py-14 text-center"
        >
          <span className="rounded-full bg-accent/15 px-4 py-1 text-xs font-semibold text-accent-dark">
            هماهنگی وقت
          </span>
          <h2 className="max-w-2xl text-3xl font-semibold text-foreground">
            یک جلسه ۴۵ دقیقه‌ای با متخصصان ما رزرو کنید و طرح لبخند شخصی خود را
            همان روز دریافت نمایید.
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            در این جلسه، اسکن سه‌بعدی داخل دهانی، عکس‌برداری دیجیتال و تحلیل
            هوشمند انجام می‌شود. سپس طرح نهایی لبخند و برنامه درمان با هزینه
            شفاف ارائه خواهد شد.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:02188888999"
              className="flex items-center gap-3 rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition hover:bg-accent-dark"
            >
              <PhoneCall className="h-4 w-4" />
              تماس مستقیم با کلینیک
            </a>
            <a
              href="https://wa.me/989121234567"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent/30 px-8 py-3 text-sm font-semibold text-accent transition hover:bg-white/70"
            >
              رزرو از طریق واتس‌اپ
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-8 pt-4 text-xs text-muted">
            <span>تهران، الهیه، بلوار فرشته، پلاک ۲۹، NovaDent Tower</span>
            <span>ساعت کاری: هر روز ۹ تا ۲۰</span>
          </div>
        </section>

        <footer className="flex flex-col gap-6 pb-10 text-center text-xs text-muted">
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://instagram.com"
              className="transition hover:text-accent-dark"
              target="_blank"
              rel="noreferrer"
            >
              اینستاگرام
            </a>
            <a
              href="mailto:hello@novadent.studio"
              className="transition hover:text-accent-dark"
            >
              hello@novadent.studio
            </a>
            <span>۰۲۱ ۸۸۸۸ ۸۹۹۹</span>
          </div>
          <p>© {new Date().getFullYear()} NovaDent Studio. تمامی حقوق محفوظ است.</p>
        </footer>
      </main>
    </div>
  );
}
