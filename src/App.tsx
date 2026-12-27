
import { useEffect, useState } from "react";
import {
  BrickWall, Shovel, Home, Trees, Gem, Landmark, Phone, MessageCircle,
  MapPin, X, ChevronLeft, ChevronRight, Menu, Check, ArrowRight, Handshake, Waves,
} from "lucide-react";
import { walls, houses, type Photo } from "./gallery";

const IMG = `${import.meta.env.BASE_URL}img/`;

const PHONE = "0544 717 04 49";
const TEL = "tel:+905447170449";
const WA = "https://wa.me/905447170449?text=" +
  encodeURIComponent("Merhaba, taş duvar / taş ev işi için keşif ve fiyat teklifi almak istiyorum.");

const NAV = [
  ["Ana Sayfa", "#top"], ["Hizmetlerimiz", "#hizmetler"], ["Projelerimiz", "#projeler"],
  ["Hakkımızda", "#hakkimizda"], ["İletişim", "#iletisim"],
] as const;

const SERVICES = [
  { icon: BrickWall, title: "Taş Duvar Uygulamaları", img: "duvar-02", text: "Doğal taşın güzelliğini ustalıkla buluşturuyor, bahçelerinize ve yaşam alanlarınıza estetik kazandırıyoruz." },
  { icon: Landmark, title: "İstinat Duvarı", img: "duvar-15", text: "Arazi yapısına uygun, sağlamlık ve işçiliği ön planda tutan istinat duvarı uygulamaları gerçekleştiriyoruz." },
  { icon: Home, title: "Taş Ev Yapımı", img: "ev-04", text: "Doğal taşın karakterini ve geleneksel ustalığı bir araya getirerek özgün taş evler inşa ediyor, eski taş evleri restore ediyoruz." },
  { icon: Shovel, title: "Hafriyat ve İş Makinesi", img: "duvar-16", text: "Temel kazısı, dolgu, arazi temizliği, yol yapımı ve her türlü hafriyat işlerinizi profesyonel şekilde gerçekleştiriyoruz." },
  { icon: Trees, title: "Bahçe ve Çevre Düzenleme", img: "duvar-09", text: "Bahçe duvarları, arazi düzenleme ve yaşam alanlarınıza değer katan uygulamalar yapıyoruz." },
  { icon: Gem, title: "Özel Taş İşleri", img: "duvar-11", text: "Taşın her türüne, her ölçüsüne ve her projesine ustalıkla yön veriyoruz." },
];

const STRIP = [
  [BrickWall, "Taş Duvar Uygulamaları"], [Shovel, "Hafriyat İşleri"], [Home, "İnşaat Taahhüt"],
  [Trees, "Çevre Düzenleme Peyzaj"], [Waves, "Havuz İşleri"], [Handshake, "Anahtar Teslim Projeler"],
] as const;

const WHY = [
  "30 yıllık saha tecrübesi", "Usta ellerden kaliteli işçilik", "Güvenilir ve şeffaf hizmet",
  "Projeye özel çözümler", "Zamanında teslim anlayışı", "Malzemeli ve anahtar teslim uygulamalar",
];

const FOLDERS = [
  { key: "duvar" as const, title: "Taş Duvarlar", covers: ["duvar-01", "duvar-02", "duvar-05"] },
  { key: "ev" as const, title: "Taş Evler", covers: ["ev-01", "ev-02", "ev-04"] },
];

const REGIONS = ["İzmir", "Manisa", "Aydın", "Muğla", "Balıkesir", "Denizli"];

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Vurallar Taş Duvar İnşaat – Ana Sayfa">
      <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
        <g fill="#e3a72f">
          <rect x="3" y="8" width="20" height="12" rx="2.5" />
          <rect x="26" y="8" width="19" height="12" rx="2.5" />
          <rect x="3" y="23" width="11" height="12" rx="2.5" />
          <rect x="17" y="23" width="20" height="12" rx="2.5" />
          <rect x="40" y="23" width="5" height="12" rx="2.5" />
          <rect x="3" y="38" width="42" height="4" rx="2" />
        </g>
      </svg>
      <span><b>VURALLAR</b><small>TAŞ DUVAR İNŞAAT</small></span>
    </a>
  );
}

function Gallery({ list, label, onOpen }: { list: Photo[]; label: string; onOpen: (i: number) => void }) {
  return (
    <div className="masonry">
      {list.map((p, i) => (
        <button key={p.id} className="tile" onClick={() => onOpen(i)} aria-label={`${label} fotoğrafını büyüt`}>
          <img src={`${IMG}${p.id}-t.webp`} width={p.w} height={p.h} loading="lazy" alt={`${label} – İzmir Vurallar`} />
        </button>
      ))}
    </div>
  );
}

