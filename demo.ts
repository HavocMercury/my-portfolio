import { mountTweakPanel, type Control, type ControlKit } from "./panel";
import { butterflies } from "./src/animals/butterflies";
import { AnimalEngine, SHARED_CONTROLS, type KnobSpec, type Tuning } from "./src";
import { LEFT_HAND_POINTS, RIGHT_HAND_POINTS } from "./src/hands-data";

/**
 * Prefix for everything this app keeps in localStorage.
 */
const STORE = "ascii-portfolio:";

const params = new URLSearchParams(location.search);

// ?count=60 pins how many. No count: sized to the screen.
const count = Number(params.get("count")) || undefined;

// Butterflies-only engine (dark mode tuned for glowing ascii butterflies)
const engine = new AnimalEngine(document.querySelector<HTMLCanvasElement>("canvas.hero-canvas")!, { animal: butterflies, count, theme: "dark" });

// ── tweak panel: shared Movement and Look knobs around the butterfly's own knobs ──

const storageKey = `${STORE}tweaks:butterflies`;

// Unified Global Hue Shift sync function:
// Butterfly's base electric blue color has swatch RGB [50, 135, 255] (HSL Hue: 215°).
// When hueShift = 0, butterflies and text selection match at 215° (Ice Blue).
// Any degrees added to hueShift rotates butterflies and text selection together by the exact same angle!
function calculateRotatedHue(degrees: number): number {
  const rad = (degrees * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const r0 = 50, g0 = 135, b0 = 255;
  // CSS hue-rotate standard matrix
  const r = (0.213 + cos * 0.787 - sin * 0.213) * r0 + (0.715 - cos * 0.715 - sin * 0.715) * g0 + (0.072 - cos * 0.072 + sin * 0.928) * b0;
  const g = (0.213 - cos * 0.213 + sin * 0.143) * r0 + (0.715 + cos * 0.285 + sin * 0.14) * g0 + (0.072 - cos * 0.072 - sin * 0.283) * b0;
  const b = (0.213 - cos * 0.213 - sin * 0.787) * r0 + (0.715 - cos * 0.715 + sin * 0.715) * g0 + (0.072 + cos * 0.928 + sin * 0.072) * b0;
  
  const nr = Math.max(0, Math.min(255, r)) / 255;
  const ng = Math.max(0, Math.min(255, g)) / 255;
  const nb = Math.max(0, Math.min(255, b)) / 255;
  const max = Math.max(nr, ng, nb), min = Math.min(nr, ng, nb);
  let h = 0;
  if (max !== min) {
    if (max === nr) h = (60 * (ng - nb) / (max - min) + 360) % 360;
    else if (max === ng) h = (60 * (nb - nr) / (max - min) + 120) % 360;
    else h = (60 * (nr - ng) / (max - min) + 240) % 360;
  }
  return Math.round(h);
}

let currentThemeHue = 215;

function syncGlobalHue(degrees: number) {
  // 1. Shift Butterflies (0 to 360 degree hue rotation)
  engine.set("hueShift", degrees);

  // 2. Absolute HSL hue for hands and text selection (matches the exact turned color of butterflies)
  const currentHue = calculateRotatedHue(degrees);
  currentThemeHue = currentHue;

  // 3. Update CSS selection & theme variables
  document.documentElement.style.setProperty("--theme-hue", String(currentHue));
  document.documentElement.style.setProperty("--theme-color", `hsl(${currentHue}, 95%, 68%)`);
  document.documentElement.style.setProperty("--theme-selection-bg", `hsla(${currentHue}, 90%, 55%, 0.35)`);
  document.documentElement.style.setProperty("--theme-selection-text", `hsl(${currentHue}, 100%, 96%)`);
}

function butterflyControls() {
  const hidden = new Set<string>(butterflies.hide ?? []);
  // We hide the default hueShift in shared movement/look so we can expose ONE unified Hue knob
  hidden.add("hueShift");

  return (kit: ControlKit<Tuning>): [string, Control[]][] => {
    const build = (spec: KnobSpec): Control => {
      if ("toggle" in spec) return kit.toggle(spec.key, spec.label, spec.hint);
      const knob = kit.knob(spec.key, spec.label, spec.min, spec.max, spec.step, spec.hint);
      const when = spec.disabledWhen;
      return when ? { ...knob, disabled: () => Boolean(engine.tuning[when]) } : knob;
    };
    const keep = (specs: KnobSpec[]) => specs.filter((s) => !hidden.has(s.key)).map(build);

    // One unified Global Hue slider
    const unifiedHueControl: Control = {
      kind: "range",
      label: "Global Hue Shift",
      min: 0,
      max: 360,
      step: 1,
      def: 0,
      hint: "ONE unified hue shift controlling the butterflies, the falling shooting stars, and the text selection color.",
      get: () => (engine.tuning.hueShift as number) || 0,
      set: (val: number) => {
        syncGlobalHue(val);
      },
    };

    return [
      ["Movement", keep(SHARED_CONTROLS.movement)],
      ...butterflies.controls.map(([title, specs]): [string, Control[]] => [title, specs.map(build)]),
      ["Theme & Color", [unifiedHueControl]],
      ["Look", keep(SHARED_CONTROLS.look)],
    ];
  };
}

mountTweakPanel(engine, butterflies.defaults, butterflyControls(), { storageKey });

// Ensure unified hue is synchronized on initial page load from engine's tuning
// Lock Global Hue Shift to 32 & apply exact butterfly tweaks
syncGlobalHue(32);

const isMobilePerf = window.innerWidth <= 860 || window.matchMedia("(pointer: coarse)").matches;
engine.set("density", isMobilePerf ? 0.9 : 1.45);
engine.set("speed", 1.9);
engine.set("size", 1.15);
engine.set("depth", 0.29);
engine.set("shimmer", 0.35);
engine.set("trail", 1.8);
engine.set("trailFade", 0.58);

// Keep butterfly density & trail visibility consistent in both F11 and API fullscreen on PC
const syncFullscreenTrails = () => {
  if (isMobilePerf) return;
  const isFs =
    Boolean(document.fullscreenElement) ||
    (window.innerHeight >= screen.height - 4 && window.innerWidth >= screen.width - 4);
  if (isFs) {
    engine.set("density", 2.0);
    engine.set("trail", 3.2);
    engine.set("trailFade", 0.36);
  } else {
    engine.set("density", 1.45);
    engine.set("trail", 1.8);
    engine.set("trailFade", 0.58);
  }
};
document.addEventListener("fullscreenchange", syncFullscreenTrails);
window.addEventListener("resize", syncFullscreenTrails, { passive: true });
syncFullscreenTrails();

// ── Cursor follower ring with inertial lag and directional offset ──
const isMobileDevice =
  window.innerWidth <= 860 ||
  window.matchMedia("(pointer: coarse)").matches ||
  "ontouchstart" in window;

const ring = document.querySelector<HTMLElement>(".cursor-ring");
if (isMobileDevice) {
  ring?.remove();
} else {
  // Create 5 minimal luminescent trailing dots (desktop only)
  const TRAIL_COUNT = 5;
  const trailDots: HTMLElement[] = [];
  const trailPositions: { x: number; y: number }[] = [];

  for (let i = 0; i < TRAIL_COUNT; i++) {
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    // Subtle decrease in size down the trail
    const size = Math.max(4, Math.round(10 - i * 1.4));
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    document.body.appendChild(dot);
    trailDots.push(dot);
    trailPositions.push({ x: -100, y: -100 });
  }

  if (ring) {
  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let isInside = false;
  let hideTimer: number | undefined;

  const showElements = () => {
    document.body.classList.remove("cursor-idle");
    ring.classList.add("visible");
    trailDots.forEach((d) => d.classList.add("visible"));
  };

  const hideElements = () => {
    document.body.classList.add("cursor-idle");
    ring.classList.remove("visible");
    trailDots.forEach((d) => d.classList.remove("visible"));
  };

  const handlePointer = (clientX: number, clientY: number) => {
    targetX = clientX;
    targetY = clientY;

    if (!isInside) {
      isInside = true;
      ringX = targetX;
      ringY = targetY;
      for (const p of trailPositions) {
        p.x = targetX;
        p.y = targetY;
      }
    }

    showElements();

    if (hideTimer) clearTimeout(hideTimer);
    // Smoothly fade away when cursor is static for 600ms
    hideTimer = window.setTimeout(() => {
      hideElements();
    }, 600);
  };

  window.addEventListener("pointermove", (e) => handlePointer(e.clientX, e.clientY), { passive: true });
  window.addEventListener("mousemove", (e) => handlePointer(e.clientX, e.clientY), { passive: true });
  document.addEventListener("mouseleave", () => {
    isInside = false;
    if (hideTimer) clearTimeout(hideTimer);
    hideElements();
  });

  // Animation loop with smooth lerp
  const animateFollowers = () => {
    if (isInside && targetX >= 0 && targetY >= 0) {
      // Ring follows cursor with an intentional slight delay (~20% lerp per frame)
      // This causes the cursor to stay on one side of the inner ring while moving,
      // and dynamically shift to the other side when direction changes!
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      ring.style.transform = `translate3d(${ringX - 17}px, ${ringY - 17}px, 0)`;

      // Trail dots follow behind the cursor with progressive delay (none directly ON the cursor)
      let leadX = targetX;
      let leadY = targetY;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const p = trailPositions[i];
        // The first dot lags with factor 0.28, subsequent dots lag further behind
        const lag = 0.28 - i * 0.04;
        p.x += (leadX - p.x) * lag;
        p.y += (leadY - p.y) * lag;
        const radius = parseFloat(trailDots[i].style.width) / 2;
        trailDots[i].style.transform = `translate3d(${p.x - radius}px, ${p.y - radius}px, 0)`;
        leadX = p.x;
        leadY = p.y;
      }
    }
    requestAnimationFrame(animateFollowers);
  };
  requestAnimationFrame(animateFollowers);
  }
}

