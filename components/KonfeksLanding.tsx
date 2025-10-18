
"use client";
import React, { useEffect, useState } from "react";

type Lang = "en" | "tr" | "es";

const COPY = {
  en: {
    nav: { about: "About", solutions: "Solutions", capabilities: "Capabilities", why: "Why Konfeks", contact: "Contact" },
    heroBadgeA: "Global Textile Manufacturing Partner",
    heroBadgeB: "TR & UZ Hubs",
    heroH1: "One team for every problem in textiles.",
    heroP: "Konfeks is a solution‑first apparel manufacturer and sourcing partner. We combine agile Turkey operations with cost‑competitive Uzbekistan production to deliver speed, quality, and scale.",
    ctaStart: "Start a project",
    ctaCapabilities: "See capabilities",
    tags: ["MOQ 500–700", "Lead time 6–8 weeks", "BSCI/SEDEX partner sewing", "Woven • Knits • Jersey • Fleece"],
    aboutH2: "Built for speed, priced for scale",
    aboutP: "Since 1998, Konfeks has produced for European retailers and DTC brands. We operate a flexible model: in‑house cutting, ironing, packaging, and sampling; sewing through audited partner factories. Our Turkey base enables quick turns; our Uzbekistan hub brings strong price advantage with consistent fabric quality and vertical mills.",
    stat1k: "Monthly capacity (scalable)", stat1v: "35,000+ pcs",
    stat2k: "Core markets", stat2v: "FR • UK • NL • ES",
    stat3k: "Founded", stat3v: "1998",
    quickFacts: {
      title: "Quick Facts",
      items: [
        "Private, owner‑managed company",
        "Products: casualwear, loungewear, basics, fast fashion",
        "Certifications via partners: BSCI / SEDEX, GRS, GOTS (on request)",
        "EU logistics ready: EAN‑128 cartons, palletized shipments",
        "Hanging shipments available; wash/brand labels localized",
      ],
    },
    solutionsH2: "End‑to‑end solutions",
    solutionCards: [
      { t: "Design & Sampling", d: "Moodboards, tech packs, fit iterations. Rapid sampling with iterative feedback." },
      { t: "Sourcing & Manufacturing", d: "Turkey speed + Uzbekistan value. Jersey, fleece, knits, woven programs." },
      { t: "Quality & Compliance", d: "BSCI/SEDEX partner sewing, inline checks, AQL final inspection, carton labeling." },
    ],
    capabilitiesH2: "Capabilities",
    capabilities: [
      "Knits & Jersey (t‑shirts, dresses, polos)",
      "Fleece & Loungewear (hoodies, joggers, sets)",
      "Woven basics (shirts, light outer, bottoms)",
      "Embroidery, print, appliqué, jacquard",
      "Sustainable fibers (GRS, GOTS on request)",
      "Packaging: hangers, EAN‑128, palletized",
    ],
    typicalProgram: {
      title: "Typical Program",
      steps: [
        "Brief & target price alignment",
        "Samples in 7–10 days",
        "Confirmed MOQ 500–700 per style",
        "Bulk lead time 6–8 weeks",
        "Final QC + compliant packing",
        "EU delivery terms as agreed",
      ],
      cta: "Request a quote",
    },
    whyH2: "Why brands choose Konfeks",
    why: [
      { t: "One partner, multiple hubs", d: "Turkey for speed, Uzbekistan for cost — we orchestrate both as one team." },
      { t: "Design‑savvy", d: "We speak fashion. Trend‑appropriate ideas that respect your brand DNA." },
      { t: "Transparent pricing", d: "Clear costings, flexible MOQs, success built on long‑term partnerships." },
      { t: "Compliance & quality", d: "Audited partners, consistent fabrics, and disciplined inline checks." },
      { t: "Scalable capacity", d: "35k+ monthly today, expandable on demand without quality trade‑offs." },
      { t: "Operational detail", d: "From hangers to EAN‑128 labels and pallets—we sweat the logistics." },
    ],
    contactH2: "Let’s build your next program",
    contactP: "Share targets, quantities, and timing—we’ll respond with a clear plan within one business day.",
    form: { name: "Name", email: "Email", company: "Company / Brand", message: "Tell us about your styles, target FOB, qty, timeline", send: "Send", agree: "By submitting, you agree to be contacted by Konfeks. We’ll only use your info to reply to this inquiry." },
    footer: { email: "Email", linkedin: "LinkedIn", deck: "Request our company presentation" },
  },
  tr: {
    nav: { about: "Hakkımızda", solutions: "Çözümler", capabilities: "Yetenekler", why: "Neden Konfeks", contact: "İletişim" },
    heroBadgeA: "Küresel Tekstil Üretim Ortağı",
    heroBadgeB: "Türkiye & Özbekistan",
    heroH1: "Tekstilde her sorun için tek ekip.",
    heroP: "Konfeks, çözüm odaklı bir hazır giyim üreticisi ve tedarik ortağıdır. Türkiye’nin çevik operasyonlarını, Özbekistan’ın maliyet avantajlı üretimiyle birleştirerek hız, kalite ve ölçek sunar.",
    ctaStart: "Projeye başlayalım",
    ctaCapabilities: "Yetenekleri gör",
    tags: ["MOQ 500–700", "Termin 6–8 hafta", "BSCI/SEDEX partner dikim", "Dokuma • Örme • Jersey • Şardon"],
    aboutH2: "Hız için kuruldu, ölçek için fiyatlandı",
    aboutP: "1998’den beri Konfeks, Avrupa perakendecileri ve DTC markaları için üretim yapıyor. Esnek bir modelle çalışırız: kesim, ütü, paketleme ve numune içeride; dikim denetimli çözüm ortaklarıyla. Türkiye üssü hızlı dönüş sağlar; Özbekistan üssü dikey tesislerle tutarlı kumaş kalitesi ve güçlü fiyat avantajı sunar.",
    stat1k: "Aylık kapasite (ölçeklenebilir)", stat1v: "35.000+ adet",
    stat2k: "Ana pazarlar", stat2v: "FR • UK • NL • ES",
    stat3k: "Kuruluş", stat3v: "1998",
    quickFacts: {
      title: "Kısa Bilgiler",
      items: [
        "Özel, sahip‑yönetimli şirket",
        "Ürünler: casual, ev giyimi, basic, hızlı moda",
        "Sertifikalar (partner): BSCI / SEDEX, GRS, GOTS (talep üzerine)",
        "AB lojistiğine hazır: EAN‑128 koliler, paletli sevkiyat",
        "Askılı sevkiyat; yıkama/marka etiketleri lokalize",
      ],
    },
    solutionsH2: "Uçtan uca çözümler",
    solutionCards: [
      { t: "Tasarım & Numune", d: "Moodboard, teknik föy, kalıp/fit iterasyonları. Hızlı numune ve geri bildirim döngüsü." },
      { t: "Tedarik & Üretim", d: "Türkiye hızı + Özbekistan değeri. Jersey, şardon, örme, dokuma programları." },
      { t: "Kalite & Uyum", d: "BSCI/SEDEX partner dikim, inline kontroller, AQL final, koli etiketleme." },
    ],
    capabilitiesH2: "Yetenekler",
    capabilities: [
      "Örme & Jersey (tişört, elbise, polo)",
      "Şardon & Ev Giyimi (hoodie, jogger, setler)",
      "Dokuma basic (gömlek, hafif üst, altlar)",
      "Nakış, baskı, aplike, jakar",
      "Sürdürülebilir elyaflar (GRS, GOTS talep üzerine)",
      "Paketleme: askı, EAN‑128, paletli",
    ],
    typicalProgram: {
      title: "Tipik Akış",
      steps: [
        "Brief & hedef fiyat uyumu",
        "7–10 günde numune",
        "Stil başına doğrulanmış MOQ 500–700",
        "Toplu üretim 6–8 hafta",
        "Final kalite kontrol + uyumlu paketleme",
        "AB teslim şartları mutabık kalınır",
      ],
      cta: "Teklif iste",
    },
    whyH2: "Markaların Konfeks’i seçme nedenleri",
    why: [
      { t: "Tek ortak, çoklu üs", d: "Hız için Türkiye, maliyet için Özbekistan — her ikisini tek ekip olarak yönetiyoruz." },
      { t: "Moda diline hâkim", d: "Trend‑uygun, marka DNA’nıza saygılı fikirler." },
      { t: "Şeffaf fiyatlama", d: "Net maliyetler, esnek MOQ, uzun vadeli ortaklığa odak." },
      { t: "Uyum & kalite", d: "Denetimli partnerler, tutarlı kumaş, disiplinli inline kontroller." },
      { t: "Ölçeklenebilir kapasite", d: "Bugün 35k+ aylık, kaliteyi bozmadan genişler." },
      { t: "Operasyonel detay", d: "Askıdan EAN‑128’e ve palete kadar—lojistiği ciddiye alırız." },
    ],
    contactH2: "Bir sonraki programınızı birlikte kuralım",
    contactP: "Hedef, adet ve zamanlamayı paylaşın—bir iş günü içinde net bir planla dönüş yapalım.",
    form: { name: "Ad Soyad", email: "E‑posta", company: "Şirket / Marka", message: "Stiller, hedef FOB, adet, zamanlama", send: "Gönder", agree: "Göndererek Konfeks’in sizinle iletişime geçmesini kabul edersiniz. Bilgilerinizi yalnızca bu talebe yanıt için kullanırız." },
    footer: { email: "E‑posta", linkedin: "LinkedIn", deck: "Sunumumuzu isteyin" },
  },
  es: {
    nav: { about: "Quiénes somos", solutions: "Soluciones", capabilities: "Capacidades", why: "Por qué Konfeks", contact: "Contacto" },
    heroBadgeA: "Socio global de fabricación textil",
    heroBadgeB: "Centros en TR y UZ",
    heroH1: "Un solo equipo para cada problema textil.",
    heroP: "Konfeks es un fabricante y socio de aprovisionamiento orientado a soluciones. Combinamos operaciones ágiles en Turquía con producción competitiva en Uzbekistán para ofrecer rapidez, calidad y escala.",
    ctaStart: "Iniciar un proyecto",
    ctaCapabilities: "Ver capacidades",
    tags: ["MOQ 500–700", "Plazo 6–8 semanas", "Confección BSCI/SEDEX", "Tejido plano • Punto • Jersey • Felpa"],
    aboutH2: "Hecho para la velocidad, con precio para escalar",
    aboutP: "Desde 1998, Konfeks produce para minoristas europeos y marcas DTC. Operamos un modelo flexible: corte, plancha, embalaje y muestras internas; confección con fábricas auditadas. Turquía permite rotaciones rápidas; Uzbekistán aporta ventaja de coste con calidad de tejido constante y fábricas verticales.",
    stat1k: "Capacidad mensual (escalable)", stat1v: "35.000+ uds",
    stat2k: "Mercados clave", stat2v: "FR • UK • NL • ES",
    stat3k: "Fundación", stat3v: "1998",
    quickFacts: {
      title: "Datos clave",
      items: [
        "Empresa privada y gestionada por sus dueños",
        "Productos: casual, homewear, básicos, fast fashion",
        "Certificaciones vía socios: BSCI / SEDEX, GRS, GOTS (a solicitud)",
        "Logística UE: cajas EAN‑128, envíos paletizados",
        "Envíos colgados disponibles; etiquetas locales",
      ],
    },
    solutionsH2: "Soluciones integrales",
    solutionCards: [
      { t: "Diseño y muestrario", d: "Moodboards, fichas técnicas, iteraciones de fitting. Muestras rápidas con feedback continuo." },
      { t: "Aprovisionamiento y fabricación", d: "Velocidad de Turquía + valor de Uzbekistán. Programas de jersey, felpa, punto y tejido." },
      { t: "Calidad y cumplimiento", d: "Confección con socios BSCI/SEDEX, controles en proceso, inspección AQL y etiquetado de cajas." },
    ],
    capabilitiesH2: "Capacidades",
    capabilities: [
      "Punto y jersey (camisetas, vestidos, polos)",
      "Felpa y homewear (sudaderas, joggers, conjuntos)",
      "Tejido básico (camisas, outer ligero, pantalones)",
      "Bordado, estampación, apliques, jacquard",
      "Fibras sostenibles (GRS, GOTS a solicitud)",
      "Embalaje: perchas, EAN‑128, paletizado",
    ],
    typicalProgram: {
      title: "Programa típico",
      steps: [
        "Brief y alineación de precio objetivo",
        "Muestras en 7–10 días",
        "MOQ confirmado 500–700 por estilo",
        "Plazo de producción 6–8 semanas",
        "QC final + embalaje conforme",
        "Términos de entrega UE según acuerdo",
      ],
      cta: "Solicitar cotización",
    },
    whyH2: "Por qué nos eligen las marcas",
    why: [
      { t: "Un socio, múltiples centros", d: "Turquía para velocidad, Uzbekistán para coste — lo orquestamos como un solo equipo." },
      { t: "Orientados al diseño", d: "Hablamos moda. Ideas acordes a la tendencia y a tu ADN de marca." },
      { t: "Precios transparentes", d: "Costes claros, MOQs flexibles, éxito basado en relaciones a largo plazo." },
      { t: "Cumplimiento y calidad", d: "Socios auditados, tejidos consistentes y controles en proceso disciplinados." },
      { t: "Capacidad escalable", d: "35k+ al mes hoy, ampliable bajo demanda sin sacrificar calidad." },
      { t: "Detalle operativo", d: "De perchas a etiquetas EAN‑128 y palés — cuidamos la logística." },
    ],
    contactH2: "Construyamos su próximo programa",
    contactP: "Comparta objetivos, cantidades y timing — responderemos con un plan claro en un día hábil.",
    form: { name: "Nombre", email: "Correo", company: "Empresa / Marca", message: "Háblenos de estilos, FOB objetivo, cantidades y plazos", send: "Enviar", agree: "Al enviar, acepta ser contactado por Konfeks. Solo usaremos su información para responder a esta consulta." },
    footer: { email: "Correo", linkedin: "LinkedIn", deck: "Solicitar presentación" },
  },
};

