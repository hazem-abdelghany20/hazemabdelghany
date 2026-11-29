import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import {
  SPEAKING,
  SPEAKING_MEDIA as M,
  SPEAKING_WHATSAPP,
  type Link,
  type Occasion,
} from "@/lib/speaking";

/** /speaking/ and /ar/speaking/ — the page Hazem sends to event organizers.
    It opens on him on stage (the speaker reel) and where he has appeared, then answers an
    organizer's questions in the order they ask them: what can I book, what are the talks,
    can I watch more, where has he spoken, and what do I need to book him.
    A slim bar with the section links and the booking button stays in reach while they scroll.
    Styles in styles/speaking.css read the theme tokens from global.css. */
export function SpeakingPage({ lang }: { lang: Lang }) {
  const t = SPEAKING[lang];
  const isAr = lang === "ar";
  const otherLang = isAr ? "en" : "ar";
  const otherDir = isAr ? "ltr" : "rtl";
  const waText = (text: string) =>
    `https://wa.me/${SPEAKING_WHATSAPP}?text=${encodeURIComponent(text)}`;
  const wa = waText(t.whatsappText);

  const Head = ({ id, text, other }: { id: string; text: string; other: string }) => (
    <div className="sp-head">
      <h2 id={id}>{text}</h2>
      <span lang={otherLang} dir={otherDir}>
        {other}
      </span>
    </div>
  );

  return (
    <div className={isAr ? "speaking-page is-ar" : "speaking-page"}>
      <header className="sp-hero">
        <p className="sp-role">{t.role}</p>
        <h1 className="sp-names">
          <span className="sp-name">{t.name}</span>
          <span className="sp-name sp-name-other" lang={otherLang} dir={otherDir}>
            {t.nameOther}
          </span>
        </h1>
        <Reel src={M.reelHero} poster={M.reelHeroPoster} copy={t.reel} />
        <div className="sp-seen">
          <p>{t.seen.label}</p>
          <ul>
            {t.seen.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="sp-pitch">
          <p className="sp-statement">{t.statement}</p>
          <div className="sp-pitch-side">
            <p className="sp-bio">{t.bio}</p>
            <div className="sp-actions">
              <a className="sp-book" href={wa} target="_blank" rel="noopener">
                {t.book}
              </a>
              <a className="sp-quiet" href="#press">
                {t.pressJump}
              </a>
            </div>
          </div>
        </div>
      </header>

      <dl className="sp-counts">
        {t.counts.map((c) => (
          <div key={c.what} className="sp-count">
            <dt>
              <span className="sp-n" dir="ltr">
                {c.n}
              </span>
              <span className="sp-what">{c.what}</span>
            </dt>
            <dd>{c.detail}</dd>
          </div>
        ))}
      </dl>

      <nav className="sp-bar" aria-label={t.bar.book}>
        <ul>
          {t.bar.links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a className="sp-bar-book" href={wa} target="_blank" rel="noopener">
          {t.bar.book}
        </a>
      </nav>

      <section className="sp-section" aria-labelledby="sp-offers">
        <Head id="sp-offers" text={t.offers.label} other={t.offers.other} />
        <p className="sp-talks-line">{t.offers.line}</p>
        <ul className="sp-offers">
          {t.offers.items.map((o) => (
            <li key={o.name}>
              <h3>{o.name}</h3>
              <p className="sp-offer-spec">{o.spec}</p>
              <p className="sp-offer-body">{o.body}</p>
              <p className="sp-offer-proof">{o.proof}</p>
            </li>
          ))}
        </ul>
        <p className="sp-note">{t.offers.note}</p>
      </section>

      <section className="sp-section" aria-labelledby="sp-talks">
        <Head id="sp-talks" text={t.talks.label} other={t.talks.other} />
        <p className="sp-talks-line">{t.talks.line}</p>
        <ul className="sp-talks">
          {t.talks.items.map((k) => (
            <li key={k.title}>
              <div>
                <h3>{k.title}</h3>
                <p className="sp-talk-line">{k.line}</p>
              </div>
              <div>
                <p className="sp-talk-body">{k.body}</p>
                <a
                  className="sp-talk-ask"
                  href={waText(t.talks.askText.replace("{talk}", k.title))}
                  target="_blank"
                  rel="noopener"
                >
                  {t.talks.ask}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sp-section" aria-labelledby="sp-watch">
        <Head id="sp-watch" text={t.watch.label} other={t.watch.other} />
        <div className="sp-films">
          <Player
            shape="wide"
            item={t.watch.ateb}
            src={M.atebFilm}
            poster={M.atebPoster}
            play={t.watch.play}
            big
          />
          <Player
            shape="wide"
            item={t.watch.ais}
            src={M.aisFilm}
            poster={M.aisPoster}
            play={t.watch.play}
            big
          />
        </div>
        <h3 className="sp-more">{t.watch.more}</h3>
        <div className="sp-wall">
          <Player
            shape="tall"
            item={t.watch.launchpad}
            src={M.launchpadClip}
            poster={M.launchpadPoster}
            play={t.watch.play}
          />
          <Player
            shape="wide"
            item={t.watch.cbc}
            src={M.cbcClip}
            poster={M.cbcPoster}
            play={t.watch.play}
          />
          <Player
            shape="wide"
            item={t.watch.asharq}
            src={M.asharqClip}
            poster={M.asharqPoster}
            play={t.watch.play}
          />
          <Player
            shape="tall"
            item={t.watch.pitch}
            src={M.pitchClip}
            poster={M.pitchPoster}
            play={t.watch.play}
          />
          <Screen
            shape="tall"
            item={t.watch.tiktok}
            media={<Clip src={M.tiktokClip} poster={M.tiktokPoster} label={t.watch.tiktok.name} />}
          />
        </div>
      </section>

      <section className="sp-section" aria-labelledby="sp-record">
        <Head id="sp-record" text={t.record.label} other={t.record.other} />
        <div className="sp-years">
          {byYear(t.record.occasions).map(([year, items]) => (
            <div key={year} className="sp-year">
              <p className="sp-year-n" dir="ltr">
                {year}
              </p>
              <ol className="sp-events">
                {items.map((o) => (
                  <li key={o.when + o.where} className={o.next ? "is-next" : undefined}>
                    <span className="sp-month">{o.when.replace(/\s*\d{4}\s*/, "")}</span>
                    <div className="sp-event">
                      <h3>
                        {o.where}
                        {o.next && <span className="sp-next">{t.record.nextTag}</span>}
                      </h3>
                      <p>{o.what}</p>
                      {o.links && <Sources links={o.links} />}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="sp-note">{t.record.note}</p>
      </section>

      <section className="sp-section" aria-labelledby="sp-room">
        <Head id="sp-room" text={t.room.label} other={t.room.other} />
        <div className="sp-room-intro">
          <p>{t.room.line}</p>
          <Sources links={t.room.links} />
        </div>
        <div className="sp-gallery">
          {t.room.photos.map((p, i) => (
            <figure key={p.src} className={`sp-shot sp-shot-${i + 1}`}>
              <div className="sp-shot-frame">
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
              </div>
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="sp-section sp-kit" id="press" aria-labelledby="sp-press">
        <Head id="sp-press" text={t.press.label} other={t.press.other} />
        <p className="sp-kit-line">{t.press.line}</p>
        <div className="sp-kit-grid">
          <div className="sp-bios">
            {t.press.bios.map((b) => (
              <Bio
                key={b.lang}
                label={b.label}
                lang={b.lang}
                text={b.text}
                copy={t.press.copy}
                copied={t.press.copied}
              />
            ))}
          </div>
          <div className="sp-downloads">
            {t.press.photos.map((p) => (
              <a key={p.href} className="sp-download" href={p.href} download={p.file}>
                <img src={p.thumb ?? p.href} alt="" loading="lazy" />
                <span>
                  {p.label}
                  <em>{t.press.download}</em>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="sp-booking">
          <div>
            <h3>{t.bookTitle}</h3>
            <p>{t.bookLine}</p>
          </div>
          <a className="sp-book" href={wa} target="_blank" rel="noopener">
            {t.book}
          </a>
        </div>
      </section>
    </div>
  );
}

/** Groups the record by year, newest first, keeping the order inside each year. */
function byYear(items: Occasion[]): [string, Occasion[]][] {
  const out: [string, Occasion[]][] = [];
  for (const o of items) {
    const year = o.when.match(/\d{4}/)?.[0] ?? "";
    const last = out[out.length - 1];
    if (last && last[0] === year) last[1].push(o);
    else out.push([year, [o]]);
  }
  return out;
}

/** Where a credit can be checked: press, the organizer's post, or his own. */
function Sources({ links }: { links: Link[] }) {
  return (
    <p className="sp-src">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener">
          {l.label}
        </a>
      ))}
    </p>
  );
}

function Screen({
  shape,
  item,
  media,
}: {
  shape: "tall" | "card" | "wide";
  item: { name: string; sub: string; line: string; links: Link[] };
  media: ReactNode;
}) {
  return (
    <article className={`sp-screen sp-screen-${shape}`}>
      <figure className="sp-screen-frame">{media}</figure>
      <h3>{item.name}</h3>
      <p className="sp-screen-sub">{item.sub}</p>
      <p>{item.line}</p>
      <Sources links={item.links} />
    </article>
  );
}

/** The speaker reel. It plays muted on a loop the moment the page opens, so the first thing
    an organizer sees is him on stage; one button restarts it from the top with sound.
    With reduced motion (or autoplay blocked) it waits on its poster with the same button. */
function Reel({
  src,
  poster,
  copy,
}: {
  src: string;
  poster: string;
  copy: { play: string; length: string; label: string };
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void v.play().catch(() => {});
  }, []);
  const withSound = () => {
    const v = ref.current;
    if (!v) return;
    document.querySelectorAll<HTMLVideoElement>(".speaking-page video").forEach((o) => {
      if (o !== v && !o.muted) o.pause();
    });
    v.muted = false;
    v.loop = false;
    v.currentTime = 0;
    setSound(true);
    void v.play();
  };
  return (
    <figure className="sp-reel-hero">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        controls={sound}
        aria-label={copy.label}
      />
      {!sound && (
        <button type="button" className="sp-reel-play" onClick={withSound}>
          <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true">
            <path d="M0 0v14l12-7z" fill="currentColor" />
          </svg>
          <span>{copy.play}</span>
          <span className="sp-reel-len" dir="ltr">
            {copy.length}
          </span>
        </button>
      )}
    </figure>
  );
}

/** A clip with sound: a poster and one play button until it is pressed, then the browser's own player.
    Starting one pauses any other that is playing. */
function Player({
  shape,
  item,
  src,
  poster,
  play,
  big,
}: {
  shape: "wide" | "tall";
  item: { name: string; sub: string; line: string; length?: string; links?: Link[] };
  src: string;
  poster: string;
  play: string;
  big?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const start = () => {
    const v = ref.current;
    if (!v) return;
    document.querySelectorAll<HTMLVideoElement>(".speaking-page video").forEach((o) => {
      if (o !== v && !o.muted) o.pause();
    });
    setStarted(true);
    void v.play();
  };
  return (
    <article className={`sp-screen sp-screen-${shape}${big ? " sp-screen-big" : ""}`}>
      <figure className="sp-screen-frame sp-player">
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls={started}
          playsInline
          preload="none"
          aria-label={item.name}
        />
        {!started && (
          <button
            type="button"
            className="sp-play"
            onClick={start}
            aria-label={`${play}: ${item.name}`}
          >
            <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true">
              <path d="M0 0v14l12-7z" fill="currentColor" />
            </svg>
            <span>{play}</span>
            {item.length && (
              <span className="sp-reel-len" dir="ltr">
                {item.length}
              </span>
            )}
          </button>
        )}
      </figure>
      <h3>{item.name}</h3>
      <p className="sp-screen-sub">{item.sub}</p>
      <p>{item.line}</p>
      {item.links && <Sources links={item.links} />}
    </article>
  );
}

/** A short muted loop. With reduced motion it stays on its poster and shows controls instead. */
function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      v.pause();
      return;
    }
    void v.play().catch(() => setStill(true));
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={still}
      aria-label={label}
    />
  );
}

function Bio({
  label,
  lang,
  text,
  copy,
  copied,
}: {
  label: string;
  lang: Lang;
  text: string;
  copy: string;
  copied: string;
}) {
  const [done, setDone] = useState(false);
  const onCopy = () => {
    void navigator.clipboard?.writeText(text).then(() => {
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    });
  };
  return (
    <figure
      className="sp-bio-card"
      lang={lang === "ar" ? "ar" : "en"}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <figcaption>
        <span>{label}</span>
        <button type="button" onClick={onCopy}>
          {done ? copied : copy}
        </button>
      </figcaption>
      <p>{text}</p>
    </figure>
  );
}