// ── 24/7 Looping Music (Feels.wav) Toggle Control ──
const audio = document.querySelector<HTMLAudioElement>("#bg-audio");
const audioBtn = document.querySelector<HTMLButtonElement>("#audio-toggle");
const audioLabel = document.querySelector<HTMLElement>("#audio-label");
const iconOn = document.querySelector<SVGElement>(".icon-sound-on");
const iconOff = document.querySelector<SVGElement>(".icon-sound-off");

if (audio && audioBtn) {
  audio.volume = 0.8;

  const updateUI = (playing: boolean) => {
    if (audioLabel) audioLabel.textContent = playing ? "Sound: On" : "Sound: Off";
    if (iconOn && iconOff) {
      iconOn.style.display = playing ? "block" : "none";
      iconOff.style.display = playing ? "none" : "block";
    }
    audioBtn.classList.toggle("active", playing);
  };

  const playSound = async () => {
    try {
      await audio.play();
      updateUI(true);
    } catch {
      updateUI(false);
    }
  };

  const pauseSound = () => {
    audio.pause();
    updateUI(false);
  };

  const toggleSound = () => {
    if (audio.paused) {
      playSound();
    } else {
      pauseSound();
    }
  };

  audioBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleSound();
  });

  // Check playback time continuously to restart 1.4 seconds before the track ends
  const EARLY_CUTOFF_SECONDS = 1.4;
  audio.addEventListener("timeupdate", () => {
    if (audio.duration && !audio.paused) {
      if (audio.currentTime >= audio.duration - EARLY_CUTOFF_SECONDS) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    }
  });

  // Sound is OFF by default when entering the website.
  // It only starts when explicitly toggled on by the user.
  updateUI(false);
}

