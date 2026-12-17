import { useEffect, useRef, useState } from 'react';
import GrinchScene from '../components/GrinchScene';
import grinchReveal from '../assets/grinch-cutout.webp';

const SNOWFLAKES = [
  { left: '4%', size: 3, duration: 10, delay: 0, drift: '22px', opacity: 0.7 },
  { left: '12%', size: 2, duration: 13, delay: 2, drift: '-18px', opacity: 0.5 },
  { left: '19%', size: 4, duration: 9, delay: 4, drift: '30px', opacity: 0.6 },
  { left: '26%', size: 2, duration: 12, delay: 1, drift: '-24px', opacity: 0.8 },
  { left: '33%', size: 3, duration: 15, delay: 6, drift: '16px', opacity: 0.45 },
  { left: '40%', size: 2, duration: 11, delay: 3, drift: '-30px', opacity: 0.65 },
  { left: '47%', size: 4, duration: 14, delay: 7, drift: '20px', opacity: 0.55 },
  { left: '54%', size: 2, duration: 10, delay: 1.5, drift: '-16px', opacity: 0.75 },
  { left: '61%', size: 3, duration: 12, delay: 5, drift: '28px', opacity: 0.5 },
  { left: '68%', size: 2, duration: 16, delay: 2.5, drift: '-22px', opacity: 0.7 },
  { left: '75%', size: 4, duration: 11, delay: 8, drift: '18px', opacity: 0.5 },
  { left: '82%', size: 3, duration: 13, delay: 0.5, drift: '-28px', opacity: 0.6 },
  { left: '89%', size: 2, duration: 9.5, delay: 4.5, drift: '24px', opacity: 0.8 },
  { left: '95%', size: 3, duration: 14.5, delay: 3.5, drift: '-14px', opacity: 0.45 },
  { left: '8%', size: 2, duration: 17, delay: 9, drift: '26px', opacity: 0.5 },
  { left: '58%', size: 2, duration: 18, delay: 10, drift: '-20px', opacity: 0.4 },
  { left: '30%', size: 3, duration: 11, delay: -2, drift: '18px', opacity: 0.7 },
  { left: '36%', size: 2, duration: 9, delay: -5, drift: '-20px', opacity: 0.6 },
  { left: '43%', size: 4, duration: 12, delay: -7, drift: '26px', opacity: 0.55 },
  { left: '50%', size: 2, duration: 10, delay: -1, drift: '-14px', opacity: 0.75 },
  { left: '57%', size: 3, duration: 13, delay: -9, drift: '20px', opacity: 0.5 },
  { left: '64%', size: 2, duration: 11, delay: -3, drift: '-24px', opacity: 0.65 },
  { left: '70%', size: 3, duration: 14, delay: -6, drift: '16px', opacity: 0.6 },
  { left: '38%', size: 2, duration: 15, delay: -11, drift: '-18px', opacity: 0.5 },
  { left: '62%', size: 4, duration: 12.5, delay: -4, drift: '22px', opacity: 0.7 },
];

