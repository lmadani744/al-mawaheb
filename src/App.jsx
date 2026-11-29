import { useState, useEffect } from 'react'
import logo from './assets/logo.webp'
import assocLogo from './assets/ajk-logo.webp'
import { CATEGORIES_DATA, MAX_TEAMS } from './data/teams.js'

const WHATSAPP_DISPLAY = '0767097748'
const WHATSAPP_URL = 'https://wa.me/212767097748'
const INSTAGRAM_HANDLE = 'chabab.kalaya_club'
const INSTAGRAM_URL = 'https://www.instagram.com/chabab.kalaya_club'

const NAV = [
  ['#about', 'عن البطولة'],
  ['#format', 'نظام المنافسة'],
  ['#stages', 'مراحل البطولة'],
  ['#categories', 'الفئات العمرية'],
  ['#/teams', 'الفرق المشاركة'],
  ['#organizer', 'المنظِّم'],
  ['#contact', 'التسجيل'],
]

const LTR = (t) => `\u202D${t}\u202C` // يثبّت ترتيب الأرقام من اليسار لليمين

const WaIcon = ({ s = 26 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" />
    <path d="M9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.3-1.8-1-.8.7a3.6 3.6 0 0 1-1.5-1.5l.7-.8-1-1.8z" />
  </svg>
)
const IgIcon = ({ s = 26 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
)

function Section({ id, title, lead, children }) {
  return (
    <section id={id} className="max-w-5xl mx-auto px-5 py-12 md:py-20">
      <h2 className="text-[clamp(2rem,7vw,3.5rem)] font-bold text-green">{title}</h2>
      <div className="h-1.5 w-20 rounded-full bg-gold mt-3 mb-6" />
      {lead && <div className="text-[1.0625rem] md:text-xl text-mute max-w-3xl mb-8 space-y-4">{lead}</div>}
      {children}
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 bg-deep/95 backdrop-blur border-b border-white/10 text-white pt-[env(safe-area-inset-top,0px)]">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-kufi text-xl font-bold text-gold">
          <img src={logo} alt="" className="w-9 h-9 rounded-full bg-white p-0.5 object-contain" />
          بطولة المواهب
        </a>
        <nav className="hidden lg:flex gap-4 text-base">
          {NAV.map(([h, l]) => <a key={h} href={h} className="hover:text-gold transition-colors">{l}</a>)}
        </nav>
        <button className="lg:hidden w-11 h-11 grid place-items-center rounded-lg active:bg-white/10" aria-label="القائمة" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>
      {open && (
        <nav className="lg:hidden px-4 pb-3 bg-deep border-t border-white/10">
          {NAV.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 text-lg border-b border-white/10 last:border-0 active:text-gold">
              {l}<span className="text-gold">‹</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

const FACTS = ['11 – 20 سنة', 'دوري بنظام النقاط', 'ذهاب · ميركاتو · إياب']

function Hero() {
  return (
    <section id="top" className="pitch text-white">
      <div className="max-w-5xl mx-auto px-5 pt-8 pb-12 md:py-20 grid md:grid-cols-5 gap-8 md:gap-10 items-center text-center md:text-start">
        <div className="md:col-span-2 md:order-2 flex justify-center rise">
          <div className="rounded-full bg-white p-4 md:p-6 shadow-[0_0_0_8px_rgba(251,177,48,.35)]">
            <img src={logo} alt="شعار بطولة المواهب – النسخة الثانية" className="w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 object-contain" />
          </div>
        </div>
        <div className="md:col-span-3 md:order-1 rise">
          <p className="inline-block rounded-full bg-gold text-deep font-bold px-4 py-0.5 mb-4">النسخة الثانية</p>
          <h1 className="text-[clamp(2.4rem,10vw,5rem)] font-bold">بطولة المواهب لكرة القدم</h1>
          <p className="font-kufi text-[clamp(1.4rem,5.5vw,2.4rem)] text-gold mt-3">الرياضة، أخلاق وتربية</p>
          <p className="mt-4 text-lg md:text-xl text-white/85 max-w-xl mx-auto md:mx-0">
            دوري بنظام النقاط يجمع الفرق الناشئة في العالم القروي، ويمنح الشباب فرصة حقيقية لإظهار موهبتهم داخل الملعب.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-center md:justify-start text-lg">
            <a href="#contact" className="rounded-xl bg-gold text-deep font-bold px-7 py-3.5 active:scale-[.98] transition">سجّل فريقك الآن</a>
            <a href="#format" className="rounded-xl border border-white/40 px-7 py-3.5 active:bg-white/10 transition">تعرّف على نظام البطولة</a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2 justify-center md:justify-start text-sm sm:text-base">
            {FACTS.map((f) => <li key={f} className="rounded-full border border-gold/50 bg-white/5 px-3.5 py-1">{f}</li>)}
          </ul>
        </div>
      </div>
      <div className="h-1.5 bg-gold" />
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
      <div className="grid md:grid-cols-3 gap-4">
        {PILLARS.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-card border border-line border-t-4 border-t-gold p-5">
            <h3 className="text-xl font-bold text-green mb-1">{t}</h3>
            <p className="text-mute">{d}</p>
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
      <Section id="format" title="نظام المنافسة" lead={<p>تعتمد البطولة نظام الدوري، حيث تلتقي جميع الفرق المشاركة فيما بينها، ويُحسم الترتيب بمجموع النقاط.</p>}>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
          {POINTS.map(([n, l, style]) => (
            <div key={l} className={`rounded-2xl text-center py-6 sm:py-10 ${style}`}>
              <div className="font-kufi text-[clamp(3.5rem,16vw,7rem)] font-bold leading-none">{n}</div>
              <div className="mt-2 text-base sm:text-xl font-bold leading-tight">{n === '1' ? 'نقطة' : 'نقاط'}<br />{l}</div>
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
    <Section id="stages" title="مراحل البطولة" lead={<p>تُنظَّم البطولة على ثلاث مراحل متتابعة، تتوسطها فترة انتقالات تمنح الفرق فرصة لإعادة بناء صفوفها.</p>}>
      <ol className="relative grid gap-5 md:grid-cols-3">
        <span aria-hidden="true" className="md:hidden absolute top-4 bottom-4 start-[1.4rem] w-0.5 bg-gold/50" />
        {STAGES.map(([t, d], i) => (
          <li key={t} className="relative flex md:block gap-4 items-start">
            <span className="font-kufi shrink-0 z-10 w-11 h-11 rounded-full bg-gold text-deep font-bold text-xl grid place-items-center ring-4 ring-[var(--bg)] md:absolute md:-top-5 md:end-5">{i + 1}</span>
            <div className="flex-1 rounded-2xl bg-card border border-line p-5 md:pt-8 md:h-full">
              <h3 className="text-xl md:text-2xl font-bold text-green">{t}</h3>
              <p className="mt-1 text-mute">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

const CATEGORIES = [
  ['الفئة الأولى', '11 – 15', 'الأشبال: أولى خطوات الموهبة في ميدان المنافسة.'],
  ['الفئة الثانية', '16 – 20', 'الشباب: مرحلة النضج وإثبات الذات.'],
]

function Categories() {
  return (
    <div className="pitch text-white">
      <Section id="categories" title="الفئات العمرية">
        <div className="grid sm:grid-cols-2 gap-4">
          {CATEGORIES.map(([t, age, d]) => (
            <div key={t} className="rounded-2xl border border-gold/60 bg-white/5 p-6">
              <p className="text-gold font-bold text-lg">{t}</p>
              <p className="font-kufi text-[clamp(3rem,13vw,4.5rem)] font-bold leading-tight my-1">{age} <span className="text-2xl text-white/80">سنة</span></p>
              <p className="text-white/80">{d}</p>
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
      <ul className="grid md:grid-cols-2 gap-3">
        {GOALS.map((g) => (
          <li key={g} className="flex gap-3 items-start rounded-xl bg-card border border-line p-4">
            <svg className="shrink-0 mt-0.5" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="#00703a" />
              <path d="M7 12.5l3.2 3.2L17 9" stroke="#fbb130" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-lg">{g}</span>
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
        <div className="rounded-3xl bg-green text-white px-5 py-8 md:p-12 text-center">
          <img src={assocLogo} alt="شعار جمعية شباب قلعية للبيئة والتنمية المستدامة" className="w-40 h-40 md:w-52 md:h-52 object-contain rounded-3xl bg-white p-3 mx-auto mb-5 shadow-[0_0_0_6px_rgba(251,177,48,.45)]" />
          <p className="text-white/80 mb-1">تنظّم البطولة</p>
          <p className="font-kufi text-[clamp(1.7rem,7vw,3.2rem)] font-bold text-gold">جمعية شباب قلعية للبيئة والتنمية المستدامة</p>
          <p className="font-kufi text-xl md:text-3xl mt-5">الرياضة، أخلاق وتربية</p>
        </div>
      </Section>
    </div>
  )
}

function Contact() {
  const card = 'rounded-2xl p-5 flex items-center gap-4 active:scale-[.99] transition'
  const ico = 'shrink-0 w-14 h-14 rounded-full bg-gold text-deep grid place-items-center'
  return (
    <Section id="contact" title="للتسجيل والتواصل" lead={<p>هل ترغب في تسجيل فريقك أو الاستفسار عن البطولة؟ تواصل معنا مباشرة عبر واتساب أو إنستغرام.</p>}>
      <div className="grid sm:grid-cols-2 gap-4">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${card} bg-green text-white`}>
          <span className={ico}><WaIcon s={30} /></span>
          <span>
            <span className="block text-white/80">واتساب</span>
            <span dir="ltr" className="block font-kufi text-3xl font-bold text-gold">{WHATSAPP_DISPLAY}</span>
          </span>
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${card} bg-deep text-white border border-gold/60`}>
          <span className={ico}><IgIcon s={30} /></span>
          <span className="min-w-0">
            <span className="block text-white/80">إنستغرام</span>
            <span dir="ltr" className="block font-kufi text-2xl font-bold text-gold break-all">@{INSTAGRAM_HANDLE}</span>
          </span>
        </a>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="pitch text-white/85 text-center py-8 px-5 pb-28 md:pb-8">
      <img src={logo} alt="" className="w-16 h-16 object-contain rounded-full bg-white p-1.5 mx-auto mb-3" />
      <p className="font-kufi text-xl text-gold">بطولة المواهب لكرة القدم – النسخة الثانية</p>
      <p className="mt-1">تنظيم جمعية شباب قلعية للبيئة والتنمية المستدامة</p>
    </footer>
  )
}

function MobileBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-deep/95 backdrop-blur border-t border-gold/40 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] flex gap-3">
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gold text-deep font-bold text-lg py-3 active:brightness-95">
        <WaIcon s={22} /> سجّل عبر واتساب
      </a>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="إنستغرام" className="w-14 grid place-items-center rounded-xl border border-gold/60 text-gold active:bg-white/10">
        <IgIcon s={24} />
      </a>
    </div>
  )
}

/* ---------- الفرق المشاركة ---------- */
const Silhouette = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <circle cx="12" cy="8" r="4.2" /><path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
  </svg>
)

function PlayerPhoto({ src, alt, className = '' }) {
  return src ? (
    <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
  ) : (
    <div className={`grid place-items-center bg-green/10 text-green/60 ${className}`}><Silhouette className="w-1/2 h-1/2" /></div>
  )
}

function TeamBadge({ team, size = 'w-16 h-16 text-3xl' }) {
  return team.logo ? (
    <img src={team.logo} alt={`شعار ${team.name}`} className={`${size} rounded-full object-cover bg-white border-2 border-gold shrink-0`} />
  ) : (
    <span className={`${size} rounded-full bg-gold text-deep font-kufi font-bold grid place-items-center shrink-0`}>{team.name.trim().charAt(0)}</span>
  )
}

function TeamsTeaser() {
  return (
    <Section id="teams" title="الفرق المشاركة" lead={<p>تستوعب كل فئة ما يصل إلى {MAX_TEAMS} فرق. تعرّف على الفرق المشاركة وعلى لاعبيها في كل فئة.</p>}>
      <div className="grid sm:grid-cols-2 gap-4">
        {CATEGORIES_DATA.map((c) => (
          <a key={c.key} href={`#/teams/${c.key}`} className="rounded-2xl bg-card border border-line border-t-4 border-t-gold p-5 flex items-center justify-between gap-4 active:scale-[.99] transition">
            <span>
              <span className="block text-green font-bold text-xl">{c.title}</span>
              <span className="block text-mute">{LTR(c.age)} سنة</span>
            </span>
            <span className="text-center shrink-0">
              <span className="block font-kufi text-4xl font-bold text-gold leading-none">{c.teams.length}<span className="text-xl text-mute"> / {MAX_TEAMS}</span></span>
              <span className="text-sm text-mute">فرق مسجلة</span>
            </span>
          </a>
        ))}
      </div>
      <a href="#/teams" className="mt-6 inline-block rounded-xl bg-green text-white font-bold text-lg px-7 py-3.5 active:scale-[.98] transition">استعرض الفرق المشاركة</a>
    </Section>
  )
}

function PageBand({ crumbs, title, children }) {
  return (
    <section className="pitch text-white">
      <div className="max-w-5xl mx-auto px-5 pt-6 pb-8 md:py-12">
        <nav className="text-sm md:text-base text-white/75 flex flex-wrap gap-x-2">
          {crumbs.map(([h, l], i) => (
            <span key={l} className="flex gap-2">
              {h ? <a href={h} className="hover:text-gold underline-offset-4 hover:underline">{l}</a> : <span className="text-gold">{l}</span>}
              {i < crumbs.length - 1 && <span aria-hidden="true">›</span>}
            </span>
          ))}
        </nav>
        <h1 className="text-[clamp(2rem,8vw,3.5rem)] font-bold mt-3">{title}</h1>
        {children}
      </div>
      <div className="h-1.5 bg-gold" />
    </section>
  )
}

function TeamCard({ team, catKey }) {
  const shown = team.players.slice(0, 5)
  return (
    <a href={`#/teams/${catKey}/${team.id}`} className="rounded-2xl bg-card border border-line p-5 flex flex-col gap-4 hover:border-gold active:scale-[.99] transition">
      <div className="flex items-center gap-4">
        <TeamBadge team={team} />
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-green leading-snug">{team.name}</h3>
          <p className="text-mute text-base">{team.players.length} لاعبًا</p>
        </div>
      </div>
      {shown.length > 0 && (
        <div className="flex">
          {shown.map((p, i) => (
            <PlayerPhoto key={i} src={p.photo} alt={p.name} className={`w-11 h-11 rounded-full border-2 border-[var(--card)] ${i ? '-ms-3' : ''}`} />
          ))}
          {team.players.length > shown.length && (
            <span className="-ms-3 w-11 h-11 rounded-full bg-gold text-deep text-sm font-bold grid place-items-center border-2 border-[var(--card)]">+{team.players.length - shown.length}</span>
          )}
        </div>
      )}
      <span className="text-green font-bold mt-auto">عرض اللاعبين ‹</span>
    </a>
  )
}

function EmptySlot({ n }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-line p-5 flex items-center gap-4 text-mute min-h-[7.5rem]">
      <span className="w-14 h-14 rounded-full border-2 border-dashed border-line grid place-items-center font-kufi text-2xl">{n}</span>
      <span>مكان شاغر</span>
    </div>
  )
}

function TeamsPage({ catKey, teamId }) {
  const cat = CATEGORIES_DATA.find((c) => c.key === catKey) || CATEGORIES_DATA[0]
  const team = teamId && cat.teams.find((t) => t.id === teamId)

  if (team) {
    return (
      <>
        <PageBand crumbs={[['#top', 'الرئيسية'], ['#/teams', 'الفرق المشاركة'], [`#/teams/${cat.key}`, cat.title], [null, team.name]]} title={team.name}>
          <div className="mt-4 flex items-center gap-4">
            <TeamBadge team={team} size="w-20 h-20 text-4xl" />
            <p className="text-white/85 text-lg">{cat.title} · {LTR(cat.age)} سنة<br />{team.players.length} لاعبًا</p>
          </div>
        </PageBand>
        <section className="max-w-5xl mx-auto px-5 py-10 md:py-16">
          {/* معلومات المدرب */}
          {team.coach && (
            <div className="rounded-2xl bg-card border border-line p-5 mb-10">
              <h2 className="text-2xl font-bold text-green mb-5">
                الطاقم التقني
              </h2>

              <div className="flex items-center gap-4">
                {team.coach.photo ? (
                  <img
                    src={team.coach.photo}
                    alt={team.coach.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-gold"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-green/10 text-green grid place-items-center">
                    <Silhouette className="w-10 h-10" />
                  </div>
                )}

                <div>
                  <p className="text-sm text-mute">مدرب الفريق</p>

                  <h3 className="text-xl font-bold text-green">
                    {team.coach.name}
                  </h3>

                  {team.coach.phone && (
                    <p className="text-mute mt-1" dir="ltr">
                      {team.coach.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
          <h2 className="text-[clamp(1.6rem,6vw,2.4rem)] font-bold text-green">لاعبو الفريق</h2>
          <div className="h-1.5 w-20 rounded-full bg-gold mt-3 mb-8" />
          {team.players.length === 0 ? (
            <p className="text-mute text-lg">ستُضاف قائمة لاعبي الفريق قريبًا.</p>
          ) : (
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-5">
              {team.players.map((p, i) => (
                <li key={i} className="rounded-2xl overflow-hidden bg-card border border-line">
                  <div className="relative">
                    <PlayerPhoto src={p.photo} alt={p.name} className="w-full aspect-[3/4]" />
                    {p.number != null && <span className="absolute top-2 start-2 w-9 h-9 rounded-full bg-gold text-deep font-kufi font-bold text-lg grid place-items-center shadow">{p.number}</span>}
                  </div>
                  
<div className="px-3 py-3 text-center">
  <p className="font-bold leading-snug">{p.name}</p>

  {p.year && (
    <p className="text-sm text-mute mt-1">
      سنة الميلاد: {p.year}
    </p>
  )}
</div>

                </li>
              ))}
            </ul>
          )}
          <a href={`#/teams/${cat.key}`} className="mt-10 inline-block rounded-xl border border-green text-green font-bold px-6 py-3 active:bg-green/10">‹ العودة إلى فرق {cat.title}</a>
        </section>
      </>
    )
  }

  const slots = Array.from({ length: MAX_TEAMS }, (_, i) => cat.teams[i] || null)
  return (
    <>
      <PageBand crumbs={[['#top', 'الرئيسية'], [null, 'الفرق المشاركة']]} title="الفرق المشاركة">
        <p className="mt-2 text-white/85 text-lg">تتسع كل فئة لـ {MAX_TEAMS} فرق. اختر فريقًا لعرض لاعبيه.</p>
      </PageBand>
      <section className="max-w-5xl mx-auto px-5 py-10 md:py-16">
        <div role="tablist" className="grid grid-cols-2 gap-2 mb-8">
          {CATEGORIES_DATA.map((c) => (
            <a key={c.key} role="tab" aria-selected={c.key === cat.key} href={`#/teams/${c.key}`}
               className={`rounded-xl text-center py-3 px-2 font-bold leading-tight border transition ${c.key === cat.key ? 'bg-green text-white border-green' : 'bg-card text-green border-line'}`}>
              {c.title}
              <span className="block text-sm font-normal opacity-80">{LTR(c.age)}</span>
            </a>
          ))}
        </div>
        <p className="text-mute mb-5">{cat.teams.length} من {MAX_TEAMS} فرق مسجلة في {cat.title}</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {slots.map((t, i) => t ? <TeamCard key={t.id} team={t} catKey={cat.key} /> : <EmptySlot key={i} n={i + 1} />)}
        </div>
      </section>
    </>
  )
}

function useHash() {
  const [h, setH] = useState(typeof window === 'undefined' ? '' : window.location.hash)
  useEffect(() => {
    const f = () => setH(window.location.hash)
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return h
}

export default function App() {
  const hash = useHash()
  const isTeams = hash.startsWith('#/teams')
  const [, , catKey, teamId] = hash.split('/')

  useEffect(() => {
    const id = hash.replace('#', '')
    if (isTeams || !id || id.startsWith('/')) { window.scrollTo(0, 0); return }
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [hash, isTeams])

  return (
    <>
      <Header />
      <main>
        {isTeams ? (
          <TeamsPage catKey={catKey} teamId={teamId} />
        ) : (
          <>
            <Hero />
            <About />
            <Format />
            <Stages />
            <Categories />
            <TeamsTeaser />
            <Goals />
            <Organizer />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