// Always start at the Hero section on page refresh
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

// ── Butter-Smooth Full-Screen Section Navigation (Wheel & Arrow Keys) ──
const heroSection = document.querySelector<HTMLElement>(".section-hero");
const aboutSection = document.querySelector<HTMLElement>("#about");
const projectsSection = document.querySelector<HTMLElement>("#projects");
const stackSection = document.querySelector<HTMLElement>("#stack");
const certsSection = document.querySelector<HTMLElement>("#certifications");
const contactSection = document.querySelector<HTMLElement>("#contact");
const sections = [
  heroSection,
  aboutSection,
  projectsSection,
  stackSection,
  certsSection,
  contactSection,
].filter((s): s is HTMLElement => Boolean(s));

const isMobileViewport = () =>
  window.innerWidth <= 860 ||
  window.matchMedia("(pointer: coarse)").matches ||
  "ontouchstart" in window;

if (sections.length > 1 && aboutSection && !isMobileViewport()) {
  let isNavigating = false;
  let currentIndex = 0;

  const getClosestIndex = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < sections.length; i++) {
      const dist = Math.abs(sections[i].offsetTop - scrollY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  };

  const snapToActiveSection = (smooth = true) => {
    const target = sections[currentIndex];
    if (!target) return;
    isNavigating = true;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    setTimeout(() => {
      isNavigating = false;
    }, smooth ? 600 : 50);
  };

  const navigateToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(sections.length - 1, idx));
    if (isNavigating || clamped === currentIndex) return;
    isNavigating = true;
    currentIndex = clamped;
    sections[clamped].scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      isNavigating = false;
    }, 950);
  };

  // Keep track of section when user scrolls or when resizing/fullscreening
  window.addEventListener(
    "scroll",
    () => {
      if (isNavigating) return;
      currentIndex = getClosestIndex();
    },
    { passive: true }
  );

  // When window resizes or user enters/exits fullscreen (F11 / Esc), immediately snap to active section
  let resizeTimer: number | null = null;
  window.addEventListener(
    "resize",
    () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        snapToActiveSection(false);
      }, 100);
    },
    { passive: true }
  );

  document.addEventListener("fullscreenchange", () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      snapToActiveSection(false);
    }, 100);
  });

  // Wheel listener: Requires a deliberate scroll (>25) and locks during transition so one flick won't skip a section
  window.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (isNavigating) return;
      if (e.deltaY > 25 && currentIndex < sections.length - 1) {
        navigateToIndex(currentIndex + 1);
      } else if (e.deltaY < -25 && currentIndex > 0) {
        navigateToIndex(currentIndex - 1);
      }
    },
    { passive: false }
  );

  // Keyboard navigation: Single press of ArrowDown / ArrowUp (or PageDown / PageUp) transitions cleanly
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
      if (currentIndex < sections.length - 1) {
        e.preventDefault();
        navigateToIndex(currentIndex + 1);
      }
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      if (currentIndex > 0) {
        e.preventDefault();
        navigateToIndex(currentIndex - 1);
      }
    }
  });

  // Click on scroll prompt indicator
  const scrollPrompt = document.querySelector<HTMLElement>(".scroll-prompt");
  if (scrollPrompt) {
    scrollPrompt.style.cursor = "pointer";
    scrollPrompt.style.pointerEvents = "auto";
    scrollPrompt.addEventListener("click", () => {
      navigateTo(aboutSection);
    });
  }

  // ── Synchronized Simultaneous Decryption on Scroll to About Me ──
  // Duration: 1400ms (-1 second shorter as requested)
  // Each phrase rolls its characters in-place simultaneously across its whole length
  // and completes together at the exact same millisecond!
  const decryptElements = document.querySelectorAll<HTMLElement>(".decrypt-word");
  const cypherChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_\\/[]{}—=+*^?#";
  let hasTriggeredDecryption = false;

  const triggerWordDecryption = () => {
    const DURATION = 1050; // Snappy decryption duration
    const startTime = performance.now();
    let lastScrambleTime = 0;
    const SCRAMBLE_INTERVAL = 33; // ~30fps DOM text updates to keep frame rate silky smooth without lag

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION);

      if (progress >= 1) {
        decryptElements.forEach((el) => {
          const targetText = el.getAttribute("data-text");
          if (targetText) el.textContent = targetText;
        });
        return;
      }

      // Throttle text node reassignment so DOM layout thrashing doesn't impact rendering
      if (now - lastScrambleTime >= SCRAMBLE_INTERVAL) {
        lastScrambleTime = now;
        decryptElements.forEach((el) => {
          const targetText = el.getAttribute("data-text") || el.textContent || "";
          const len = targetText.length;

          el.textContent = targetText
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              // Deterministic threshold per index so letters settle smoothly together toward progress = 1
              const settleThreshold = 0.55 + ((index * 7) % len) / (len * 2.5);
              if (progress >= settleThreshold) {
                return targetText[index];
              }
              return cypherChars[Math.floor(Math.random() * cypherChars.length)];
            })
            .join("");
        });
      }

      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  };

  // Trigger when About Me section scrolls into viewport (runs ONLY ONCE for the first time)
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasTriggeredDecryption) {
          hasTriggeredDecryption = true;
          // Trigger all words simultaneously with a tiny initial breath
          setTimeout(triggerWordDecryption, 180);
          // Disconnect observer so it never re-triggers again
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  observer.observe(aboutSection);
}

