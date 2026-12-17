(function () {
  "use strict";

  const cfg = window.INVITE_CONFIG;
  if (!cfg) return;

  /* ------------------------------------------------------------------------
     1. Hydrate Text & Venue Bindings
     ------------------------------------------------------------------------ */
  const bindings = {
    bride: cfg.couple.bride,
    groom: cfg.couple.groom,
    monogram: cfg.couple.monogram,
    hashtag: cfg.couple.hashtag,
    blessingLine: cfg.couple.blessingLine,
    introText: cfg.couple.introText,
    datesSummary: cfg.datesSummary,
    venueName: cfg.venue.name,
    venueLine1: cfg.venue.addressLine1,
    venueCity: cfg.venue.city,
    hospitalityNote: cfg.venue.hospitalityNote
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key && Object.prototype.hasOwnProperty.call(bindings, key)) {
      el.textContent = bindings[key];
    }
  });

  const mapsLink = document.getElementById("maps-link");
  if (mapsLink && cfg.venue.mapsUrl) {
    mapsLink.href = cfg.venue.mapsUrl;
  }

  const heroPhoto = document.getElementById("hero-couple-photo");
  if (heroPhoto && cfg.heroPortrait) {
    heroPhoto.src = cfg.heroPortrait.src;
    heroPhoto.alt = cfg.heroPortrait.alt;
    if (cfg.heroPortrait.zoom) {
      heroPhoto.style.setProperty("--photo-zoom", String(cfg.heroPortrait.zoom));
    }
    if (cfg.heroPortrait.origin) {
      heroPhoto.style.setProperty("--photo-origin", cfg.heroPortrait.origin);
    }
  }

  /* ------------------------------------------------------------------------
     1b. Render Couple Moments Gallery, Tone Filters & Lightbox
     ------------------------------------------------------------------------ */
  const momentsGrid = document.getElementById("moments-grid");
  const filterButtons = document.querySelectorAll(".filter-pill[data-filter]");
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-filter") || "warm";
      document.body.setAttribute("data-photo-filter", mode);
      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
    });
  });

  function openLightbox(photo) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt || photo.caption || "Couple photograph";
    if (lightboxCaption) {
      lightboxCaption.textContent = photo.caption || "";
    }
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === "function" && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  if (momentsGrid && Array.isArray(cfg.couplePhotos)) {
    const galleryFrag = document.createDocumentFragment();
    cfg.couplePhotos.forEach((photo) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = photo.featured ? "moment-card moment-card--featured" : "moment-card";
      btn.setAttribute("aria-label", `View photo: ${photo.caption || photo.alt}`);

      const frame = document.createElement("span");
      frame.className = "moment-frame";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || photo.caption || "Couple portrait";
      img.loading = "lazy";
      if (photo.objectPosition) {
        img.style.objectPosition = photo.objectPosition;
      }
      if (photo.zoom) {
        img.style.setProperty("--photo-zoom", String(photo.zoom));
      }
      if (photo.origin) {
        img.style.setProperty("--photo-origin", photo.origin);
      }

      frame.appendChild(img);

      const caption = document.createElement("span");
      caption.className = "moment-caption";
      caption.textContent = photo.caption || "";

      btn.append(frame, caption);
      btn.addEventListener("click", () => openLightbox(photo));
      galleryFrag.appendChild(btn);
    });
    momentsGrid.appendChild(galleryFrag);
  }

  /* ------------------------------------------------------------------------
     2. Render Event Cards from Config
     ------------------------------------------------------------------------ */
  const eventsGrid = document.getElementById("events-grid");
  if (eventsGrid && Array.isArray(cfg.events)) {
    const fragment = document.createDocumentFragment();

    cfg.events.forEach((ev, index) => {
      const card = document.createElement("article");
      card.className = `event-card event-card--${ev.theme || "wedding"} reveal`;
      card.style.transitionDelay = `${index * 90}ms`;

      if (ev.image) {
        const media = document.createElement("div");
        media.className = "event-media";
        const img = document.createElement("img");
        img.src = ev.image;
        img.alt = ev.imageAlt || ev.title;
        img.loading = "lazy";
        media.appendChild(img);
        card.appendChild(media);
      }

      const body = document.createElement("div");
      body.className = "event-body";

      const badge = document.createElement("span");
      badge.className = "event-badge";
      badge.textContent = `Day 0${index + 1}`;

      const title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = ev.title;

      const subtitle = document.createElement("p");
      subtitle.className = "event-subtitle";
      subtitle.textContent = ev.subtitle;

      const desc = document.createElement("p");
      desc.className = "event-desc";
      desc.textContent = ev.description;

      const metaList = document.createElement("ul");
      metaList.className = "event-meta";

      const metaRows = [
        ["Date", ev.dateDisplay],
        ["Time", ev.timeDisplay],
        ["Venue", ev.venue],
        ["Attire", ev.dressCode]
      ];

      metaRows.forEach(([label, value]) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = label;
        const strong = document.createElement("strong");
        strong.textContent = value;
        li.append(span, strong);
        metaList.appendChild(li);
      });

      const footer = document.createElement("div");
      footer.className = "event-card__footer";

      const calBtn = document.createElement("button");
      calBtn.type = "button";
      calBtn.className = "btn btn--secondary event-cal-btn";
      calBtn.textContent = "Add to Calendar";
      calBtn.addEventListener("click", () => downloadICS([ev], `${ev.id}-invitation.ics`));

      footer.appendChild(calBtn);
      body.append(badge, title, subtitle, desc, metaList, footer);
      card.appendChild(body);
      fragment.appendChild(card);
    });

    eventsGrid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     3. Gentle Web Audio Ambient Chimes (Zero External Audio Dependencies)
     ------------------------------------------------------------------------ */
  const musicBtn = document.getElementById("music-toggle");
  const musicLabel = musicBtn ? musicBtn.querySelector(".music-label") : null;
  let audioCtx = null;
  let musicTimer = null;
  let isMusicPlaying = false;

  // Raga Bhupali inspired pentatonic frequencies (C4, D4, E4, G4, A4, C5, D5, E5)
  const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  let noteStep = 0;

  function playSoftNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1150, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 2.5);
  }

  function updateMusicButton(playing) {
    if (!musicBtn || !musicLabel) return;
    musicBtn.classList.toggle("is-playing", playing);
    musicBtn.setAttribute("aria-pressed", String(playing));
    musicLabel.textContent = playing ? "Music On" : "Music Off";
  }

  function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    if (isMusicPlaying) return;

    isMusicPlaying = true;
    updateMusicButton(true);

    const sequence = [0, 2, 4, 5, 4, 3, 2, 1];
    const trigger = () => {
      if (!isMusicPlaying) return;
      const idx = sequence[noteStep % sequence.length];
      playSoftNote(notes[idx]);
      noteStep += 1;
    };

    trigger();
    musicTimer = window.setInterval(trigger, 1400);
  }

  function stopMusic() {
    isMusicPlaying = false;
    updateMusicButton(false);
    if (musicTimer) {
      window.clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  if (musicBtn) {
    musicBtn.addEventListener("click", () => {
      if (isMusicPlaying) {
        stopMusic();
      } else {
        startMusic();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Curtain & Wax-Seal Entrance Reveal
     ------------------------------------------------------------------------ */
  const curtainGate = document.getElementById("curtain-gate");
  const openBtn = document.getElementById("open-invite-btn");
  const openCta = document.getElementById("open-invite-cta");

  function openInvitation() {
    if (!curtainGate || curtainGate.classList.contains("is-opening")) return;
    curtainGate.classList.add("is-opening");
    document.body.classList.remove("is-locked");

    // Start soft ambient music gently on user click
    startMusic();

    window.setTimeout(() => {
      curtainGate.classList.add("is-hidden");
      curtainGate.setAttribute("aria-hidden", "true");
    }, 950);
  }

  if (openBtn) openBtn.addEventListener("click", openInvitation);
  if (openCta) openCta.addEventListener("click", openInvitation);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && curtainGate && !curtainGate.classList.contains("is-hidden")) {
      openInvitation();
    }
  });

  /* ------------------------------------------------------------------------
     5. Live Wedding Countdown
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");
  const cdStatus = document.getElementById("countdown-status");
  const targetTime = new Date(cfg.weddingIsoDate).getTime();

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    if (Number.isNaN(targetTime)) return;
    const diff = targetTime - Date.now();

    if (diff <= 0) {
      if (cdDays) cdDays.textContent = "00";
      if (cdHours) cdHours.textContent = "00";
      if (cdMinutes) cdMinutes.textContent = "00";
      if (cdSeconds) cdSeconds.textContent = "00";
      if (cdStatus) {
        cdStatus.textContent = "The auspicious celebrations are here!";
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (cdDays) cdDays.textContent = String(days).padStart(2, "0");
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     6. .ics Calendar Download
     ------------------------------------------------------------------------ */
  function toIcsUtc(isoString) {
    const d = new Date(isoString);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function escapeIcsText(str) {
    return String(str)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");
  }

  function downloadICS(eventsList, filename) {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ShivdharBisakhaWedding//EN",
      "CALSCALE:GREGORIAN"
    ];

    eventsList.forEach((ev) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${ev.id}-${toIcsUtc(ev.isoStart)}@wedding-invite`,
        `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
        `DTSTART:${toIcsUtc(ev.isoStart)}`,
        `DTEND:${toIcsUtc(ev.isoEnd)}`,
        `SUMMARY:${escapeIcsText(`${ev.title} — ${cfg.couple.bride} & ${cfg.couple.groom}`)}`,
        `LOCATION:${escapeIcsText(`${ev.venue}, ${cfg.venue.name}`)}`,
        `DESCRIPTION:${escapeIcsText(`${ev.description} Dress code: ${ev.dressCode}`)}`,
        "END:VEVENT"
      );
    });

    lines.push("END:VCALENDAR");

    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const saveAllBtn = document.getElementById("save-all-calendar");
  if (saveAllBtn && Array.isArray(cfg.events)) {
    saveAllBtn.addEventListener("click", () => {
      downloadICS(cfg.events, "Shivdhar-Bisakha-Wedding.ics");
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     8. Subtle Floating Marigold & Gold Petals Canvas
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("petals-canvas");

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const petalColors = [
      "rgba(228, 193, 102, 0.35)",
      "rgba(217, 138, 18, 0.25)",
      "rgba(155, 29, 53, 0.18)"
    ];
    let width = 0;
    let height = 0;
    let petals = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createPetal() {
      return {
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: 4 + Math.random() * 6,
        speedY: 0.45 + Math.random() * 0.75,
        speedX: -0.35 + Math.random() * 0.7,
        angle: Math.random() * Math.PI * 2,
        spin: -0.015 + Math.random() * 0.03,
        color: petalColors[Math.floor(Math.random() * petalColors.length)]
      };
    }

    function initPetals() {
      resize();
      const count = Math.min(26, Math.max(12, Math.floor(width / 55)));
      petals = Array.from({ length: count }, createPetal).map((p) => ({
        ...p,
        y: Math.random() * height
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.012) * 0.25;
        p.angle += p.spin;

        if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    initPetals();
    tick();
  }
})();
