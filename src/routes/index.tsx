import { createFileRoute, Link } from "@tanstack/react-router";

import img1 from "@/assets/cekici-1.jpg.asset.json";
import img2 from "@/assets/cekici-2.jpg.asset.json";
import img3 from "@/assets/cekici-3.jpg.asset.json";
import img4 from "@/assets/cekici-4.jpg.asset.json";
import img5 from "@/assets/cekici-5.jpg.asset.json";
import img6 from "@/assets/cekici-6.jpg.asset.json";
import img7 from "@/assets/cekici-7.jpg.asset.json";
import img8 from "@/assets/cekici-8.jpg.asset.json";
import img9 from "@/assets/cekici-9.jpg.asset.json";
import img10 from "@/assets/cekici-10.jpg.asset.json";
import img11 from "@/assets/cekici-11.jpg.asset.json";
import img12 from "@/assets/cekici-12.jpg.asset.json";
import img13 from "@/assets/cekici-13.jpg.asset.json";
import img14 from "@/assets/cekici-14.jpg.asset.json";
import img15 from "@/assets/cekici-15.jpg.asset.json";
import img16 from "@/assets/cekici-16.jpg.asset.json";
import img17 from "@/assets/cekici-17.jpg.asset.json";
import img18 from "@/assets/cekici-18.jpg.asset.json";
import img19 from "@/assets/cekici-19.jpg.asset.json";

const PHONE_DISPLAY = "0530 432 48 61";
const PHONE_TEL = "tel:+905304324861";
const WHATSAPP =
  "https://wa.me/905304324861?text=Merhaba%2C%20%C3%A7ekici%20hizmeti%20i%C3%A7in%20yard%C4%B1ma%20ihtiyac%C4%B1m%20var.";

const TITLE = "Batman Çekici | Emin Oto Kurtarma — 7/24 Oto Kurtarma";
const DESCRIPTION =
  "Batman çekici ve oto kurtarma hizmeti. Şehir içi ve şehirler arası araç çekme, 7/24 acil yol yardım. Hemen ara: 0530 432 48 61.";

const gallery = [
  { src: img1.url, alt: "Emin Oto Kurtarma çekicisi gün batımında araç taşıyor" },
  { src: img2.url, alt: "Batman çevre yolunda çekici ile araç kurtarma" },
  { src: img3.url, alt: "Kar altında Batman oto kurtarma hizmeti" },
  { src: img4.url, alt: "Çekici üzerinde 4x4 pick-up aracın taşınması" },
  { src: img5.url, alt: "Sanayi bölgesinde çekici ile otomobil teslimi" },
  { src: img6.url, alt: "Kar fırtınasında şehirler arası araç nakliyesi" },
  { src: img7.url, alt: "Kazalı otomobilin çekici ile taşınması" },
  { src: img8.url, alt: "Emin Oto Kurtarma çekicisi hafif ticari araç taşıyor" },
  { src: img9.url, alt: "Minibüsün çekici ile oto servise nakli" },
  { src: img10.url, alt: "Yeni model SUV aracın güvenli çekici transferi" },
  { src: img11.url, alt: "Batman çevre yolunda 4x4 pick-up kurtarma" },
  { src: img12.url, alt: "Kırmızı sedan aracın Batman sanayi sitesine taşınması" },
  { src: img13.url, alt: "Hafif ticari kamyonetin çekici ile nakliyesi" },
  { src: img14.url, alt: "Karlı havada Batman oto kurtarma hizmeti" },
  { src: img15.url, alt: "Gece acil çekici hizmeti Batman merkez" },
  { src: img16.url, alt: "Emin Oto Kurtarma çekicisi sedan araç taşıyor" },
  { src: img17.url, alt: "Diyarbakır yolunda minibüs taşıma hizmeti" },
  { src: img18.url, alt: "Yağmurlu havada pick-up kurtarma Batman" },
  { src: img19.url, alt: "Hasarlı sedan aracın oto servise çekilmesi" },
];