// ── Interactive Eye & Glint Tracker for Pixel Avatar ──
const avatarCanvas = document.querySelector<HTMLCanvasElement>(".avatar-canvas");
if (avatarCanvas) {
  const aCtx = avatarCanvas.getContext("2d");
  if (aCtx) {
    const avatarImg = new Image();
    // Load the transparent avatar PNG so passing stars remain visible behind Arya
    avatarImg.src = "/avatar_transparent.png";

    let avatarLoaded = false;
    // Offscreen buffer for original clean avatar
    const offscreen = document.createElement("canvas");
    offscreen.width = 952;
    offscreen.height = 1024;
    const offCtx = offscreen.getContext("2d");

    avatarImg.onload = () => {
      if (offCtx) {
        offCtx.drawImage(avatarImg, 0, 0);
        avatarLoaded = true;
        renderAvatar();
      }
    };

    // Smooth eye look target coordinates (-1 to +1)
    let curLookX = 0;
    let curLookY = 0;
    let targetLookX = 0;
    let targetLookY = 0;

    let avatarCenter = { x: 0, y: 0 };
    const updateAvatarCenter = () => {
      const rect = avatarCanvas.getBoundingClientRect();
      avatarCenter = {
        x: rect.left + rect.width * 0.52,
        y: rect.top + rect.height * 0.51,
      };
    };
    updateAvatarCenter();
    window.addEventListener("resize", updateAvatarCenter, { passive: true });
    window.addEventListener("scroll", updateAvatarCenter, { passive: true });

    // Track mouse coordinates relative to cached avatar center (zero reflows on pointermove!)
    window.addEventListener(
      "pointermove",
      (e) => {
        const dx = (e.clientX - avatarCenter.x) / (window.innerWidth * 0.42);
        const dy = (e.clientY - avatarCenter.y) / (window.innerHeight * 0.42);

        targetLookX = Math.max(-1, Math.min(1, dx));
        targetLookY = Math.max(-1, Math.min(1, dy));
      },
      { passive: true }
    );

    // When cursor leaves window or goes idle, relax gaze gently
    document.addEventListener("mouseleave", () => {
      targetLookX = 0;
      targetLookY = 0;
    });

    // Block definitions for the avatar pixel grid
    // Left eye lens bounds (X: 380..495, Y: 482..561)
    // Right eye lens bounds (X: 551..667, Y: 482..561)
    const leftLensRect = { x: 380, y: 482, w: 115, h: 79 };
    const rightLensRect = { x: 551, y: 482, w: 116, h: 79 };

    const renderAvatar = () => {
      if (!avatarLoaded || !offCtx) return;

      // Smooth lerp toward target look position
      curLookX += (targetLookX - curLookX) * 0.16;
      curLookY += (targetLookY - curLookY) * 0.16;

      // 1. Draw base transparent avatar image (clear transparent background)
      aCtx.clearRect(0, 0, avatarCanvas.width, avatarCanvas.height);
      aCtx.drawImage(offscreen, 0, 0);

      // Quantize look to integer pixel blocks (0, 1, or 2 steps)
      // Horizontal shifts: -2, -1, 0, 1, 2 blocks (each block ~19px)
      const shiftX = Math.round(curLookX * 1.5);
      const shiftY = Math.round(curLookY * 1.2);

      // 2. Clear lens interiors with rich pixelated sunglasses gradient & dither texture
      // Base dark indigo purple
      aCtx.fillStyle = "#22144e";
      aCtx.fillRect(leftLensRect.x + 1, leftLensRect.y + 1, leftLensRect.w - 2, leftLensRect.h - 2);
      aCtx.fillRect(rightLensRect.x + 1, rightLensRect.y + 1, rightLensRect.w - 2, rightLensRect.h - 2);

      // Mid-layer gradient bevel
      aCtx.fillStyle = "#2c1b68";
      aCtx.fillRect(leftLensRect.x + 1, leftLensRect.y + 20, leftLensRect.w - 2, leftLensRect.h - 22);
      aCtx.fillRect(rightLensRect.x + 1, rightLensRect.y + 20, rightLensRect.w - 2, rightLensRect.h - 22);

      // Bottom rim ambient tone
      aCtx.fillStyle = "#36227c";
      aCtx.fillRect(leftLensRect.x + 1, leftLensRect.y + 44, leftLensRect.w - 2, 32);
      aCtx.fillRect(rightLensRect.x + 1, rightLensRect.y + 44, rightLensRect.w - 2, 32);

      // Subtle horizontal pixel dither scanlines across the lenses for authentic 8-bit texture
      aCtx.fillStyle = "rgba(0, 0, 0, 0.18)";
      for (let ly = leftLensRect.y + 2; ly < leftLensRect.y + leftLensRect.h - 2; ly += 6) {
        aCtx.fillRect(leftLensRect.x + 1, ly, leftLensRect.w - 2, 2);
        aCtx.fillRect(rightLensRect.x + 1, ly, rightLensRect.w - 2, 2);
      }

      // 3. Draw Dark Pupils / Eyeballs that follow the cursor inside the lenses!
      // Eyeball base positions in pixel grid coordinates
      // Left eye center ~ (438, 521), Right eye center ~ (609, 521)
      const pw = 19;
      const ph = 19;

      const leftPupilX = 438 + shiftX * pw;
      const leftPupilY = 512 + shiftY * ph;
      const rightPupilX = 609 + shiftX * pw;
      const rightPupilY = 512 + shiftY * ph;

      // Iris outline tone (subtle deep navy/violet ring defining the eyeball)
      aCtx.fillStyle = "#180f33";
      // Left iris ring
      aCtx.fillRect(
        Math.max(leftLensRect.x + 2, Math.min(leftLensRect.x + leftLensRect.w - pw - 8, leftPupilX - 11)),
        Math.max(leftLensRect.y + 2, Math.min(leftLensRect.y + leftLensRect.h - ph - 8, leftPupilY - 11)),
        pw + 4,
        ph + 6
      );
      // Right iris ring
      aCtx.fillRect(
        Math.max(rightLensRect.x + 2, Math.min(rightLensRect.x + rightLensRect.w - pw - 8, rightPupilX - 11)),
        Math.max(rightLensRect.y + 2, Math.min(rightLensRect.y + rightLensRect.h - ph - 8, rightPupilY - 11)),
        pw + 4,
        ph + 6
      );

      // Draw jet-black pupils (well-defined pixel core)
      aCtx.fillStyle = "#07040d";
      // Left pupil block
      const lpx = Math.max(leftLensRect.x + 4, Math.min(leftLensRect.x + leftLensRect.w - pw - 4, leftPupilX - 9));
      const lpy = Math.max(leftLensRect.y + 4, Math.min(leftLensRect.y + leftLensRect.h - ph - 4, leftPupilY - 9));
      aCtx.fillRect(lpx, lpy, pw, ph + 3);

      // Right pupil block
      const rpx = Math.max(rightLensRect.x + 4, Math.min(rightLensRect.x + rightLensRect.w - pw - 4, rightPupilX - 9));
      const rpy = Math.max(rightLensRect.y + 4, Math.min(rightLensRect.y + rightLensRect.h - ph - 4, rightPupilY - 9));
      aCtx.fillRect(rpx, rpy, pw, ph + 3);

      // 4. Low-opacity pixelated reflections & glints to give authentic texture without washing out the eyeballs
      renderSubtleGlint(aCtx, leftLensRect);
      renderSubtleGlint(aCtx, rightLensRect);

      // 4. Restore outer sunglasses frames so pixels stay perfectly crisp inside the frame
      // Draw frames over lens borders
      aCtx.fillStyle = "#160b13";
      // Top bar
      aCtx.fillRect(360, 465, 330, 18);
      // Nose bridge
      aCtx.fillRect(495, 482, 56, 19);
      // Left outer temple
      aCtx.fillRect(360, 482, 20, 79);
      // Right outer temple
      aCtx.fillRect(667, 482, 22, 79);
      // Bottom left rim
      aCtx.fillRect(380, 561, 115, 14);
      // Bottom right rim
      aCtx.fillRect(551, 561, 116, 14);
      // Center dividers
      aCtx.fillRect(494, 501, 20, 60);
      aCtx.fillRect(537, 501, 14, 60);

      requestAnimationFrame(renderAvatar);
    };

    function renderSubtleGlint(
      ctx: CanvasRenderingContext2D,
      lens: { x: number; y: number; w: number; h: number }
    ) {
      const pw = 19;
      const ph = 19;

      // Classic sunglasses stepped reflection with gentle 18% - 30% low opacity
      const baseX = lens.x + lens.w * 0.58;
      const baseY = lens.y + lens.h * 0.18;

      // Primary top glint block (soft white, 28% opacity)
      ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
      ctx.fillRect(
        Math.max(lens.x + 2, Math.min(lens.x + lens.w - pw - 2, baseX)),
        Math.max(lens.y + 2, Math.min(lens.y + lens.h - ph - 2, baseY)),
        pw,
        ph
      );

      // Secondary stepped block (soft lavender, 20% opacity)
      ctx.fillStyle = "rgba(226, 220, 255, 0.20)";
      ctx.fillRect(
        Math.max(lens.x + 2, Math.min(lens.x + lens.w - pw - 2, baseX - pw)),
        Math.max(lens.y + 2, Math.min(lens.y + lens.h - ph - 2, baseY + ph)),
        pw,
        ph
      );

      // Tertiary trailing block (translucent violet, 14% opacity)
      ctx.fillStyle = "rgba(180, 160, 245, 0.14)";
      ctx.fillRect(
        Math.max(lens.x + 2, Math.min(lens.x + lens.w - pw - 2, baseX - pw * 2)),
        Math.max(lens.y + 2, Math.min(lens.y + lens.h - ph - 2, baseY + ph * 2)),
        pw,
        ph
      );

      // Tiny corner sparkle (22% opacity)
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      ctx.fillRect(
        Math.max(lens.x + 2, Math.min(lens.x + lens.w - pw - 2, baseX + pw)),
        Math.max(lens.y + 2, Math.min(lens.y + lens.h - ph - 2, baseY)),
        Math.round(pw * 0.5),
        Math.round(ph * 0.5)
      );
    }
  }
}


