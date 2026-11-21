import { useState } from 'react'
import logo from './assets/logo.webp'
import assocLogo from './assets/ajk-logo.webp'

const WHATSAPP_DISPLAY = '0767097748'
const WHATSAPP_URL = 'https://wa.me/212767097748'
const INSTAGRAM_HANDLE = 'chabab.kalaya_club'
const INSTAGRAM_URL = 'https://www.instagram.com/chabab.kalaya_club'

const NAV = [
  ['about', 'عن البطولة'],
  ['format', 'نظام المنافسة'],
  ['stages', 'مراحل البطولة'],
  ['categories', 'الفئات العمرية'],
  ['goals', 'أهدافنا'],
  ['organizer', 'المنظِّم'],
  ['contact', 'التسجيل'],
]

function Section({ id, title, lead, children }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <h2 className="text-4xl sm:text-6xl font-bold text-green mb-4">{title}</h2>
      <div className="h-1.5 w-24 rounded-full bg-gold mb-6" />
      {lead && <div className="text-xl sm:text-2xl text-mute max-w-4xl mb-10 space-y-4">{lead}</div>}
      {children}
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 bg-deep/95 backdrop-blur border-b border-white/10 text-white pt-[env(safe-area-inset-top,0px)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 font-kufi text-2xl font-bold text-gold">
          <img src={logo} alt="" className="w-10 h-10 rounded-full bg-white p-0.5 object-contain" />
          بطولة المواهب
        </a>
        <nav className="hidden lg:flex gap-6 text-lg">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hover:text-gold transition-colors">{label}</a>
          ))}
        </nav>
        <button className="lg:hidden p-2" aria-label="القائمة" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden px-5 pb-4 grid gap-1 text-lg">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 border-t border-white/10">{label}</a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="pitch text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-24 grid lg:grid-cols-5 gap-10 items-center">
        <div className="lg:col-span-3 rise">
          <p className="inline-block rounded-full bg-gold text-deep font-bold text-lg px-5 py-1 mb-6">النسخة الثانية</p>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.25]">بطولة المواهب لكرة القدم</h1>
          <p className="font-kufi text-3xl sm:text-5xl text-gold mt-6">الرياضة، أخلاق وتربية</p>
          <p className="mt-6 text-xl sm:text-2xl text-white/85 max-w-2xl">
            دوري بنظام النقاط يجمع الفرق الناشئة في العالم القروي، ويمنح الشباب فرصة حقيقية لإظهار موهبتهم داخل الملعب.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 text-lg">
            <a href="#contact" className="rounded-xl bg-gold text-deep font-bold px-8 py-3 hover:brightness-110 transition">سجّل فريقك الآن</a>
            <a href="#format" className="rounded-xl border border-white/40 px-8 py-3 hover:bg-white/10 transition">تعرّف على نظام البطولة</a>
          </div>
        </div>
        <div className="lg:col-span-2 flex justify-center">
          <div className="rounded-full bg-white p-5 sm:p-7 shadow-[0_0_0_10px_rgba(251,177,48,.35)]">
            <img src={logo} alt="شعار بطولة المواهب – النسخة الثانية" className="w-60 h-60 sm:w-80 sm:h-80 object-contain" />
          </div>
        </div>
      </div>
      <div className="h-2 bg-gold" />
    </section>
  )
}

const PILLARS = [
  ['اكتشاف المواهب', 'احتضان الطاقات الشابة، وإتاحة الفرصة أمام اللاعبين لإبراز مؤهلاتهم وتطوير قدراتهم الكروية.'],
  ['التنافس الشريف', 'خلق أجواء رياضية تحفّز على التميز والإنجاز، وتسودها روح المنافسة والاحترام المتبادل.'],
  ['الرياضة، أخلاق وتربية', 'ترسيخ قيم الأخلاق والانضباط والتعاون واللعب النظيف، وجعل كرة القدم وسيلة للتربية وبناء شخصية الشباب.'],
]