const CLIENTS = ["Damart", "Monsoon", "My Jewellery", "Lefties/Inditex", "Primark", "New Yorker"];

function LogoMark() {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="h-8 w-8 rounded-xl bg-slate-900/90 shadow-sm flex items-center justify-center">
        <span className="text-white font-semibold">K</span>
      </div>
      <div className="tracking-[0.2em] font-semibold uppercase text-slate-900">Konfeks</div>
    </div>
  );
}

function AnchorLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a href={`#${to}`} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
      {children}
    </a>
  );
}

function Section({ id, children, className = "" }: any) {
  return <section id={id} className={`scroll-mt-24 ${className}`}>{children}</section>;
}

function Stat({ k, v }: any) {
  return (
    <div className="p-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
      <div className="text-3xl font-bold tracking-tight">{v}</div>
      <div className="mt-1 text-sm text-slate-500">{k}</div>
    </div>
  );
}

function Badge({ children }: any) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
      {children}
    </span>
  );
}

export default function KonfeksLanding({ initialLang = "en" }: { initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    try {
      const saved = typeof window !== "undefined" ? localStorage.getItem("konfeks_lang") as Lang | null : null;
      const sys = typeof navigator !== "undefined" ? (navigator.language || (navigator.languages && navigator.languages[0]) || "en") : "en";
      const guess = (sys.toLowerCase().startsWith("tr") ? "tr" : sys.toLowerCase().startsWith("es") ? "es" : "en") as Lang;
      setLang(saved || guess || initialLang);
    } catch {}
  }, [initialLang]);

  const t = COPY[lang];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <LogoMark />
            <nav className="hidden md:flex items-center gap-8">
              {[
                { id: "about", label: t.nav.about },
                { id: "solutions", label: t.nav.solutions },
                { id: "capabilities", label: t.nav.capabilities },
                { id: "why", label: t.nav.why },
                { id: "contact", label: t.nav.contact },
              ].map(n => (
                <AnchorLink key={n.id} to={n.id}>{n.label}</AnchorLink>
              ))}
              <a href="#contact" className="ml-2 inline-flex items-center rounded-2xl px-4 py-2 text-sm font-semibold bg-slate-900 text-white shadow-sm hover:shadow-md">{t.ctaStart}</a>
            </nav>
            <div className="flex items-center gap-2">
              <select aria-label="Language" value={lang} onChange={(e)=>{ const v = e.target.value as Lang; setLang(v); try{localStorage.setItem('konfeks_lang', v);}catch{}}} className="text-sm border rounded-xl px-2 py-1">
                <option value="en">EN</option>
                <option value="tr">TR</option>
                <option value="es">ES</option>
              </select>
              <button className="md:hidden inline-flex items-center justify-center rounded-xl border p-2" aria-label="Open menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <Section id="home" className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
                <span>{t.heroBadgeA}</span>
                <span className="h-1 w-1 rounded-full bg-emerald-500"/>
                <span>{t.heroBadgeB}</span>
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                {t.heroH1}
              </h1>
              <p className="mt-4 text-lg text-slate-600 max-w-xl">
                {t.heroP}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-slate-900 text-white shadow-sm hover:shadow-md">{t.ctaStart}</a>
                <a href="#capabilities" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold border border-slate-300 hover:bg-slate-50">{t.ctaCapabilities}</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {t.tags.map((x:string)=> (<Badge key={x}>{x}</Badge>))}
              </div>
            </div>
            <div className="lg:pl-8">
              <div className="relative">
                <div className="absolute -inset-4 -z-10 bg-gradient-to-tr from-slate-200/60 to-white rounded-3xl blur-0"/>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-[4/5] rounded-2xl bg-[url('https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center"/>
                  <div className="aspect-[4/5] rounded-2xl bg-[url('https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center"/>
                  <div className="col-span-2 aspect-[16/9] rounded-2xl bg-[url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"/>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-70">
            {CLIENTS.map((c) => (
              <div key={c} className="text-sm text-center border border-slate-200 rounded-xl py-3 bg-white">{c}</div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="about" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.aboutH2}</h2>
              <p className="mt-4 text-slate-600 max-w-3xl">{t.aboutP}</p>
              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                <Stat k={t.stat1k} v={t.stat1v} />
                <Stat k={t.stat2k} v={t.stat2v} />
                <Stat k={t.stat3k} v={t.stat3v} />
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-slate-900/5 shadow-sm">
              <h3 className="font-semibold">{t.quickFacts.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {t.quickFacts.items.map((i:string)=> (<li key={i}>• {i}</li>))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="solutions" className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify_between gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.solutionsH2}</h2>
            <div className="hidden sm:flex gap-2">
              {t.solutionCards.map((c:any)=> (<Badge key={c.t}>{c.t}</Badge>))}
            </div>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {t.solutionCards.map((c:any) => (
              <div key={c.t} className="p-6 rounded-2xl bg-white ring-1 ring-slate-900/5 shadow-sm">
                <h3 className="font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-slate-600">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="capabilities" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.capabilitiesH2}</h2>
              <ul className="mt-4 grid sm:grid-cols-2 gap-4 text-sm text-slate-700">
                {t.capabilities.map((cap:string)=> (
                  <li key={cap} className="p-4 rounded-xl ring-1 ring-slate-200 bg-white">{cap}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-sm">
                <h3 className="font-semibold">{t.typicalProgram.title}</h3>
                <ul className="mt-3 space-y-2 text-sm/6">
                  {t.typicalProgram.steps.map((s:string)=> (<li key={s}>• {s}</li>))}
                </ul>
                <a href="#contact" className="mt-4 inline-flex items-center rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-semibold">{t.typicalProgram.cta}</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="why" className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.whyH2}</h2>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.why.map((i:any) => (
              <div key={i.t} className="p-6 rounded-2xl bg-white ring-1 ring-slate-900/5 shadow-sm">
                <h3 className="font-semibold">{i.t}</h3>
                <p className="mt-2 text-sm text-slate-600">{i.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-3xl bg-white ring-1 ring-slate-900/5 shadow-sm">
            <div className="flex items-center justify-between gap-6 flex-wrap">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.contactH2}</h2>
                <p className="mt-2 text-slate-600">{t.contactP}</p>
              </div>
              <a href="mailto:info@konfeks.net" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-slate-900 text-white shadow-sm hover:shadow-md">info@konfeks.net</a>
            </div>

            <form className="mt-6 grid sm:grid-cols-2 gap-4" onSubmit={(e)=>e.preventDefault()}>
              <input className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20" placeholder={t.form.name}/>
              <input className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20" placeholder={t.form.email}/>
              <input className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20 sm:col-span-2" placeholder={t.form.company}/>
              <textarea className="min-h-[120px] rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20 sm:col-span-2" placeholder={t.form.message}/>
              <button className="rounded-2xl bg-slate-900 text-white px-5 py-3 text-sm font-semibold hover:shadow-md sm:w-max">{t.form.send}</button>
              <p className="text-xs text-slate-500 sm:col-span-2">{t.form.agree}</p>
            </form>
          </div>

          <div className="mt-6 text-center text-xs text-slate-500">
            <a href="#" className="underline decoration-slate-300 underline-offset-2">{t.footer.deck}</a>
          </div>
        </div>
      </Section>

      <footer className="py-10 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <LogoMark />
            <div className="text-xs text-slate-500">© {new Date().getFullYear()} Konfeks Tekstil. All rights reserved.</div>
            <div className="flex items-center gap-4 text-sm">
              <a href="mailto:info@konfeks.net" className="hover:underline">{t.footer.email}</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:underline">{t.footer.linkedin}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