// ── Hero ASCII Hands: Slide-in from both sides pointing toward center text ──
const HANDS_DEFAULTS = {
  dotSize: 0.40,
  density: 1.00,
  opacity: 1.05,
  vibrance: 2.00,
  scale: 0.26,
  shimmerSpeed: 5.0,
  repelRadius: 140,
  enabled: true,
};
type HandsTuning = typeof HANDS_DEFAULTS;
const handsTuning: HandsTuning = { ...HANDS_DEFAULTS };

const handsEngine = {
  get tuning() {
    return handsTuning;
  },
  set<K extends keyof HandsTuning>(key: K, value: HandsTuning[K]) {
    handsTuning[key] = value;
  },
};

function handsControls(kit: ControlKit<HandsTuning>): [string, Control[]][] {
  const unifiedHueControl: Control = {
    kind: "range",
    label: "Global Hue Shift",
    min: 0,
    max: 360,
    step: 1,
    def: 0,
    hint: "Unified hue shift controlling the butterflies, hands, and text selection color.",
    get: () => (engine.tuning.hueShift as number) || 0,
    set: (val: number) => {
      syncGlobalHue(val);
    },
  };

  return [
    ["Theme & Color", [unifiedHueControl]],
    ["Dots & Crowd", [
      kit.knob("density", "Dot frequency", 0.15, 1.0, 0.05, "How densely packed the dots are inside the hands."),
      kit.knob("dotSize", "Dot size", 0.4, 2.5, 0.05, "Radius of each dot."),
      kit.knob("opacity", "Brightness", 0.2, 3.0, 0.05, "Overall brightness and glow of the hands."),
      kit.knob("vibrance", "Vibrance", 0.2, 2.0, 0.05, "Color saturation and vividness of the dots."),
    ]],
    ["Layout & Motion", [
      kit.knob("scale", "Hand size", 0.15, 0.55, 0.01, "Size of the hands relative to the screen."),
      kit.knob("shimmerSpeed", "Shimmer speed", 0, 5.0, 0.1, "Speed of the subtle wave shimmer across the dots."),
      kit.knob("repelRadius", "Cursor repel", 0, 160, 5, "How far the dots push away from your cursor."),
      kit.toggle("enabled", "Hands visible", "Show or hide the hands."),
    ]],
  ];
}