function Lightbox({ list, index, setIndex }: { list: Photo[]; index: number | null; setIndex: (i: number | null) => void }) {
  const [x0, setX0] = useState<number | null>(null);

  useEffect(() => {
    if (index === null) return;
    const n = list.length;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((index + 1) % n);
      if (e.key === "ArrowLeft") setIndex((index - 1 + n) % n);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [index, list, setIndex]);

  if (index === null) return null;
  const n = list.length;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Fotoğraf görüntüleyici"
      onClick={() => setIndex(null)}
      onTouchStart={(e) => setX0(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        setX0(null);
        if (Math.abs(dx) > 50) setIndex(dx < 0 ? (index + 1) % n : (index - 1 + n) % n);
      }}
    >
      <button className="lb-close" onClick={() => setIndex(null)} aria-label="Kapat"><X /></button>
      <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + n) % n); }} aria-label="Önceki"><ChevronLeft /></button>
      <img src={`${IMG}${list[index].id}.webp`} alt="Vurallar proje fotoğrafı" onClick={(e) => e.stopPropagation()} />
      <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % n); }} aria-label="Sonraki"><ChevronRight /></button>
      <span className="lb-count">{index + 1} / {n}</span>
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [folder, setFolder] = useState<"duvar" | "ev" | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const list = folder === "ev" ? houses : walls;

  const go = (f: "duvar" | "ev" | null) => {
    setFolder(f);
    setOpen(null);
    requestAnimationFrame(() => document.getElementById("projeler")?.scrollIntoView());
  };

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <>
      <header className={"header" + (scrolled ? " solid" : "")}>
        <div className="wrap bar">
          <Logo />
          <nav className={"nav" + (menu ? " open" : "")} aria-label="Ana menü">
            {NAV.map(([l, h], i) => (
              <a key={h} href={h} className={i === 0 ? "pill" : ""} onClick={() => setMenu(false)}>{l}</a>
            ))}
          </nav>
          <a className="call" href={TEL}>
            <span className="call-ico"><Phone size={20} /></span>
            <span><b>{PHONE}</b><small>Güvenle, daima yanınızdayız.</small></span>
          </a>
          <a className="call-m" href={TEL} aria-label={`Ara: ${PHONE}`}><Phone size={20} /></a>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menüyü aç/kapat" aria-expanded={menu}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <picture>
            <source media="(max-width: 700px)" srcSet={`${IMG}hero-m.webp`} />
            <img src={`${IMG}hero.webp`} alt="Kırmızı tuğla sütunlu doğal taş bahçe duvarı" fetchPriority="high" />
          </picture>
          <div className="wrap hero-in">
            <p className="kicker"><i /> 30 Yıllık Saha Tecrübesi</p>
            <h1>Taşa Yön Veriyoruz,<br />Emek Veriyoruz;<br /><em>Sanat İcra Ediyoruz.</em></h1>
            <p className="lead">
              VURALLAR TAŞ DUVAR İNŞAAT olarak Dikili ve Çandarlı'da taş duvar, istinat duvarı, taş ev yapımı ve restorasyonu yapıyoruz.
            </p>
            <div className="cta-row">
              <a className="btn gold" href={WA} target="_blank" rel="noopener">Teklif Alın <ArrowRight size={18} /></a>
              <a className="btn ghost" href={TEL}><Phone size={18} /> {PHONE}</a>
            </div>
          </div>
        </section>

        <section className="strip" aria-label="Uzmanlık alanları">
          <div className="wrap strip-in">
            {STRIP.map(([Icon, t]) => (
              <div key={t}><Icon size={34} strokeWidth={1.4} /><span>{t}</span></div>
            ))}
          </div>
        </section>

        <section className="sec" id="hakkimizda">
          <div className="wrap about">
            <div>
              <h2>İzmir'den Ege'nin her noktasına taş işçiliği</h2>
              <p>İzmir'den Ege'nin her noktasına uzanan hizmet anlayışımızla taş duvar ve hafriyat sektöründe kaliteli işçilik, güvenilir hizmet ve sağlam çözümler sunuyoruz.</p>
              <p>Bizim için her taş bir emeği, her duvar bir ustalığı temsil eder. Doğal taşın eşsiz görünümünü usta ellerle buluşturuyor, yaşam alanlarınıza değer katıyoruz.</p>
              <p>30 yıllık saha tecrübemiz ve ustalarımızın işçiliğiyle hayalinizdeki projeleri gerçeğe dönüştürüyoruz.</p>
            </div>
            <aside className="why">
              <h3>Neden Vurallar?</h3>
              <ul>{WHY.map((w) => <li key={w}><Check size={18} />{w}</li>)}</ul>
              <p className="quote">Biz yalnızca işimizi yapmıyoruz; arkamızda yıllarca gururla gösterebileceğimiz eserler bırakıyoruz.</p>
            </aside>
          </div>
        </section>

        <section className="sec dark" id="hizmetler">
          <div className="wrap">
            <h2>Hizmetlerimiz</h2>
            <div className="cards">
              {SERVICES.map(({ icon: Icon, title, img, text }) => (
                <article key={title} className="card">
                  <img src={`${IMG}${img}-t.webp`} alt={title} loading="lazy" width={800} height={600} />
                  <div className="card-b">
                    <Icon size={26} strokeWidth={1.5} />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="projeler">
          <div className="wrap">
            <h2>Projelerimiz</h2>
            {folder === null ? (
              <>
                <p className="sub">Tamamladığımız işlerden seçmeler. Bir klasöre dokunarak fotoğraflara bakın.</p>
                <div className="folders">
                  {FOLDERS.map((f) => (
                    <button key={f.key} className="folder" onClick={() => go(f.key)} aria-label={`${f.title} klasörünü aç`}>
                      <span className="f-tab">{f.title}</span>
                      <span className="f-body">
                        <span className="f-photos">
                          {f.covers.map((c) => <img key={c} src={`${IMG}${c}-t.webp`} alt="" loading="lazy" />)}
                        </span>
                        <span className="f-info">
                          <b>{f.title}</b>
                          <small>{f.key === "duvar" ? walls.length : houses.length} fotoğraf</small>
                          <span className="f-open">Fotoğrafları Gör <ArrowRight size={18} /></span>
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="g-head">
                  <button className="back" onClick={() => go(null)}><ChevronLeft size={20} /> Klasörlere dön</button>
                  <h3>{folder === "duvar" ? "Taş Duvarlar" : "Taş Evler"} <span>{list.length} fotoğraf</span></h3>
                </div>
                <Gallery key={folder} list={list} label={folder === "duvar" ? "Taş duvar" : "Taş ev"} onOpen={setOpen} />
              </>
            )}
          </div>
        </section>

        <section className="sec region" id="bolge">
          <div className="wrap region-in">
            <div>
              <h2>Hizmet Bölgemiz: İzmir ve Tüm Ege Bölgesi</h2>
              <p>Dikili ve Çandarlı başta olmak üzere İzmir, Manisa, Aydın, Muğla, Balıkesir, Denizli ve Ege Bölgesi'nin tüm ilçelerine hizmet veriyoruz.</p>
              <p>Projeniz nerede olursa olsun, keşif ve fiyatlandırma için bizimle iletişime geçebilirsiniz.</p>
            </div>
            <ul className="chips">{REGIONS.map((r) => <li key={r}><MapPin size={16} />{r}</li>)}<li className="more">+ tüm Ege ilçeleri</li></ul>
          </div>
        </section>

        <section className="sec cta" id="iletisim">
          <div className="wrap cta-in">
            <h2>Hayalinizdeki taş duvarı birlikte inşa edelim!</h2>
            <p>İster küçük bir bahçe duvarı ister büyük ölçekli bir istinat duvarı veya taş ev projesi olsun… İşinizi güvenilir ellere teslim edin.</p>
            <div className="cta-row center">
              <a className="btn gold" href={WA} target="_blank" rel="noopener"><MessageCircle size={18} /> WhatsApp'tan Yazın</a>
              <a className="btn ghost" href={TEL}><Phone size={18} /> {PHONE}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-in">
          <Logo />
          <p>Taşa yön veriyoruz, emek veriyoruz, sanat icra ediyoruz.</p>
          <a href={TEL}>İletişim: {PHONE}</a>
        </div>
        <p className="copy">© {new Date().getFullYear()} Vurallar Taş Duvar İnşaat · İzmir Taş Duvar | Ege Bölgesi Taş Duvar ve Hafriyat Hizmetleri</p>
      </footer>

      <a className="wa-float" href={WA} target="_blank" rel="noopener" aria-label="WhatsApp ile yazın"><MessageCircle size={28} /></a>
      <Lightbox list={list} index={open} setIndex={setOpen} />
    </>
  );
}