const faqs = [
  {
    question: "Batman’da gece oto çekici çağırabilir miyim?",
    answer: "Emin Oto Kurtarma, Batman merkezli olarak haftanın her günü 7/24 hizmet veriyor.",
  },
  {
    question: "Kozluk ve Sason’a çekici geliyor mu?",
    answer:
      "Evet, Batman merkezin yanı sıra Kozluk, Beşiri, Gercüş, Hasankeyf ve Sason’da hizmet veriyoruz.",
  },
  {
    question: "Batman’dan başka şehre araç taşıyor musunuz?",
    answer:
      "Evet, şehirler arası araç taşıma hizmetimiz var. Alınacak ve teslim edilecek konumu telefonla paylaşarak bilgi alabilirsiniz.",
  },
  {
    question: "Minibüs veya 4x4 için çekici çağırabilir miyim?",
    answer:
      "Evet, otomobil, hafif ticari araç, minibüs ve 4x4 araçlar için taşıma hizmeti sunuyoruz.",
  },
  {
    question: "Aküm bitti ya da lastiğim patladı, yardımcı olur musunuz?",
    answer:
      "Evet, akü, lastik ve yakıt bitmesi durumlarında yardımcı oluyoruz. Arıza veya kaza nedeniyle yolda kaldığınızda da bizi arayabilirsiniz.",
  },
  {
    question: "Batman’da çekici ücreti ne kadar?",
    answer:
      "Fiyatı öğrenmek için konumunuzu, aracınızı ve ihtiyacınızı telefonla paylaşabilirsiniz. Hizmet öncesinde ücreti telefonla netleştiriyoruz.",
  },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "batman çekici, batman oto kurtarma, batman yol yardım, şehirler arası çekici batman, 7/24 çekici, oto kurtarma batman",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "tr_TR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "geo.region", content: "TR-72" },
      { name: "geo.placename", content: "Batman" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["LocalBusiness", "AutoWrecker"],
          name: "Emin Oto Kurtarma",
          description: DESCRIPTION,
          telephone: "+90 530 432 48 61",
          image: gallery[0]?.src,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Batman",
            addressRegion: "Batman",
            addressCountry: "TR",
          },
          areaServed: [
            { "@type": "City", name: "Batman" },
            { "@type": "City", name: "Kozluk" },
            { "@type": "City", name: "Beşiri" },
            { "@type": "City", name: "Gercüş" },
            { "@type": "City", name: "Hasankeyf" },
            { "@type": "City", name: "Sason" },
            { "@type": "Country", name: "Türkiye" },
          ],
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
          priceRange: "₺₺",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-asphalt font-sans text-zinc-200">
      <div className="hazard-stripe h-2 w-full" />

      <header className="border-b border-zinc-800/60 bg-zinc-950/50 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <h1 className="font-display text-4xl leading-none font-semibold tracking-tighter text-zinc-100 uppercase sm:text-3xl">
              Emin Oto Kurtarma
            </h1>
            <p className="font-display mt-1 text-sm font-medium tracking-widest text-safety">
              BATMAN 7/24 ÇEKİCİ &amp; YOL YARDIM
            </p>
          </div>
          <a href={PHONE_TEL} className="group flex items-center gap-3" aria-label="Telefonla ara">
            <span className="font-display text-3xl font-bold tabular-nums text-safety transition-colors group-hover:text-zinc-100 sm:text-4xl">
              {PHONE_DISPLAY}
            </span>
          </a>
          </div>
          <nav aria-label="Ana menü" className="border-t border-zinc-800/70 pt-4">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-semibold text-zinc-400 sm:justify-start">
              <li><a href="#anasayfa" className="transition-colors hover:text-safety">Ana Sayfa</a></li>
              <li><a href="#hizmetler" className="transition-colors hover:text-safety">Hizmetler</a></li>
              <li><Link to="/sehir-ici-cekici" className="transition-colors hover:text-safety">Şehir İçi</Link></li>
              <li><Link to="/sehir-disi-cekici" className="transition-colors hover:text-safety">Şehirler Arası</Link></li>
              <li><a href="#hakkimizda" className="transition-colors hover:text-safety">Hakkımızda</a></li>
              <li><a href="#galeri" className="transition-colors hover:text-safety">Galeri</a></li>
              <li><a href="#sss" className="transition-colors hover:text-safety">SSS</a></li>
              <li><a href="#iletisim" className="transition-colors hover:text-safety">İletişim</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section id="anasayfa" className="relative overflow-hidden py-16 sm:py-20">
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-[56ch] sm:max-w-[48ch]">
            <h2 className="font-display text-6xl leading-none font-bold text-zinc-100 uppercase sm:text-7xl lg:text-8xl">
              Yolda mı Kaldınız? <br />
              <span className="text-safety">Biz Buradayız.</span>
            </h2>
            <p className="mt-8 leading-relaxed text-zinc-400">
              Batman ve çevresinde profesyonel çekici ve yol yardım hizmeti. Şehir içi ve şehir dışı
              tüm araç transferleriniz için 7 gün 24 saat kesintisiz güvenilir çözüm.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={PHONE_TEL}
                className="font-display flex items-center justify-center gap-3 bg-safety px-8 py-4 text-lg font-bold text-asphalt ring-2 ring-safety ring-offset-4 ring-offset-asphalt transition-colors hover:bg-zinc-100 hover:ring-zinc-100"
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
                WHATSAPP DESTEK
              </a>
            </div>
          </div>
          <figure className="relative min-h-[320px] overflow-hidden border-b-4 border-safety sm:min-h-[440px] lg:min-h-[560px]">
            <img
              src={gallery[0]?.src}
              alt="Emin Oto Kurtarma çekicisi Batman'da araç taşıyor"
              width={900}
              height={1200}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
            <figcaption className="font-display absolute right-0 bottom-0 bg-safety px-5 py-3 font-bold text-asphalt uppercase">
              7/24 Batman
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="hizmetler" className="bg-zinc-900/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display mb-4 text-4xl font-semibold text-zinc-100 uppercase sm:text-5xl">
            Batman <span className="text-safety">Çekici</span> Hizmetlerimiz
          </h2>
          <p className="mb-12 max-w-[64ch] text-zinc-400">
            Batman oto kurtarma ve yol yardım denince akla gelen Emin Oto Kurtarma; şehir içi
            çekici, şehirler arası araç taşıma ve 7/24 acil yol yardım hizmetlerini kendi aracı ve
            şoförüyle sunar. Fiyatı telefonda net söyler, sürpriz ücret çıkarmaz.
          </p>
          <div className="grid grid-cols-1 gap-1 md:grid-cols-3">
            <article className="flex flex-col justify-between bg-zinc-950 p-8">
              <span className="font-display text-4xl text-safety">01</span>
              <div>
                <h3 className="font-display mt-6 text-2xl font-semibold text-zinc-100 uppercase">
                  Şehir İçi Çekici
                </h3>
                <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-zinc-400">
                  Batman merkez, Kozluk, Beşiri, Gercüş, Hasankeyf ve Sason'da en hızlı sürede
                  yanınızdayız. Batman çekici hizmetimizle arıza, kaza ve park sorunlarında
                  aracınızı kayar platformlu çekicimizle güvenle taşır, istediğiniz servise teslim
                  ederiz.
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between bg-safety p-8">
              <span className="font-display text-4xl text-asphalt">02</span>
              <div>
                <h3 className="font-display mt-6 text-2xl font-semibold text-asphalt uppercase">
                  Şehirler Arası
                </h3>
                <p className="mt-4 max-w-[40ch] text-sm leading-relaxed font-medium text-zinc-900">
                  Batman'dan Diyarbakır, Siirt, Mardin, Bitlis ve Türkiye'nin 81 iline uygun
                  fiyatlarla araç nakliyesi. Arızalı, kazalı veya yeni aldığınız araçlarınız için
                  güvenli şehirler arası çekici ve uzun yol taşımacılığı.
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between bg-zinc-950 p-8">
              <span className="font-display text-4xl text-safety">03</span>
              <div>
                <h3 className="font-display mt-6 text-2xl font-semibold text-zinc-100 uppercase">
                  Acil Yol Yardım
                </h3>
                <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-zinc-400">
                  Batman ve çevresinde 7/24 yol yardım: lastik değişimi, akü takviyesi, yakıt
                  bitmesi ve yolda kalma durumlarında yerinde müdahale. Gece gündüz, kar kış
                  demeden bir telefon uzağınızdayız.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="hakkimizda" className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <h2 className="font-display text-4xl font-semibold text-zinc-100 uppercase sm:text-5xl">
              Batman'ın <span className="text-safety">Emin</span> Çekicisi
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-zinc-400">
              <p>
                Emin Oto Kurtarma, Batman merkezli bir aile işletmesidir. Kendi çekicimiz ve kendi
                şoförümüzle çalışıyoruz; aracınızı teslim aldığımız andan bıraktığımız ana kadar
                sorumluluk bizdedir.
              </p>
              <p>
                Kaza, arıza, akü, lastik ya da vinçle kurtarma gerektiren durumlarda tek bir telefonla
                yanınızdayız. Otomobil, hafif ticari araç, minibüs ve 4x4 pick-up dahil geniş bir araç
                yelpazesini taşıyoruz.
              </p>
              <p>
                Yaz sıcağında da kar fırtınasında da yola çıkıyoruz. Fiyatı önceden net söylüyor,
                sürpriz ücret çıkarmıyoruz.
              </p>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-1 border-t border-zinc-800 pt-8">
              <div>
                <dt className="text-xs tracking-widest text-zinc-500 uppercase">Hizmet</dt>
                <dd className="font-display text-3xl text-safety">7/24</dd>
              </div>
              <div>
                <dt className="text-xs tracking-widest text-zinc-500 uppercase">Kapsam</dt>
                <dd className="font-display text-3xl text-safety">81 İl</dd>
              </div>
              <div>
                <dt className="text-xs tracking-widest text-zinc-500 uppercase">Merkez</dt>
                <dd className="font-display text-3xl text-safety">Batman</dd>
              </div>
            </dl>
          </div>
          <figure className="overflow-hidden">
            <img
              src={gallery[1]?.src}
              alt="Emin Oto Kurtarma çekicisi Batman çevre yolunda araç taşıyor"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />
          </figure>
        </div>
      </section>

      <section id="galeri" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex items-end justify-between">
            <h2 className="font-display text-4xl font-semibold text-zinc-100 uppercase">
              Gerçek İşler, Gerçek Çözümler
            </h2>
            <div className="mx-8 hidden h-px flex-1 bg-zinc-800 sm:block" />
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:-translate-y-1"
              />
            ))}
          </div>
        </div>
      </section>

      <section id="sss" className="bg-zinc-900/30 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="font-display text-sm font-semibold tracking-widest text-safety uppercase">
              Merak Edilenler
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-zinc-100 uppercase sm:text-5xl">
              Batman Çekici Sık Sorulan Sorular
            </h2>
            <p className="mt-5 max-w-[44ch] leading-relaxed text-zinc-400">
              Hizmet bölgeleri, araç türleri, yol yardım ve ücretlendirme hakkında en çok sorulan
              soruların kısa yanıtları.
            </p>
          </div>
          <div className="divide-y divide-zinc-800 border-y border-zinc-800">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold text-zinc-100 marker:content-none">
                  <span><span className="font-display mr-3 text-safety">{String(index + 1).padStart(2, "0")}</span>{faq.question}</span>
                  <span aria-hidden="true" className="font-display text-2xl text-safety transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[64ch] pb-6 pl-9 leading-relaxed text-zinc-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="iletisim" className="bg-zinc-900/30 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-display text-5xl font-bold text-zinc-100 uppercase sm:text-6xl">
            Aracınız Yolda mı Kaldı?
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-zinc-400">
            Hemen arayın ya da WhatsApp'tan konumunuzu gönderin. En kısa sürede yanınızda olalım.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={PHONE_TEL}
              className="font-display bg-safety px-10 py-5 text-3xl font-bold tabular-nums text-asphalt transition-colors hover:bg-zinc-100"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display border-2 border-zinc-700 px-10 py-5 text-3xl font-bold text-zinc-200 transition-colors hover:bg-zinc-800"
            >
              WHATSAPP
            </a>
          </div>
        </div>
      </section>

      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile hızlı iletişim"
        className="group fixed bottom-6 right-6 z-50 hidden items-center gap-3 bg-[#25D366] py-3 pr-6 pl-4 font-display text-lg font-bold text-zinc-950 shadow-lg shadow-black/40 transition-transform hover:-translate-y-1 sm:flex"
      >
        <span className="beacon-pulse size-3 rounded-full bg-zinc-950" />
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.42 5.83c0 4.54-3.7 8.23-8.24 8.23m4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.24-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29" />
        </svg>
        HEMEN YAZ
      </a>

      <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-2 border-t border-zinc-800 bg-asphalt/90 p-4 backdrop-blur-md sm:hidden">
        <a
          href={PHONE_TEL}
          className="font-display flex flex-1 items-center justify-center bg-safety py-3 text-center font-bold text-asphalt"
        >
          ŞİMDİ ARA
        </a>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display flex-1 border border-zinc-700 py-3 text-center font-bold text-zinc-100"
        >
          WHATSAPP
        </a>
      </div>

      <footer className="bg-zinc-950 py-16 pb-28 sm:pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-12 md:flex-row">
            <div className="max-w-[40ch]">
              <h3 className="font-display text-2xl font-semibold text-zinc-100 uppercase">
                Emin Oto Kurtarma
              </h3>
              <p className="mt-4 text-sm text-zinc-500">
                Batman merkezli işletmemizle yılların verdiği tecrübeyle araçlarınızı güvenle
                taşıyoruz. İster kaza, ister arıza; biz her an yanınızdayız.
              </p>
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-zinc-600 uppercase">
                Hizmet Bölgeleri
              </span>
              <ul className="mt-4 space-y-1 text-sm text-zinc-400">
                <li>Batman Merkez Çekici</li>
                <li>Kozluk · Beşiri · Gercüş</li>
                <li>Hasankeyf · Sason</li>
                <li>Şehirler Arası Araç Nakliyesi</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold tracking-widest text-zinc-600 uppercase">
                İletişim Bilgileri
              </span>
              <address className="not-italic">
                <p className="text-zinc-300">Batman, Türkiye</p>
                <a
                  href={PHONE_TEL}
                  className="font-display mt-2 block text-lg text-safety hover:text-zinc-100"
                >
                  {PHONE_DISPLAY}
                </a>
              </address>
            </div>
          </div>
          <div className="mt-16 flex items-center justify-between border-t border-zinc-900 pt-8">
            <p className="text-[10px] tracking-tighter text-zinc-600 uppercase">
              © {new Date().getFullYear()} EMİN OTO KURTARMA — BATMAN ÇEKİCİ &amp; YOL YARDIM
            </p>
            <div className="hazard-stripe h-1 w-24" />
          </div>
        </div>
      </footer>
    </div>
  );
}