const BLIZZARD = Array.from({ length: 130 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 3 + (i % 7),
  duration: 2.6 + (i % 8) * 0.45,
  delay: -((i % 17) * 0.38),
  drift: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 7) * 10)}px`,
  opacity: 0.6 + (i % 4) * 0.12,
}));

function getTimeLeft(now) {
  const target = new window.Date(now);
  target.setHours(17, 0, 0, 0);
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    return { hours: '00', minutes: '00', seconds: '00', passed: true };
  }

  const total = Math.floor(diff / 1000);
  return {
    hours: String(Math.floor(total / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((total % 3600) / 60)).padStart(2, '0'),
    seconds: String(total % 60).padStart(2, '0'),
    passed: false,
  };
}

function Snow() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            '--fall-duration': `${flake.duration}s`,
            '--fall-delay': `${flake.delay}s`,
            '--flake-drift': flake.drift,
            '--flake-opacity': flake.opacity,
          }}
        />
      ))}
    </div>
  );
}

function GrinchTakeover({ snow, onBack }) {
  return (
    <div className="grinch-takeover">
      <h1 className="mt-2 text-2xl font-semibold leading-tight text-cream sm:text-3xl">
            Okei, amorcito
          </h1>
      <div className="grinch-takeover__scene">
        <img src={grinchReveal} alt="El Grinch" className="grinch-takeover__image" />
      </div>
      {snow && (
        <div className="blizzard pointer-events-none absolute inset-0" aria-hidden="true">
          {BLIZZARD.map((flake, index) => (
            <span
              key={index}
              className={index % 4 === 0 ? 'snowflake snowflake--near' : 'snowflake'}
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
                '--fall-duration': `${flake.duration}s`,
                '--fall-delay': `${flake.delay}s`,
                '--flake-drift': flake.drift,
                '--flake-opacity': flake.opacity,
              }}
            />
          ))}
        </div>
      )}
      <br/>
      <button type="button" onClick={onBack} className="grinch-takeover__back">
        Volver
      </button>
    </div>
  );
}

function Seal() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M12 3 L7 12 H17 Z" fill="#fff6e5" />
      <path d="M12 9 L5.5 18 H18.5 Z" fill="#fff6e5" />
      <rect x="11" y="18" width="2" height="3" fill="#fff6e5" />
    </svg>
  );
}

function Chip({ children }) {
  return (
    <span className="rounded-full border border-pine/20 bg-white/70 px-3 py-1 text-xs font-medium text-pine">
      {children}
    </span>
  );
}

function LetterCard({ time, onAccept }) {
  return (
    <section className="letter-card w-full">
      <div className="overflow-hidden rounded-[1.75rem] border border-white/50 bg-cream text-pine shadow-[0_25px_60px_rgba(0,0,0,0.45)]">
        <div className="bg-pine px-6 pb-3 pt-4 text-center sm:px-8">
          <svg viewBox="0 0 24 24" className="mx-auto h-8 w-8" aria-hidden="true">
            <path d="M12 2 L6 11 H18 Z" fill="#3f9b6d" />
            <path d="M12 7 L4 18 H20 Z" fill="#2f8b5d" />
            <rect x="11" y="18" width="2" height="4" fill="#7a4a2b" />
          </svg>
          <p className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold">
            Una invitación para ti
          </p>
          <h1 className="mt-2 text-2xl font-semibold leading-tight text-cream sm:text-3xl">
            Una cita conmigo y el Grinch
          </h1>
        </div>

        <div className="px-6 pb-4 pt-3 sm:px-8">
          <GrinchScene />

          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-pine/90 sm:text-base">
            <li>Hoy, después de las 5:00pm.</li>
            <li>Tu y yopp.</li>
            <li>Una cajita feliz en Mcdonalds.</li>
          </ul>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Chip>McDonald&apos;s</Chip>
            <Chip>Cajita Feliz del Grinch</Chip>
          </div>

          <div className="mt-3 rounded-2xl border border-pine/15 bg-pine/[0.06] px-4 py-3 text-center">
            <p className="mt-2 text-base font-semibold tabular-nums leading-snug text-pine sm:text-lg">
              {time.passed
                ? 'Ya es hora. Nos vemos en McDonald’s.'
                : `Faltan ${time.hours}:${time.minutes}:${time.seconds}`}
            </p>
          </div>

          <p className="mt-4 text-center text-2xl font-semibold leading-tight text-grinch">
            ¿Aceptas?
          </p>

          <button
            type="button"
            onClick={onAccept}
            className="mx-auto mt-4 block w-full max-w-xs rounded-full bg-grinch px-8 py-3 text-base font-semibold text-cream shadow-lg transition-transform active:scale-95"
          >
            Sí
          </button>

          <p className="mt-4 text-center text-[0.7rem] font-medium uppercase tracking-[0.3em] text-pine/50">
            Feliz Navidad, te amo
          </p>
        </div>
      </div>
    </section>
  );
}

function Date() {
  const [phase, setPhase] = useState('closed');
  const [time, setTime] = useState(() => getTimeLeft(new window.Date()));
  const [accepted, setAccepted] = useState(false);
  const [showBlizzard, setShowBlizzard] = useState(false);
  const phaseTimer = useRef(null);
  const revealTimer = useRef(null);

  useEffect(() => {
    const interval = window.setInterval(() => setTime(getTimeLeft(new window.Date())), 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(phaseTimer.current);
      window.clearTimeout(revealTimer.current);
    },
    [],
  );

  const openEnvelope = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    phaseTimer.current = window.setTimeout(() => setPhase('open'), 620);
  };

  const acceptInvitation = () => {
    if (accepted) return;
    setAccepted(true);
    revealTimer.current = window.setTimeout(() => setShowBlizzard(true), 2000);
  };

  const goBack = () => {
    window.clearTimeout(revealTimer.current);
    window.clearTimeout(phaseTimer.current);
    setAccepted(false);
    setShowBlizzard(false);
    setPhase('closed');
  };

  return (
    <>
    <main className="stage relative flex w-full flex-col items-center justify-center overflow-x-hidden px-5 py-4">
      <div className="ambient pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="star pointer-events-none absolute left-[18%] top-[16%] h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
      <div
        className="star pointer-events-none absolute right-[14%] top-[24%] h-1 w-1 rounded-full bg-gold"
        style={{ animationDelay: '1.6s' }}
        aria-hidden="true"
      />
      <Snow />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8">
        {phase === 'open' ? (
          <LetterCard time={time} onAccept={acceptInvitation} />
        ) : (
          <>
            <header className="text-center">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-gold">
                Feliz Navidad, amor
              </p>
              <h1 className="mt-3 text-2xl font-semibold leading-tight text-cream sm:text-3xl">
                Tengo algo que decirte
              </h1>
              <p className="mt-2 text-sm text-cream/60">
                Una invitación especial te está esperando
              </p>
            </header>

            <button
              type="button"
              onClick={openEnvelope}
              disabled={phase !== 'closed'}
              aria-label="Abrir la invitación"
              aria-expanded={phase === 'open'}
              className="envelope-button"
            >
              <span className="envelope" data-open={phase === 'opening'} aria-hidden="true">
                <span className="envelope__paper">
                  <span className="envelope__lines">
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
                <span className="envelope__body" />
                <span className="envelope__pocket" />
                <span className="envelope__flap" />
                <span className="envelope__seal">
                  <Seal />
                </span>
              </span>
              <span className="envelope-hint">Toca para abrir</span>
            </button>
          </>
        )}
      </div>
    </main>
    {accepted && <GrinchTakeover snow={showBlizzard} onBack={goBack} />}
    </>
  );
}

export default Date;
