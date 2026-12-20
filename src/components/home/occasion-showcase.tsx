'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export type OccasionSlide = {
  slug: string;
  label: string;
  heading: string;
  intro: string;
  picks: { slug: string; title: string; image: string }[];
};

const themes: Record<string, { bg: string; ink: string; accent: string; deco: string }> = {
  ramadan: { bg: '#14193f', ink: '#f7f1ff', accent: '#f1cd7a', deco: '☾' },
  eid: { bg: '#123d34', ink: '#f3fbf5', accent: '#f1cd7a', deco: '☾' },
  wedding: { bg: '#f8ece6', ink: '#4a1c30', accent: '#b0416a', deco: '❀' },
  anniversary: { bg: '#5a1233', ink: '#fff0f5', accent: '#ffb3cb', deco: '♥' },
  birthday: { bg: '#ffe9c9', ink: '#4a2a1a', accent: '#c2185b', deco: '✦' },
  'new-baby': { bg: '#dceefa', ink: '#1f3a55', accent: '#b0416a', deco: '☁' },
  'mothers-day': { bg: '#fbe0ea', ink: '#4a1c30', accent: '#c2185b', deco: '✿' },
  graduation: { bg: '#1d2433', ink: '#f5f2ea', accent: '#e3bc62', deco: '★' },
  'new-home': { bg: '#e6eddc', ink: '#24391f', accent: '#a5522f', deco: '❦' },
  'hajj-umrah': { bg: '#17120f', ink: '#f8efdc', accent: '#d9b25c', deco: '✦' },
  'thank-you': { bg: '#efe2fb', ink: '#34112b', accent: '#c2185b', deco: '❋' },
  christmas: { bg: '#7c1420', ink: '#fff6f2', accent: '#ffd9a0', deco: '❄' },
};

export function OccasionShowcase({ slides }: { slides: OccasionSlide[] }) {
  const [active, setActive] = useState(slides[0].slug);
  const slide = slides.find((s) => s.slug === active)!;
  const theme = themes[active];
  return (
    <section
      className="occasions"
      style={{ '--bg': theme.bg, '--ink': theme.ink, '--accent': theme.accent } as React.CSSProperties}
    >
      <div className="deco" aria-hidden key={active + 'deco'}>
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 71) % 97}%`,
              top: `${(i * 37) % 88}%`,
              animationDelay: `${(i % 7) * -0.9}s`,
              fontSize: `${14 + ((i * 7) % 26)}px`,
            }}
          >
            {theme.deco}
          </span>
        ))}
      </div>
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">What are you celebrating?</span>
          <h2>A stitch for every occasion</h2>
        </div>
        <div className="tabs" role="group" aria-label="Choose an occasion">
          {slides.map((s) => (
            <button
              type="button"
              key={s.slug}
              aria-pressed={s.slug === active}
              onClick={() => setActive(s.slug)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="occasion-panel" key={active}>
          <div>
            <h3>{slide.heading}</h3>
            <p>{slide.intro}</p>
            <Link className="button light" href={'/occasion/' + slide.slug}>
              Explore {slide.label} gifts <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="occasion-picks">
            {slide.picks.map((p) => (
              <Link key={p.slug} href={'/product/' + p.slug}>
                <Image
                  src={p.image}
                  alt={p.title}
                  width={360}
                  height={360}
                  sizes="(max-width: 800px) 33vw, 220px"
                />
                <span>{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