mountTweakPanel(handsEngine, HANDS_DEFAULTS, handsControls, {
  storageKey: `${STORE}tweaks:hands`,
  title: "Hand Tweaks",
  buttonLabel: "Hand Tweaks",
  className: "about-tweaks",
  topOffset: "60px",
});

const handsCanvas = document.querySelector<HTMLCanvasElement>(".hands-canvas");
if (handsCanvas && !isMobileViewport()) {
  const hCtx = handsCanvas.getContext("2d");
  if (hCtx) {
    let HW = 0;
    let HH = 0;
    let hDpr = window.devicePixelRatio || 1;

    const resizeHands = () => {
      const rect = handsCanvas.getBoundingClientRect();
      HW = rect.width;
      HH = rect.height;
      // Cap DPR at 1.5 to prevent 4x-9x GPU fill-rate overhead on high-DPI mobile screens
      hDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      handsCanvas.width = Math.round(HW * hDpr);
      handsCanvas.height = Math.round(HH * hDpr);
    };

    const hRo = new ResizeObserver(resizeHands);
    hRo.observe(handsCanvas);
    resizeHands();

    let mouseX = -9999;
    let mouseY = -9999;
    window.addEventListener(
      "pointermove",
      (e) => {
        const rect = handsCanvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
      },
      { passive: true }
    );
    window.addEventListener(
      "pointerleave",
      () => {
        mouseX = -9999;
        mouseY = -9999;
      },
      { passive: true }
    );

    const asciiRamp = " .:-=+*#%@";
    const entryStart = performance.now() + 3200;
    const ENTRY_DURATION = 2300; // ms slide-in (starts right as the 3.2s intro loader finishes)

    const isLowPower = (navigator.hardwareConcurrency || 4) <= 4 || window.innerWidth < 768;
    const dotStep = isLowPower ? 2 : 1;
    let heroInView = true;
    if (heroSection) {
      const heroIo = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      heroIo.observe(heroSection);
    }

    const renderHands = (now: number) => {
      // Pause rendering when tab is hidden or hero is scrolled out of view
      if (document.hidden || !heroInView) {
        requestAnimationFrame(renderHands);
        return;
      }
      if (HW > 0 && HH > 0) {
        hCtx.clearRect(0, 0, handsCanvas.width, handsCanvas.height);

        if (!handsTuning.enabled) {
          requestAnimationFrame(renderHands);
          return;
        }

        const elapsed = now - entryStart;
        const rawT = Math.min(1, Math.max(0, elapsed / ENTRY_DURATION));
        // Smooth ease-out quartic slide-in
        const slideT = 1 - Math.pow(1 - rawT, 4);

        hCtx.save();
        hCtx.scale(hDpr, hDpr);

        // Size each hand relative to viewport so they frame the center hero text with balanced spacing
        const handW = Math.min(HW * handsTuning.scale, 620);
        const handH = handW * (361 / 542);
        const centerY = HH * 0.5 - handH * 0.48;

        // Slide from offscreen edges to framing positions
        const leftX = -handW * (1 - slideT);
        const rightX = HW - handW * slideT;

        const dotRadius = Math.max(0.8, (handW / 180) * handsTuning.dotSize);
        const timeSec = now * 0.001;
        const repelRadius = handsTuning.repelRadius;
        const density = handsTuning.density;

        const drawHand = (
          points: typeof LEFT_HAND_POINTS,
          originX: number,
          originY: number,
          isLeft: boolean
        ) => {
          for (let i = 0; i < points.length; i += dotStep) {
            // Deterministic frequency/crowd filter
            if (density < 0.99 && ((i * 2654435761) % 100) / 100 > density) {
              continue;
            }
            const [nx, ny, intensity] = points[i];

            // Base position (clean, uniform alignment)
            let px = originX + nx * handW;
            let py = originY + ny * handH;

            // Interactive cursor repulsion
            if (repelRadius > 0) {
              const dx = px - mouseX;
              const dy = py - mouseY;
              const distSq = dx * dx + dy * dy;
              if (distSq < repelRadius * repelRadius && distSq > 0.01) {
                const dist = Math.sqrt(distSq);
                const force = (1 - dist / repelRadius) * 20;
                px += (dx / dist) * force;
                py += (dy / dist) * force;
              }
            }

            // Occlude butterflies passing behind the hand
            hCtx.fillStyle = "#06070c";
            hCtx.beginPath();
            hCtx.arc(px, py, dotRadius * 2.2, 0, Math.PI * 2);
            hCtx.fill();

            // Textured same-hue dots with organic grain, vibrance & brightness
            const shimmer = Math.sin(timeSec * handsTuning.shimmerSpeed + (isLeft ? nx : -nx) * 8 + ny * 4) * 0.18;
            const grain = Math.sin(i * 12.9898 + ny * 78.233) * 0.14;
            const alpha = Math.min(1.0, Math.max(0.06, (0.22 + intensity * 0.72 + shimmer + grain) * handsTuning.opacity * slideT));
            const sat = Math.min(100, Math.round(70 + 30 * handsTuning.vibrance));
            const light = Math.min(92, Math.round(54 + intensity * 16 + (handsTuning.opacity - 1) * 14));
            const r = dotRadius * (0.65 + intensity * 0.65);
            hCtx.fillStyle = `hsla(${currentThemeHue}, ${sat}%, ${light}%, ${alpha})`;
            hCtx.beginPath();
            hCtx.arc(px, py, r, 0, Math.PI * 2);
            hCtx.fill();
          }
        };

        drawHand(LEFT_HAND_POINTS, leftX, centerY, true);
        drawHand(RIGHT_HAND_POINTS, rightX, centerY, false);

        hCtx.restore();
      }

      requestAnimationFrame(renderHands);
    };

    requestAnimationFrame(renderHands);
  }
}

