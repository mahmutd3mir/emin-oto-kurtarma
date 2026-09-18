import { createFileRoute, Link } from "@tanstack/react-router";

import heroTruck from "@/assets/hero-cekici.png";
import img6 from "@/assets/cekici-6.jpg.asset.json";
import img10 from "@/assets/cekici-10.jpg.asset.json";
import img13 from "@/assets/cekici-13.jpg.asset.json";
import img17 from "@/assets/cekici-17.jpg.asset.json";

const PHONE_DISPLAY = "0530 432 48 61";
const PHONE_TEL = "tel:+905304324861";
const WHATSAPP =
  "https://wa.me/905304324861?text=Merhaba%2C%20%C5%9Fehirler%20aras%C4%B1%20%C3%A7ekici%20i%C3%A7in%20fiyat%20almak%20istiyorum.";

const TITLE = "Şehirler Arası Çekici Batman | Emin Oto Kurtarma";
const DESCRIPTION =
  "Batman şehir dışı çekici ve şehirler arası araç nakliyesi: Diyarbakır, Siirt, Mardin, Bitlis ve 81 il. Uygun fiyat, 7/24 hizmet. Ara: 0530 432 48 61.";

export const Route = createFileRoute("/sehir-disi-cekici")({
  component: SehirDisiPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "şehirler arası çekici batman, batman şehir dışı çekici, batman diyarbakır çekici, batman siirt çekici, batman mardin çekici, uzun yol araç taşıma",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "tr_TR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "geo.region", content: "TR-72" },
      { name: "geo.placename", content: "Batman" },
    ],
    links: [{ rel: "canonical", href: "/sehir-disi-cekici" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Şehirler Arası Çekici ve Araç Nakliyesi",
          serviceType: "Şehirler arası araç taşıma ve oto kurtarma",
          description: DESCRIPTION,
          provider: {
            "@type": "AutoWrecker",
            name: "Emin Oto Kurtarma",
            telephone: "+90 530 432 48 61",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Batman",
              addressRegion: "Batman",
              addressCountry: "TR",
            },
          },
          areaServed: [
            { "@type": "City", name: "Batman" },
            { "@type": "City", name: "Diyarbakır" },
            { "@type": "City", name: "Siirt" },
            { "@type": "City", name: "Mardin" },
            { "@type": "City", name: "Bitlis" },
            { "@type": "Country", name: "Türkiye" },
          ],
          availableChannel: {
            "@type": "ServiceChannel",
            servicePhone: { "@type": "ContactPoint", telephone: "+90 530 432 48 61" },
          },
        }),
      },
    ],
  }),
});

const routes = [
  { city: "Diyarbakır", text: "Batman–Diyarbakır arası en sık gittiğimiz güzergah; aynı gün teslim." },
  { city: "Siirt", text: "Siirt ve ilçelerine arızalı, kazalı ya da yeni alınan araç nakliyesi." },
  { city: "Mardin", text: "Mardin, Midyat ve Kızıltepe yönüne güvenli uzun yol araç taşıma." },
  { city: "Bitlis", text: "Bitlis, Tatvan ve çevresine kışın da kesintisiz çekici hizmeti." },
  { city: "81 İl", text: "Türkiye'nin her iline uygun fiyatlı, sigortalı araç transferi." },
  { city: "Ağır Araç", text: "Minibüs, hafif ticari ve 4x4 pick-up dahil geniş araç yelpazesi." },
];

const photos = [
  { src: img6.url, alt: "Kar fırtınasında şehirler arası araç nakliyesi" },
  { src: img10.url, alt: "Yeni model SUV aracın uzun yol çekici transferi" },
  { src: img13.url, alt: "Hafif ticari kamyonetin şehirler arası nakliyesi" },
  { src: img17.url, alt: "Diyarbakır yolunda minibüs taşıma hizmeti" },
];

