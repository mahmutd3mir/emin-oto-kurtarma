import { createFileRoute, Link } from "@tanstack/react-router";

import heroTruck from "@/assets/hero-cekici.png";
import img1 from "@/assets/cekici-1.jpg.asset.json";
import img5 from "@/assets/cekici-5.jpg.asset.json";
import img12 from "@/assets/cekici-12.jpg.asset.json";
import img15 from "@/assets/cekici-15.jpg.asset.json";

const PHONE_DISPLAY = "0530 432 48 61";
const PHONE_TEL = "tel:+905304324861";
const WHATSAPP =
  "https://wa.me/905304324861?text=Merhaba%2C%20%C3%A7ekici%20hizmeti%20i%C3%A7in%20yard%C4%B1ma%20ihtiyac%C4%B1m%20var.";

const TITLE = "Batman Şehir İçi Çekici | Emin Oto Kurtarma 7/24";
const DESCRIPTION =
  "Batman şehir içi çekici hizmeti: merkez, Kozluk, Beşiri, Gercüş, Hasankeyf ve Sason'da 7/24 oto kurtarma ve yol yardım. Hemen ara: 0530 432 48 61.";

export const Route = createFileRoute("/sehir-ici-cekici")({
  component: SehirIciPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "batman şehir içi çekici, batman merkez çekici, kozluk çekici, beşiri çekici, gercüş çekici, hasankeyf çekici, sason çekici, batman oto kurtarma",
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
    links: [{ rel: "canonical", href: "/sehir-ici-cekici" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Batman Şehir İçi Çekici Hizmeti",
          serviceType: "Şehir içi oto kurtarma ve araç çekme",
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
            { "@type": "City", name: "Kozluk" },
            { "@type": "City", name: "Beşiri" },
            { "@type": "City", name: "Gercüş" },
            { "@type": "City", name: "Hasankeyf" },
            { "@type": "City", name: "Sason" },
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

const bullets = [
  {
    title: "Arıza & Kaza Çekici",
    text: "Batman merkezde yolda kalan aracınızı kayar platformlu çekicimizle hasarsız yükleyip istediğiniz oto servise teslim ederiz.",
  },
  {
    title: "Otopark & Sıkışan Araç",
    text: "Dar sokak, otopark ve bodrum çıkışlarında sıkışan araçlar için deneyimli şoförle güvenli kurtarma.",
  },
  {
    title: "Akü, Lastik, Yakıt",
    text: "Bazı durumlarda çekmeye gerek kalmaz: akü takviyesi, lastik değişimi ve yakıt desteğiyle yerinde çözüm.",
  },
  {
    title: "Gece & Tatil Günleri",
    text: "Batman oto kurtarma hizmetimiz 7 gün 24 saat açıktır; gece yarısı ve resmi tatillerde de yanınızdayız.",
  },
];

const photos = [
  { src: img1.url, alt: "Batman merkezde çekici ile araç yükleme" },
  { src: img5.url, alt: "Batman sanayi sitesinde çekici ile araç teslimi" },
  { src: img12.url, alt: "Kırmızı sedan aracın şehir içi çekici ile taşınması" },
  { src: img15.url, alt: "Gece Batman merkez acil çekici hizmeti" },
];

function SehirIciPage() {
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
              <span className="text-safety">Şehir İçi</span>
              <Link to="/sehir-disi-cekici" className="hover:text-safety">Şehirler Arası</Link>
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
              Batman Merkez · Kozluk · Beşiri · Gercüş · Hasankeyf · Sason
            </p>
            <h1 className="font-display mt-4 text-5xl leading-none font-bold text-zinc-100 uppercase sm:text-6xl">
              Batman Şehir İçi <span className="text-safety">Çekici</span>
            </h1>
            <p className="mt-6 max-w-[60ch] leading-relaxed text-zinc-400">
              Batman şehir içi çekici hizmetimizle arıza, kaza, akü ve lastik sorunlarında en kısa
              sürede yanınızdayız. Aracınızı kendi çekicimiz ve kendi şoförümüzle taşıyoruz; fiyatı
              telefonda net söylüyor, sürpriz ücret çıkarmıyoruz.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={PHONE_TEL}
                className="font-display flex items-center justify-center gap-3 bg-safety px-8 py-4 text-lg font-bold text-asphalt transition-colors hover:bg-zinc-100"
              >
                <span className="beacon-pulse size-4 rounded-full bg-asphalt" />
                HEMEN ARA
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
            alt="Emin Oto Kurtarma şehir içi çekici aracı"
            width={1280}
            height={1024}
            className="w-full drop-shadow-[0_25px_45px_rgba(0,0,0,0.6)]"
          />
        </div>
      </section>

      <section className="bg-zinc-900/30 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-semibold text-zinc-100 uppercase sm:text-4xl">
            Şehir İçinde Neler Yapıyoruz?
          </h2>
          <div className="mt-10 grid gap-1 md:grid-cols-2">
            {bullets.map((b) => (
              <article key={b.title} className="bg-zinc-950 p-8">
                <h3 className="font-display text-xl font-semibold text-safety uppercase">
                  {b.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-zinc-400">{b.text}</p>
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
            Şehir Dışına mı Çıkıyorsunuz?
          </h2>
          <p className="mt-4 text-zinc-400">
            Batman'dan Diyarbakır, Siirt, Mardin, Bitlis ve 81 ile araç nakliyesi için şehirler arası
            çekici sayfamıza göz atın.
          </p>
          <Link
            to="/sehir-disi-cekici"
            className="font-display mt-8 inline-block bg-safety px-8 py-4 text-lg font-bold text-asphalt hover:bg-zinc-100"
          >
            ŞEHİRLER ARASI ÇEKİCİ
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