// ── Hero Top-Left CTA Navigation ──
document.querySelectorAll<HTMLButtonElement>(".hero-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const sel = btn.getAttribute("data-target");
    const target = sel ? document.querySelector<HTMLElement>(sel) : null;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
});

// ── Enter/Exit Transitions for Projects, Stack & Certifications ──
(() => {
  const animatedSections = [
    document.querySelector<HTMLElement>("#projects"),
    document.querySelector<HTMLElement>("#stack"),
    document.querySelector<HTMLElement>("#certifications"),
  ].filter((el): el is HTMLElement => Boolean(el));

  if (animatedSections.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else if (!isMobileViewport()) {
            entry.target.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.2 }
    );
    for (const sec of animatedSections) {
      io.observe(sec);
    }
  }
})();

// ── Certificate Fullscreen Lightbox ──
(() => {
  const lightbox = document.getElementById("cert-lightbox");
  const lightboxImg = document.getElementById("cert-lightbox-img") as HTMLImageElement | null;
  const lightboxDesc = document.getElementById("cert-lightbox-desc");
  const closeBtn = document.querySelector<HTMLButtonElement>(".cert-lightbox-close");
  if (!lightbox || !lightboxImg) return;

  document.querySelectorAll<HTMLImageElement>(".cert-preview-img").forEach((img) => {
    img.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxDesc) {
        lightboxDesc.textContent = img.getAttribute("data-desc") || "";
      }
      lightbox.hidden = false;
    });
  });

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = "";
  };

  closeBtn?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
})();