function SehirDisiPage() {
  return (
    <div className="min-h-screen bg-asphalt font-sans text-zinc-200">
      <div className="hazard-stripe h-2 w-full" />

      <header className="border-b border-zinc-800/60 bg-zinc-950/50 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/" className="font-display text-2xl font-semibold tracking-tight uppercase">
              Emin Oto Kurtarma
            </Link>
            <nav aria-label="Hizmet sayfaları" className="flex flex-wrap gap-4 text-sm font-semibold text-zinc-400">
              <Link to="/" hash="hizmetler" className="hover:text-safety">Hizmetler</Link>
              <Link to="/sehir-ici-cekici" className="hover:text-safety">Şehir İçi</Link>
              <span className="text-safety">Şehirler Arası</span>
              <Link to="/" hash="sss" className="hover:text-safety">SSS</Link>
              <Link to="/" hash="iletisim" className="hover:text-safety">İletişim</Link>
            </nav>
          </div>
          <a
            href={PHONE_TEL}
            className="font-display text-2xl font-bold tabular-nums text-safety hover:text-zinc-100"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-display text-sm tracking-widest text-safety uppercase">
              Diyarbakır · Siirt · Mardin · Bitlis · 81 İl
            </p>
            <h1 className="font-display mt-4 text-5xl leading-none font-bold text-zinc-100 uppercase sm:text-6xl">
              Şehirler Arası <span className="text-safety">Çekici</span>
            </h1>
            <p className="mt-6 max-w-[60ch] leading-relaxed text-zinc-400">
              Batman'dan Türkiye'nin her iline araç nakliyesi. Arızalı, kazalı ya da yeni satın
              aldığınız araçlarınızı uzun yolda güvenle taşıyoruz. Mesafeye göre net fiyat, tek
              telefonla planlama.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={PHONE_TEL}
                className="font-display flex items-center justify-center gap-3 bg-safety px-8 py-4 text-lg font-bold text-asphalt transition-colors hover:bg-zinc-100"
              >
                <span className="beacon-pulse size-4 rounded-full bg-asphalt" />
                FİYAT AL
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display flex items-center justify-center border-2 border-zinc-700 px-8 py-4 text-lg font-bold text-zinc-200 transition-colors hover:bg-zinc-800"
              >
                WHATSAPP
              </a>
            </div>
          </div>
          <img
            src={heroTruck}
            alt="Emin Oto Kurtarma şehirler arası çekici aracı"
            width={1280}
            height={1024}
            className="w-full drop-shadow-[0_25px_45px_rgba(0,0,0,0.6)]"
          />
        </div>
      </section>

      <section className="bg-zinc-900/30 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-semibold text-zinc-100 uppercase sm:text-4xl">
            Güzergahlar ve Araç Tipleri
          </h2>
          <div className="mt-10 grid gap-1 md:grid-cols-3">
            {routes.map((r) => (
              <article key={r.city} className="bg-zinc-950 p-8">
                <h3 className="font-display text-xl font-semibold text-safety uppercase">
                  {r.city}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{r.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {photos.map((p) => (
              <img
                key={p.src}
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-900/30 py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-4xl font-bold text-zinc-100 uppercase">
            Batman İçinde mi Kaldınız?
          </h2>
          <p className="mt-4 text-zinc-400">
            Şehir içi çekici, akü, lastik ve yol yardım hizmetlerimiz için diğer sayfamıza bakın.
          </p>
          <Link
            to="/sehir-ici-cekici"
            className="font-display mt-8 inline-block bg-safety px-8 py-4 text-lg font-bold text-asphalt hover:bg-zinc-100"
          >
            ŞEHİR İÇİ ÇEKİCİ
          </Link>
        </div>
      </section>

      <footer className="bg-zinc-950 py-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Emin Oto Kurtarma — Batman Çekici</p>
          <Link to="/" className="text-safety hover:text-zinc-100">
            Ana Sayfa
          </Link>
        </div>
      </footer>
    </div>
  );
}
