import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { cardImageSrc } from './assets/cardImage.js';
import { playCardOpenSound, stopBackgroundMusic } from './audio/paperSound.js';
import { FlowerRainBack, FlowerRainFront } from './components/FlowerRain.jsx';
import { BackgroundArt } from './components/BackgroundArt.jsx';

const DUST_MOTES = [
  { left: '14%', top: '76%', size: 4, dx: 18, dy: -46, dur: 17, delay: 0, peak: 0.42 },
  { left: '24%', top: '34%', size: 3, dx: 12, dy: -32, dur: 21, delay: -6, peak: 0.34 },
  { left: '38%', top: '82%', size: 5, dx: -14, dy: -48, dur: 19, delay: -3, peak: 0.36 },
  { left: '62%', top: '74%', size: 4, dx: 16, dy: -40, dur: 16, delay: -9, peak: 0.44 },
  { left: '74%', top: '28%', size: 3, dx: -12, dy: -28, dur: 22, delay: -4, peak: 0.32 },
  { left: '84%', top: '68%', size: 5, dx: -18, dy: -42, dur: 18, delay: -11, peak: 0.38 },
  { left: '50%', top: '18%', size: 3, dx: 10, dy: -24, dur: 20, delay: -8, peak: 0.3 },
  { left: '18%', top: '52%', size: 3.5, dx: 14, dy: -30, dur: 23, delay: -14, peak: 0.34 },
];

function computeBookMetrics(naturalRatio) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const ratio = naturalRatio && Number.isFinite(naturalRatio) ? naturalRatio : 5 / 7;
  const maxW = Math.min(vw * 0.8, ratio > 1.1 ? 500 : 376);
  const maxH = Math.min(vh * (vh < 680 ? 0.6 : 0.64), ratio > 1.1 ? 356 : 526);

  let width = maxW;
  let height = width / ratio;
  if (height > maxH) {
    height = maxH;
    width = height * ratio;
  }

  return {
    width: Math.round(width),
    height: Math.round(height),
  };
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