// ── Synkro Preview Image -> Live Demo Link ──
document.querySelectorAll<HTMLImageElement>(".synkro-live-img").forEach((img) => {
  img.addEventListener("click", (e) => {
    const url = img.getAttribute("data-live-url");
    if (url) {
      e.preventDefault();
      e.stopPropagation();
      window.open(url, "_blank", "noopener,noreferrer");
    }
  });
});

// ── Minimal PC Scroll Progress Timeline (appears after leaving Hero) ──
(() => {
  if (isMobileViewport()) return;
  const timeline = document.getElementById("scroll-timeline");
  const steps = Array.from(document.querySelectorAll<HTMLElement>(".timeline-step"));
  if (!timeline || steps.length === 0 || sections.length === 0) return;

  const updateTimeline = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const heroH = heroSection ? heroSection.offsetHeight : window.innerHeight;
    if (scrollY > heroH * 0.45) {
      timeline.classList.add("visible");
    } else {
      timeline.classList.remove("visible");
    }

    let activeIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < sections.length; i++) {
      const dist = Math.abs(sections[i].offsetTop - scrollY);
      if (dist < bestDist) {
        bestDist = dist;
        activeIdx = i;
      }
    }

    steps.forEach((step, idx) => {
      step.classList.toggle("visited", idx <= activeIdx);
      step.classList.toggle("active", idx === activeIdx);
    });
  };

  let timelineRaf = false;
  window.addEventListener(
    "scroll",
    () => {
      if (timelineRaf) return;
      timelineRaf = true;
      requestAnimationFrame(() => {
        timelineRaf = false;
        updateTimeline();
      });
    },
    { passive: true }
  );
  updateTimeline();
})();

// ── Minimalistic ~3.2s Intro Loader ──
(() => {
  const loader = document.getElementById("intro-loader");
  const bar = document.getElementById("loader-bar");
  const pct = document.getElementById("loader-pct");
  if (!loader || !bar || !pct) return;

  const DURATION = 3200;
  const start = performance.now();

  // Lock all scrolling, clicking & navigation while intro loader is active
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  const blockInput = (e: Event) => {
    if (e instanceof KeyboardEvent && (e.key === "F11" || e.key === "Escape")) {
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  window.addEventListener("wheel", blockInput, { passive: false, capture: true });
  window.addEventListener("touchmove", blockInput, { passive: false, capture: true });
  window.addEventListener("keydown", blockInput, { capture: true });
  window.addEventListener("click", blockInput, { capture: true });
  window.addEventListener("pointerdown", blockInput, { capture: true });

  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION);
    // Smooth ease-in-out cubic
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const val = Math.round(eased * 100);
    bar.style.width = `${eased * 100}%`;
    pct.textContent = `${String(val).padStart(3, "0")}%`;

    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      loader.classList.add("is-done");
      document.querySelector(".portfolio-hero")?.classList.add("is-ready");
      setTimeout(() => {
        loader.remove();
        window.removeEventListener("wheel", blockInput, { capture: true });
        window.removeEventListener("touchmove", blockInput, { capture: true });
        window.removeEventListener("keydown", blockInput, { capture: true });
        window.removeEventListener("click", blockInput, { capture: true });
        window.removeEventListener("pointerdown", blockInput, { capture: true });
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
        window.scrollTo(0, 0);
      }, 850);
    }
  };

  requestAnimationFrame(tick);
})();

// ── Subtle 3D Tilt on Hover for Project & Certification Cards (desktop only) ──
(() => {
  if (isMobileViewport()) return;
  const cards = document.querySelectorAll<HTMLElement>(".project-card, .cert-card");
  const MAX_TILT = 4.5; // degrees

  cards.forEach((card) => {
    let rect: DOMRect | null = null;
    card.addEventListener("pointerenter", () => {
      rect = card.getBoundingClientRect();
    });
    card.addEventListener("pointermove", (e) => {
      if (!rect) rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = nx * MAX_TILT * 2;
      const rotateX = -ny * MAX_TILT * 2;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
    });

    card.addEventListener("pointerleave", () => {
      rect = null;
      card.style.transform = "";
    });
  });
})();