function About() {
  return (
    <Section
      id="about"
      title="عن البطولة"
      lead={
        <>
          <p>
            تُعدّ <strong className="text-green">بطولة المواهب</strong> مبادرة رياضية كروية تستلهم انطلاقتها من شباب مدشر قلعية، التابع لجماعة سبت الزينات، وتتطلع بآفاقها إلى شباب العالم القروي عموماً، بمختلف فئاتهم العمرية. وتنظمها <strong className="text-green">جمعية شباب قلعية للبيئة والتنمية المستدامة</strong>، في إطار جهودها الرامية إلى النهوض بالرياضة في الوسط القروي، وتشجيع الطاقات الشابة، واكتشاف المواهب الكروية الواعدة واحتضانها.
          </p>
          <p>
            وتسعى هذه البطولة إلى توفير فضاء رياضي يتيح للاعبين الشباب فرصة إبراز مؤهلاتهم وقدراتهم، وتنمية مهاراتهم الكروية، من خلال أجواء تنافسية قائمة على الروح الرياضية والتعاون والاحترام المتبادل. كما تهدف إلى ترسيخ قيم المواطنة والعمل الجماعي، وجعل الرياضة رافعة للتأطير والتربية والإسهام في التنمية المحلية.
          </p>
        </>
      }
    >
      <div className="grid sm:grid-cols-3 gap-5">
        {PILLARS.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-card border border-line p-6 border-t-4 border-t-gold">
            <h3 className="text-2xl font-bold text-green mb-2">{t}</h3>
            <p className="text-lg text-mute">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

const POINTS = [
  ['3', 'فوز', 'bg-gold text-deep'],
  ['1', 'تعادل', 'bg-green text-white'],
  ['0', 'خسارة', 'bg-red-600 text-white'],
]

function Format() {
  return (
    <div className="bg-card border-y border-line">
      <Section
        id="format"
        title="نظام المنافسة"
        lead={<p>تعتمد البطولة نظام الدوري، حيث تلتقي جميع الفرق المشاركة فيما بينها، ويُحسم الترتيب بمجموع النقاط.</p>}
      >
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {POINTS.map(([n, label, style]) => (
            <div key={label} className={`rounded-2xl text-center py-8 sm:py-12 ${style}`}>
              <div className="font-kufi text-7xl sm:text-9xl font-bold leading-none">{n}</div>
              <div className="mt-3 text-lg sm:text-2xl font-bold">{n === '1' ? 'نقطة' : 'نقاط'} · {label}</div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

const STAGES = [
  ['مباريات الذهاب', 'تتنافس فيها جميع الفرق المشاركة فيما بينها لمرة واحدة.'],
  ['فترة الانتقالات (الميركاتو)', 'بعد انتهاء الذهاب، تتبادل الفرق اللاعبين فيما بينها لتعزيز صفوفها.'],
  ['مباريات الإياب', 'تنطلق بعد الانتقالات، وتُحسم فيها المراتب النهائية للدوري.'],
]

function Stages() {
  return (
    <Section
      id="stages"
      title="مراحل البطولة"
      lead={<p>تُنظَّم البطولة على ثلاث مراحل متتابعة، تتوسطها فترة انتقالات تمنح الفرق فرصة لإعادة بناء صفوفها.</p>}
    >
      <ol className="grid gap-8 md:grid-cols-3">
        {STAGES.map(([t, d], i) => (
          <li key={t} className="rounded-2xl bg-card border border-line p-7 pt-9 relative">
            <span className="font-kufi absolute -top-5 right-6 w-12 h-12 rounded-full bg-gold text-deep font-bold text-2xl grid place-items-center">{i + 1}</span>
            <h3 className="text-3xl font-bold text-green">{t}</h3>
            <p className="mt-2 text-xl text-mute">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

const CATEGORIES = [
  ['الفئة الأولى', 'من 11 إلى 15 سنة', 'الأشبال: أولى خطوات الموهبة في ميدان المنافسة.'],
  ['الفئة الثانية', 'من 16 إلى 20 سنة', 'الشباب: مرحلة النضج وإثبات الذات.'],
]

function Categories() {
  return (
    <div className="pitch text-white">
      <Section id="categories" title="الفئات العمرية">
        <div className="grid sm:grid-cols-2 gap-6">
          {CATEGORIES.map(([t, age, d]) => (
            <div key={t} className="rounded-2xl border border-gold/60 bg-white/5 p-8">
              <p className="text-xl text-gold font-bold">{t}</p>
              <p className="font-kufi text-5xl sm:text-6xl font-bold my-3">{age}</p>
              <p className="text-xl text-white/80">{d}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

const GOALS = [
  'تنمية الرياضة وتطويرها في العالم القروي',
  'اكتشاف المواهب الشابة وتشجيعها',
  'إتاحة الفرصة للاعبين الصغار لإبراز قدراتهم',
  'ترسيخ قيم العمل الجماعي والروح الرياضية واللعب النظيف',
  'تربية الناشئة على الأخلاق والانضباط داخل الملعب وخارجه',
]

function Goals() {
  return (
    <Section id="goals" title="أهدافنا" lead={<p>نؤمن بأن الملعب مدرسة، وأن الموهبة القروية تستحق منصة تليق بها.</p>}>
      <ul className="grid sm:grid-cols-2 gap-4">
        {GOALS.map((g) => (
          <li key={g} className="flex gap-4 items-start rounded-xl bg-card border border-line p-5">
            <svg className="shrink-0 mt-1" width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="#00703a" />
              <path d="M7 12.5l3.2 3.2L17 9" stroke="#fbb130" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xl">{g}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Organizer() {
  return (
    <div className="bg-card border-y border-line">
      <Section id="organizer" title="الجهة المنظِّمة">
        <div className="rounded-3xl bg-green text-white p-8 sm:p-12 text-center">
          <img src={assocLogo} alt="شعار جمعية شباب قلعية للبيئة والتنمية المستدامة" className="w-44 h-44 sm:w-56 sm:h-56 object-contain rounded-3xl bg-white p-3 mx-auto mb-6 shadow-[0_0_0_6px_rgba(251,177,48,.45)]" />
          <p className="text-xl text-white/80 mb-2">تنظّم البطولة</p>
          <p className="font-kufi text-4xl sm:text-6xl font-bold text-gold leading-snug">جمعية شباب قلعية للبيئة والتنمية المستدامة</p>
          <p className="font-kufi text-2xl sm:text-4xl mt-8">الرياضة، أخلاق وتربية</p>
        </div>
      </Section>
    </div>
  )
}

function Contact() {
  return (
    <Section
      id="contact"
      title="للتسجيل والتواصل"
      lead={<p>هل ترغب في تسجيل فريقك أو الاستفسار عن البطولة؟ تواصل معنا مباشرة عبر واتساب أو إنستغرام.</p>}
    >
      <div className="grid sm:grid-cols-2 gap-6">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
           className="group rounded-3xl bg-green text-white p-8 flex items-center gap-6 hover:brightness-110 transition">
          <span className="shrink-0 w-16 h-16 rounded-full bg-gold text-deep grid place-items-center">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" />
              <path d="M9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.3-1.8-1-.8.7a3.6 3.6 0 0 1-1.5-1.5l.7-.8-1-1.8z" />
            </svg>
          </span>
          <span>
            <span className="block text-xl text-white/80">واتساب</span>
            <span dir="ltr" className="block font-kufi text-3xl sm:text-4xl font-bold text-gold">{WHATSAPP_DISPLAY}</span>
          </span>
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
           className="group rounded-3xl bg-deep text-white p-8 flex items-center gap-6 border border-gold/60 hover:brightness-125 transition">
          <span className="shrink-0 w-16 h-16 rounded-full bg-gold text-deep grid place-items-center">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block text-xl text-white/80">إنستغرام</span>
            <span dir="ltr" className="block font-kufi text-2xl sm:text-3xl font-bold text-gold break-all">@{INSTAGRAM_HANDLE}</span>
          </span>
        </a>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="pitch text-white/85 text-center py-10 px-5 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] text-lg">
      <img src={logo} alt="" className="w-20 h-20 object-contain rounded-full bg-white p-2 mx-auto mb-4" />
      <p className="font-kufi text-2xl text-gold">بطولة المواهب لكرة القدم – النسخة الثانية</p>
      <p className="mt-1">تنظيم جمعية شباب قلعية للبيئة والتنمية المستدامة</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Format />
        <Stages />
        <Categories />
        <Goals />
        <Organizer />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