export default function App() {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'opened'
  const [cardRatio, setCardRatio] = useState(5 / 7);
  const [viewportTick, setViewportTick] = useState(0);
  const [flowersActive, setFlowersActive] = useState(false);
  const [downloadSaved, setDownloadSaved] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const isOpeningRef = useRef(false);
  const idleFloatRef = useRef(null);
  const revealTlRef = useRef(null);

  const bookHitRef = useRef(null);
  const book3DRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const rimGlowRef = useRef(null);
  const coverPivotRef = useRef(null);
  const coverSweepShadowRef = useRef(null);
  const insideSpineShadowRef = useRef(null);
  const innerCardWrapRef = useRef(null);

  const ribbonLeftRef = useRef(null);
  const ribbonRightRef = useRef(null);
  const bowLoopLeftRef = useRef(null);
  const bowLoopRightRef = useRef(null);
  const bowTailLeftRef = useRef(null);
  const bowTailRightRef = useRef(null);
  const bowKnotRef = useRef(null);
  const bowAnchorRef = useRef(null);

  const floorShadowRef = useRef(null);
  const promptRef = useRef(null);
  const bloomRef = useRef(null);
  const cardFrameRef = useRef(null);
  const cardImgRef = useRef(null);

  // Keep closed book proportions responsive on resize
  useEffect(() => {
    if (stage !== 'closed') return undefined;
    let timer;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setViewportTick((n) => n + 1), 120);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [stage]);

  // Silently preload exact card dimensions so the book cover matches 1:1
  const handleCardImageLoad = useCallback((e) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      setCardRatio(img.naturalWidth / img.naturalHeight);
    }
  }, []);

  useEffect(() => {
    const img = cardImgRef.current;
    if (img?.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setCardRatio(img.naturalWidth / img.naturalHeight);
    }
  }, []);

  const metrics = useMemo(
    () => computeBookMetrics(cardRatio),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cardRatio, viewportTick]
  );

  // Subtle floating idle animation for the closed ribbon-tied card
  useEffect(() => {
    if (stage !== 'closed' || reducedMotion) return undefined;
    const book = bookHitRef.current;
    const shadow = floorShadowRef.current;
    if (!book || !shadow) return undefined;

    const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } });
    gsap.set(book, { y: 0, rotationX: 2.5, rotationY: -5.5, rotationZ: 0 });
    gsap.set(shadow, { scaleX: 1, scaleY: 1, opacity: 0.9 });

    tl.to(book, { y: -11, rotationX: 4, rotationY: -2.2, rotationZ: 0.3, duration: 3.0 }, 0)
      .to(shadow, { scaleX: 0.89, scaleY: 0.84, opacity: 0.62, duration: 3.0 }, 0);

    idleFloatRef.current = tl;
    return () => {
      tl.kill();
      idleFloatRef.current = null;
    };
  }, [stage, reducedMotion]);

  useEffect(() => {
    return () => {
      idleFloatRef.current?.kill();
      revealTlRef.current?.kill();
      stopBackgroundMusic();
    };
  }, []);

  const handleOpen = useCallback(() => {
    if (isOpeningRef.current || stage !== 'closed') return;
    isOpeningRef.current = true;

    // Trigger silk ribbon untie + book-cover turn + gentle sparkle sound synchronously
    playCardOpenSound({ reducedMotion });

    idleFloatRef.current?.kill();
    idleFloatRef.current = null;
    setStage('opening');

    const bookHit = bookHitRef.current;
    const book3D = book3DRef.current;
    const ambientGlow = ambientGlowRef.current;
    const rimGlow = rimGlowRef.current;
    const coverPivot = coverPivotRef.current;
    const coverSweepShadow = coverSweepShadowRef.current;
    const insideSpineShadow = insideSpineShadowRef.current;
    const innerCardWrap = innerCardWrapRef.current;
    const ribbonLeft = ribbonLeftRef.current;
    const ribbonRight = ribbonRightRef.current;
    const bowLoopLeft = bowLoopLeftRef.current;
    const bowLoopRight = bowLoopRightRef.current;
    const bowTailLeft = bowTailLeftRef.current;
    const bowTailRight = bowTailRightRef.current;
    const bowKnot = bowKnotRef.current;
    const bowAnchor = bowAnchorRef.current;
    const floorShadow = floorShadowRef.current;
    const prompt = promptRef.current;
    const bloom = bloomRef.current;
    const cardFrame = cardFrameRef.current;

    if (!bookHit || !book3D || !cardFrame) {
      setFlowersActive(true);
      setStage('opened');
      return;
    }

    // Accessible reduced-motion transition: soft dissolve without large 3D swings
    if (reducedMotion) {
      const tl = gsap.timeline({
        onComplete: () => {
          setStage('opened');
        },
      });
      tl.to(prompt, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0)
        .to(bookHit, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, 0.05)
        .to(floorShadow, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.05)
        .set(cardFrame, { visibility: 'visible', opacity: 0, scale: 0.99 }, 0.2)
        .to(cardFrame, { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' }, 0.2);
      revealTlRef.current = tl;
      return;
    }

    const finalRect = cardFrame.getBoundingClientRect();
    const scaleFromBook = Math.min(
      metrics.width / Math.max(finalRect.width, 1),
      metrics.height / Math.max(finalRect.height, 1),
      1
    );
    const startDeltaY =
      window.innerHeight * 0.5 - (finalRect.top + finalRect.height * 0.5);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(cardFrame, { clearProps: 'transform,opacity,visibility' });
        setStage('opened');
      },
    });

    // Phase 1: Prompt dissolves, card settles & subtly zooms in, intro glow gently swells then fades
    tl.to(prompt, { opacity: 0, y: 10, duration: 0.3, ease: 'power2.in' }, 0)
      .to(
        [ambientGlow, rimGlow].filter(Boolean),
        { opacity: 0, duration: 0.9, ease: 'power2.out' },
        0.52
      )
      .to(
        bookHit,
        {
          y: 0,
          rotationX: 2,
          rotationY: -4,
          rotationZ: 0,
          scale: 1.05,
          duration: 0.42,
          ease: 'power2.out',
        },
        0
      )
      .to(
        floorShadow,
        { scaleX: 1.06, scaleY: 1.06, opacity: 0.78, duration: 0.42, ease: 'power2.out' },
        0
      );

    // Phase 2: Silk ribbon unties gracefully & glides off the card
    tl.to(
      bowLoopLeft,
      { x: -18, y: -4, rotation: -16, scaleX: 1.18, scaleY: 0.72, duration: 0.48, ease: 'power2.out' },
      0.14
    )
      .to(
        bowLoopRight,
        { x: 18, y: -4, rotation: 16, scaleX: 1.18, scaleY: 0.72, duration: 0.48, ease: 'power2.out' },
        0.14
      )
      .to(
        bowTailLeft,
        { x: -12, y: 18, rotation: -10, duration: 0.52, ease: 'power2.out' },
        0.16
      )
      .to(
        bowTailRight,
        { x: 12, y: 18, rotation: 10, duration: 0.52, ease: 'power2.out' },
        0.16
      )
      .to(
        bowKnot,
        { scale: 0.9, opacity: 0.75, duration: 0.38, ease: 'power2.out' },
        0.22
      )
      .to(
        bowAnchor,
        { opacity: 0, y: 26, scale: 0.96, duration: 0.44, ease: 'power2.in' },
        0.48
      )
      .to(
        ribbonLeft,
        { x: '-36%', opacity: 0, duration: 0.48, ease: 'power2.in' },
        0.42
      )
      .to(
        ribbonRight,
        { x: '36%', opacity: 0, duration: 0.48, ease: 'power2.in' },
        0.42
      );

    // Phase 3: Book-style front cover swings open leftwards in true 3D
    // Reveal the exact card image cleanly on the inside right page right BEFORE the cover lifts
    tl.set(innerCardWrap, { visibility: 'visible', opacity: 1 }, 0.84)
      .to(
        bookHit,
        {
          rotationX: 0,
          rotationY: 0,
          scale: 1.03,
          duration: 1.18,
          ease: 'power2.inOut',
        },
        0.86
      )
      .to(
        coverPivot,
        {
          rotationY: -172,
          duration: 1.28,
          ease: 'power2.inOut',
        },
        0.86
      )
      .to(
        coverSweepShadow,
        {
          opacity: 0,
          duration: 0.95,
          ease: 'power2.out',
        },
        1.04
      )
      .to(
        insideSpineShadow,
        {
          opacity: 0.25,
          duration: 0.9,
          ease: 'power2.out',
        },
        1.14
      )
      .to(
        bloom,
        {
          opacity: 0.68,
          scale: 1.06,
          duration: 1.1,
          ease: 'power2.out',
        },
        1.05
      )
      // Start gentle romantic flowers rain as the card opens to reveal the wedding design
      .call(() => setFlowersActive(true), [], 1.18);

    // Phase 4: Book cover recedes gently while the exact thank-you card glides into crisp full view
    tl.set(
      cardFrame,
      {
        visibility: 'visible',
        opacity: 1,
        scale: scaleFromBook * 1.03,
        x: 0,
        y: startDeltaY,
      },
      2.06
    )
      .to(
        book3D,
        {
          opacity: 0,
          z: -120,
          duration: 0.62,
          ease: 'power2.inOut',
        },
        2.06
      )
      .to(
        floorShadow,
        {
          opacity: 0,
          scaleX: 1.18,
          duration: 0.62,
          ease: 'power2.out',
        },
        2.0
      )
      .to(
        cardFrame,
        {
          scale: 1,
          y: 0,
          duration: 0.92,
          ease: 'power3.out',
        },
        2.08
      )
      .to(
        bloom,
        {
          opacity: 0.24,
          scale: 1.32,
          duration: 0.95,
          ease: 'power2.out',
        },
        2.12
      )
      .to(
        bloom,
        {
          opacity: 0,
          duration: 0.8,
          ease: 'power1.out',
        },
        2.68
      );

    revealTlRef.current = tl;
  }, [metrics.height, metrics.width, reducedMotion, stage]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    },
    [handleOpen]
  );

  const handleDownloadCard = useCallback(async () => {
    const fileName = 'S-and-M-Wedding-Thank-You-Card.jpeg';
    try {
      const response = await fetch(cardImageSrc);
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      const link = document.createElement('a');
      link.href = cardImageSrc;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
    setDownloadSaved(true);
    window.setTimeout(() => setDownloadSaved(false), 2000);
  }, []);

  const stageStyle = {
    '--book-w': `${metrics.width}px`,
    '--book-h': `${metrics.height}px`,
  };

  return (
    <main className="scene-root" style={stageStyle}>
      {/* Background atmospheric lighting, paper grain & luxury botanical art */}
      <div className="ambient-light" aria-hidden="true" />
      <BackgroundArt />
      <div className="paper-grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <div className="dust-layer" aria-hidden="true">
        {DUST_MOTES.map((m, idx) => (
          <span
            key={idx}
            className="dust-mote"
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              '--dx': `${m.dx}px`,
              '--dy': `${m.dy}px`,
              '--dur': `${m.dur}s`,
              '--delay': `${m.delay}s`,
              '--peak': m.peak,
            }}
          />
        ))}
      </div>

      {/* Warm golden reveal bloom */}
      <div ref={bloomRef} className="reveal-bloom" aria-hidden="true" />

      {/* Back depth plane of romantic tiny falling flowers/petals */}
      <FlowerRainBack active={flowersActive} />

      {/* Stage 1 & Opening Animation: Book-Style Ribbon-Tied "Thank You" Card */}
      {stage !== 'opened' && (
        <div className="stage-viewport">
          <div ref={floorShadowRef} className="book-floor-shadow" aria-hidden="true" />

          <button
            ref={bookHitRef}
            type="button"
            className={`book-hit-area ${stage !== 'closed' ? 'is-locked' : ''}`}
            onClick={handleOpen}
            onKeyDown={handleKeyDown}
            disabled={stage !== 'closed'}
            aria-label="Tap to open wedding thank you card"
          >
            <div ref={book3DRef} className="book-3d">
              <div ref={ambientGlowRef} className="book-ambient-glow" aria-hidden="true" />
              <div ref={rimGlowRef} className="book-rim-glow" aria-hidden="true" />
              <div className="book-back-shadow" aria-hidden="true" />
              <div className="book-page-edge" aria-hidden="true" />
              <div className="book-spine-edge" aria-hidden="true" />

              {/* Inside right page holding the exact wedding thank-you card */}
              <div className="book-inside-right" aria-hidden="true">
                <div ref={innerCardWrapRef} className="book-inner-card-wrap">
                  <img
                    src={cardImageSrc}
                    alt=""
                    className="book-inner-card-img"
                    draggable={false}
                  />
                </div>
                <div ref={insideSpineShadowRef} className="inside-spine-shadow" />
                <div ref={coverSweepShadowRef} className="cover-sweep-shadow" />
              </div>

              {/* Left-hinged front cover swinging open like a book */}
              <div ref={coverPivotRef} className="book-cover-pivot" aria-hidden="true">
                {/* OUTER FRONT COVER */}
                <div className="cover-face cover-front">
                  <div className="cover-texture" />
                  <div className="cover-spine-groove" />

                  {/* Delicate embossed double gold foil border */}
                  <svg
                    className="cover-frame-svg"
                    viewBox="0 0 500 700"
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="coverGold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#e6d1a4" />
                        <stop offset="42%" stopColor="#b99357" />
                        <stop offset="76%" stopColor="#dfc593" />
                        <stop offset="100%" stopColor="#ab8449" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="24"
                      y="24"
                      width="452"
                      height="652"
                      rx="2"
                      fill="none"
                      stroke="url(#coverGold)"
                      strokeWidth="1.7"
                      strokeOpacity="0.65"
                    />
                    <rect
                      x="34"
                      y="34"
                      width="432"
                      height="632"
                      rx="1"
                      fill="none"
                      stroke="url(#coverGold)"
                      strokeWidth="0.9"
                      strokeOpacity="0.45"
                    />
                    {/* Minimal corner accents */}
                    <path d="M24 56 L56 24 M444 24 L476 56 M24 644 L56 676 M444 676 L476 644" stroke="url(#coverGold)" strokeWidth="1" strokeOpacity="0.52" />
                    <circle cx="250" cy="34" r="3" fill="#c9a567" opacity="0.65" />
                    <circle cx="250" cy="666" r="3" fill="#c9a567" opacity="0.65" />
                  </svg>

                  {/* Embossed gold-foil "Thank You" script heading */}
                  <div className="cover-title-block">
                    <svg className="cover-flourish" viewBox="0 0 120 24" xmlns="http://www.w3.org/2000/svg">
                      <g fill="none" stroke="#c09b5c" strokeWidth="1.15" strokeLinecap="round">
                        <path d="M12 14 C32 14, 46 14, 54 10" />
                        <path d="M108 14 C88 14, 74 14, 66 10" />
                        <path d="M60 4 L64 11 L60 18 L56 11 Z" fill="#d3b278" stroke="none" />
                      </g>
                    </svg>
                    <span className="cover-thank-you">Thank You</span>
                    <svg className="cover-flourish cover-flourish-bottom" viewBox="0 0 120 24" xmlns="http://www.w3.org/2000/svg">
                      <g fill="none" stroke="#c09b5c" strokeWidth="1.15" strokeLinecap="round">
                        <path d="M18 14 C36 14, 48 14, 55 10" />
                        <path d="M102 14 C84 14, 72 14, 65 10" />
                        <circle cx="60" cy="11" r="2.2" fill="#d3b278" stroke="none" />
                      </g>
                    </svg>
                  </div>

                  {/* Subtle idle specular sheen across closed cover */}
                  <div className="cover-sheen" />
                </div>

                {/* INSIDE LEFT COVER (revealed as book opens) */}
                <div className="cover-face cover-inside-left">
                  <div className="cover-inside-frame" />
                </div>
              </div>

              {/* Tied Champagne Silk Satin Ribbon & Sculpted Bow */}
              <div className="ribbon-assembly" aria-hidden="true">
                <div ref={ribbonLeftRef} className="ribbon-band ribbon-band-left" />
                <div ref={ribbonRightRef} className="ribbon-band ribbon-band-right" />

                <div ref={bowAnchorRef} className="ribbon-bow-anchor">
                  <svg
                    className="ribbon-bow-svg"
                    viewBox="0 0 220 170"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="silkLoopLeft" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f5e9d2" />
                        <stop offset="42%" stopColor="#dfc293" />
                        <stop offset="82%" stopColor="#b89258" />
                        <stop offset="100%" stopColor="#9c783f" />
                      </linearGradient>
                      <linearGradient id="silkLoopRight" x1="1" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f5e9d2" />
                        <stop offset="44%" stopColor="#dfc293" />
                        <stop offset="84%" stopColor="#b89258" />
                        <stop offset="100%" stopColor="#9c783f" />
                      </linearGradient>
                      <linearGradient id="silkInner" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8d6a36" />
                        <stop offset="100%" stopColor="#bfa06b" />
                      </linearGradient>
                      <linearGradient id="silkTail" x1="0.5" y1="0" x2="0.5" y2="1">
                        <stop offset="0%" stopColor="#e8d4ae" />
                        <stop offset="52%" stopColor="#d4b581" />
                        <stop offset="100%" stopColor="#b89256" />
                      </linearGradient>
                      <linearGradient id="silkKnot" x1="0.2" y1="0" x2="0.8" y2="1">
                        <stop offset="0%" stopColor="#f7ecd7" />
                        <stop offset="50%" stopColor="#d7b884" />
                        <stop offset="100%" stopColor="#a78246" />
                      </linearGradient>
                    </defs>

                    {/* Draped Ribbon Tails */}
                    <g ref={bowTailLeftRef} className="bow-part bow-tail-left">
                      <path
                        d="M104 42 C96 76, 76 112, 46 146 L68 140 L74 156 C96 122, 108 82, 112 46 Z"
                        fill="url(#silkTail)"
                        stroke="#9f7a42"
                        strokeWidth="0.6"
                        strokeOpacity="0.45"
                      />
                    </g>
                    <g ref={bowTailRightRef} className="bow-part bow-tail-right">
                      <path
                        d="M116 42 C124 76, 144 112, 174 146 L152 140 L146 156 C124 122, 112 82, 108 46 Z"
                        fill="url(#silkTail)"
                        stroke="#9f7a42"
                        strokeWidth="0.6"
                        strokeOpacity="0.45"
                      />
                    </g>

                    {/* Left Plush Silk Bow Loop */}
                    <g ref={bowLoopLeftRef} className="bow-part bow-loop-left">
                      <path
                        d="M106 34 C82 6, 30 -2, 18 28 C8 54, 48 64, 104 46 Z"
                        fill="url(#silkLoopLeft)"
                        stroke="#a37d43"
                        strokeWidth="0.65"
                        strokeOpacity="0.4"
                      />
                      <path
                        d="M95 39 C72 22, 42 18, 36 33 C31 46, 62 49, 95 43 Z"
                        fill="url(#silkInner)"
                        opacity="0.58"
                      />
                      <path
                        d="M28 24 C44 12, 74 16, 94 31"
                        fill="none"
                        stroke="#fff8e8"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        opacity="0.42"
                      />
                    </g>

                    {/* Right Plush Silk Bow Loop */}
                    <g ref={bowLoopRightRef} className="bow-part bow-loop-right">
                      <path
                        d="M114 34 C138 6, 190 -2, 202 28 C212 54, 172 64, 116 46 Z"
                        fill="url(#silkLoopRight)"
                        stroke="#a37d43"
                        strokeWidth="0.65"
                        strokeOpacity="0.4"
                      />
                      <path
                        d="M125 39 C148 22, 178 18, 184 33 C189 46, 158 49, 125 43 Z"
                        fill="url(#silkInner)"
                        opacity="0.58"
                      />
                      <path
                        d="M192 24 C176 12, 146 16, 126 31"
                        fill="none"
                        stroke="#fff8e8"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        opacity="0.42"
                      />
                    </g>

                    {/* Center Pleated Satin Knot */}
                    <g ref={bowKnotRef} className="bow-part bow-knot">
                      <rect
                        x="95"
                        y="22"
                        width="30"
                        height="29"
                        rx="9"
                        fill="url(#silkKnot)"
                        stroke="#9b763e"
                        strokeWidth="0.7"
                        strokeOpacity="0.45"
                      />
                      <path
                        d="M101 26 C104 34, 104 40, 101 47"
                        fill="none"
                        stroke="#fff7e6"
                        strokeWidth="1.2"
                        opacity="0.45"
                      />
                      <path
                        d="M119 26 C116 34, 116 40, 119 47"
                        fill="none"
                        stroke="#8d6934"
                        strokeWidth="1.1"
                        opacity="0.38"
                      />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </button>

          <p ref={promptRef} className="tap-instruction" aria-hidden="true">
            Tap to open
          </p>
        </div>
      )}

      {/* Stage 2: Exact Supplied Wedding Thank-You Card Image + Luxury Download Button */}
      <div className="card-layer">
        <div ref={cardFrameRef} className={`card-frame ${stage === 'opened' ? 'is-final' : ''}`}>
          <img
            ref={cardImgRef}
            src={cardImageSrc}
            alt="Wedding thank you card"
            className="revealed-card-image"
            draggable={false}
            onLoad={handleCardImageLoad}
          />
        </div>

        <button
          type="button"
          className={`download-btn ${stage === 'opened' ? 'is-visible' : ''} ${
            downloadSaved ? 'is-saved' : ''
          }`}
          onClick={handleDownloadCard}
          aria-label="Download wedding thank you card image"
          tabIndex={stage === 'opened' ? 0 : -1}
        >
          {downloadSaved ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11" />
              <path d="M7 10.5l5 5 5-5" />
              <path d="M5 19.5h14" />
            </svg>
          )}
          <span>{downloadSaved ? 'Saved' : 'Download Card'}</span>
        </button>
      </div>

      {/* Foreground outer-margin tiny falling flowers/petals rain */}
      <FlowerRainFront active={flowersActive} />

      {/* Subtle footer credit */}
      <footer className="brand-footer">Design by K &amp; D Designs</footer>
    </main>
  );
}
