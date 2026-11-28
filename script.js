/* Pure Vanilla JavaScript — Zero Build Step Required */

const PROJECTS = {
  nova: {
    kicker: "01 · Offline AI OS · Nova Edu v3.0",
    title: "Nova Edu — Offline Neural Campus OS (FBISE Grades 9–12)",
    image: "src/assets/images/nova-campus.png",
    alt: "Nova Edu Bookshelf showing 14 ingested FBISE curriculum textbooks and TOS paper generator",
    gallery: [
      {
        src: "src/assets/images/nova-campus.png",
        label: "CAMPUS BOOKSHELF (14 BOOKS)",
        alt: "Nova Edu Bookshelf showing 14 ingested FBISE curriculum textbooks",
      },
      {
        src: "src/assets/images/nova-real.png",
        label: "NEURAL CORE (LOCAL OLLAMA)",
        alt: "Nova AI Assistant interface running local Gemma 3, Mistral, and DeepSeek models offline",
      },
      {
        src: "src/assets/images/nova-fbise.png",
        label: "FBISE CURRICULUM INGESTION",
        alt: "Automated FBISE SLO curriculum and model paper ingestion pipeline",
      },
    ],
    problem:
      "Students and schools in low-connectivity environments lack private, zero-cost AI tutoring aligned to the official FBISE Grades 9–12 curriculum.",
    architecture:
      "Built an offline-first Next.js + Ollama workspace suite (Student Studio, Teacher TOS Exam Generator, Admin Command, and Neural Core) portable on standard laptops and USB drives.",
    result:
      "Delivered zero-recurring-cost AI exam generation, Socratic tutoring, and local RAG inference with zero external cloud calls.",
    link: "https://github.com/lightyagami5100",
    linkLabel: "VIEW ON GITHUB",
  },
  overwatch: {
    kicker: "02 · Tactical OSINT · Overwatch v3.2",
    title: "Overwatch — Tactical OSINT & Entity Correlation Platform",
    image: "src/assets/images/overwatch-real.png",
    alt: "Overwatch v3.2 Tactical OSINT Command Center showing Entity Correlation Graph and SHA-256 Evidence Vault",
    gallery: [
      {
        src: "src/assets/images/overwatch-real.png",
        label: "FAST PORT SCAN & GRAPH",
        alt: "Overwatch Fast Port Scan execution logs and 3D Entity Correlation Graph",
      },
      {
        src: "src/assets/images/overwatch-subfinder.png",
        label: "SUBFINDER DOMAIN GRAPH",
        alt: "Overwatch passive subdomain correlation graph for target domain reconnaissance",
      },
      {
        src: "src/assets/images/overwatch-sherlock.png",
        label: "SHERLOCK SOCIAL OSINT",
        alt: "Overwatch Sherlock social username graph and Entity Inspector",
      },
    ],
    problem:
      "Security analysts lose hours stitching disconnected CLI recon outputs and raw text logs to uncover target infrastructure relationships.",
    architecture:
      "Engineered a FastAPI + SQLAlchemy async backend with SSE execution streams, spaCy NER entity resolution, SHA-256 evidence hashing, and a Next.js + Three.js WebGL 3D force-directed graph.",
    result:
      "Unified multi-tool reconnaissance, NLP threat extraction, and real-time 3D entity pivoting inside a single investigative command center.",
    link: "https://github.com/lightyagami5100",
    linkLabel: "VIEW ON GITHUB",
  },
  flux: {
    kicker: "03 · Alibaba Cloud Hackathon ’26 · Grand Finalist",
    title: "Flux — Autonomous Road Intelligence Platform",
    image: "src/assets/images/flux-real.jpg",
    alt: "Flux halftone optical emblem and road intelligence visual identity",
    gallery: [
      {
        src: "src/assets/images/flux-real.jpg",
        label: "OPTICAL EMBLEM",
        alt: "Flux halftone optical emblem and road intelligence visual identity",
      },
      {
        src: "src/assets/images/flux-pothole.jpg",
        label: "EDGE CV HAZARD TARGET",
        alt: "Road surface defect target used in automated pothole perception pipeline",
      },
      {
        src: "src/assets/images/project_flux_ai_1795852442126.jpg",
        label: "ASYNC STREAM PIPELINE",
        alt: "Modular FastAPI, Redis Streams, and PostGIS architecture schematic",
      },
    ],
    problem:
      "Municipalities rely on costly survey trucks to find potholes, creating blind spots and duplicate citizen repair tickets.",
    architecture:
      "Built an Expo 10 Hz IMU (2.0g trigger) edge app, chunked FastAPI ingest, Redis Streams CV worker, and PostGIS 10-meter Haversine Great-Circle deduplication feeding an SSE dispatch dashboard.",
    result:
      "Advanced to Grand Finalist at Alibaba Cloud AI Hackathon Pakistan 2026 in Islamabad, backed by 115 passing automated tests.",
    link: "https://github.com/lightyagami5100?tab=repositories",
    linkLabel: "VIEW PROJECT",
  },
  jezero: {
    kicker: "04 · NASA Space Apps ’26 · Team Stella",
    title: "ARES-OCTANT — Jezero Crater Martian EVA & 3D Telemetry",
    image: "src/assets/images/ares-real.png",
    alt: "ARES-OCTANT 3D Martian Jezero Crater traverse telemetry and expedition HUD",
    gallery: [
      {
        src: "src/assets/images/ares-real.png",
        label: "3D TRAVERSE & SLOPE HUD",
        alt: "ARES-OCTANT 3D Martian Jezero Crater traverse telemetry and expedition HUD",
      },
      {
        src: "src/assets/images/ares4-real.png",
        label: "LANDING SITES & ROVER PATH",
        alt: "Jezero Western Delta landing sites and rover path elevation profile",
      },
      {
        src: "src/assets/images/ares6-real.png",
        label: "MEDA WEATHER & DUST DEVILS",
        alt: "NASA MEDA atmospheric suite tracking dust devil vortices and diurnal temperature",
      },
    ],
    problem:
      "2D orbital maps conceal Martian crater slope hazards and sand traps, while 4–22 minute light-time delays require autonomous EVA traverse safety.",
    architecture:
      "Built a Three.js / WebGL 3D MOLA & HiRISE terrain engine with multi-spectral GLSL hazard layers, Console / Field Slate / Helmet AR HUD modes, and PLSS walkback safety limits.",
    result:
      "Shipped a live NASA-STD-3001 compliant 3D planetary navigation platform deployed on Vercel within the Space Apps ’26 sprint.",
    link: "https://nasa-team-stella-martian-map.vercel.app/",
    linkLabel: "OPEN LIVE DEPLOYMENT",
  },
};

const PROJECT_ORDER = Object.keys(PROJECTS);

function validateContactForm(fields) {
  const name = String(fields && fields.name ? fields.name : "").trim();
  const email = String(fields && fields.email ? fields.email : "").trim();
  const message = String(fields && fields.message ? fields.message : "").trim();
  const errors = {};

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Please enter at least 2 characters for your name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please include a short message about your project or inquiry.";
  } else if (message.length < 10) {
    errors.message = "Please add a bit more detail (at least 10 characters).";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    values: { name, email, message },
    errors,
  };
}

function buildMailtoHref(recipient, values) {
  const subject = `Portfolio Inquiry from ${values.name}`;
  const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

function computeScrollProgress(scrollY, docHeight, viewportHeight) {
  const maxScroll = Math.max(1, docHeight - viewportHeight);
  return clamp(scrollY / maxScroll, 0, 1);
}

function computeBioRevealCount(rectTop, viewportHeight, totalWords) {
  if (!totalWords || totalWords <= 0) return 0;
  const startY = viewportHeight * 0.9;
  const endY = viewportHeight * 0.34;
  const raw = (startY - rectTop) / Math.max(1, startY - endY);
  const progress = clamp(raw, 0.14, 1);
  return Math.max(1, Math.round(progress * totalWords));
}

function computeParallaxOffset(elementTop, viewportHeight, elementHeight, range) {
  const maxRange = Math.abs(range || 14);
  const safeHeight = Math.max(1, viewportHeight + (elementHeight || 0));
  const normalized = (viewportHeight - elementTop) / safeHeight;
  const centered = clamp(normalized, 0, 1) * 2 - 1;
  return centered * maxRange;
}

function computeMarqueeStep(baseSpeed, scrollVelocity, direction, dtSeconds) {
  const dir = direction < 0 ? -1 : 1;
  const velocityBoost = Math.min(240, Math.abs(scrollVelocity || 0) * 0.38);
  return dir * ((baseSpeed || 42) + velocityBoost) * clamp(dtSeconds || 0.016, 0.001, 0.05);
}

function getAdjacentProjectId(currentId, delta) {
  const idx = PROJECT_ORDER.indexOf(currentId);
  if (idx === -1) return PROJECT_ORDER[0];
  const step = delta < 0 ? -1 : 1;
  const nextIdx = (idx + step + PROJECT_ORDER.length) % PROJECT_ORDER.length;
  return PROJECT_ORDER[nextIdx];
}

function createInkPlume(x, y, options) {
  const opts = options || {};
  const tones = [
    { r: 15, g: 15, b: 18 },
    { r: 45, g: 45, b: 52 },
    { r: 110, g: 110, b: 118 },
  ];
  const tone = opts.tone || tones[Math.floor((opts.seed || 0) % tones.length)];
  const maxRadius = opts.maxRadius || 150;
  return {
    x,
    y,
    vx: opts.vx || 0,
    vy: opts.vy || 0,
    radius: opts.radius || maxRadius * 0.32,
    maxRadius,
    alpha: opts.alpha !== undefined ? opts.alpha : 0.18,
    baseAlpha: opts.alpha !== undefined ? opts.alpha : 0.18,
    ambient: Boolean(opts.ambient),
    age: 0,
    life: opts.life || 240,
    tone,
  };
}

function stepInkPlumes(plumes, pointer, bounds) {
  const width = bounds.width || 1200;
  const height = bounds.height || 640;
  const next = [];

  for (let i = 0; i < plumes.length; i += 1) {
    const p = Object.assign({}, plumes[i]);
    p.age += 1;

    if (pointer && pointer.active) {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      const influenceRadius = p.maxRadius * 1.45;
      if (dist > 0.5 && dist < influenceRadius) {
        const strength = (1 - dist / influenceRadius) * 0.42;
        p.vx += (pointer.vx || 0) * strength * 0.28 + (dx / dist) * strength * 0.35;
        p.vy += (pointer.vy || 0) * strength * 0.28 + (dy / dist) * strength * 0.35;
      }
    }

    p.vx *= 0.965;
    p.vy *= 0.965;
    p.x += p.vx;
    p.y += p.vy;

    if (p.ambient) {
      p.x += Math.sin(p.age * 0.008 + i) * 0.16;
      p.y += Math.cos(p.age * 0.007 + i * 1.3) * 0.12;
      if (p.radius < p.maxRadius) {
        p.radius += (p.maxRadius - p.radius) * 0.04;
      }
      if (p.x < -p.maxRadius) p.x = width + p.maxRadius * 0.5;
      if (p.x > width + p.maxRadius) p.x = -p.maxRadius * 0.5;
      if (p.y < -p.maxRadius) p.y = height + p.maxRadius * 0.5;
      if (p.y > height + p.maxRadius) p.y = -p.maxRadius * 0.5;
      next.push(p);
    } else {
      p.radius += (p.maxRadius - p.radius) * 0.055;
      const progress = p.age / p.life;
      p.alpha = p.baseAlpha * Math.max(0, 1 - progress * progress);
      if (p.age < p.life && p.alpha > 0.004) {
        next.push(p);
      }
    }
  }

  return next;
}

async function copyTextToClipboard(text) {
  if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_err) {
      // Fallback
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (_err) {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}

function createGravitationalLensRenderer(canvas) {
  let gl = null;
  try {
    gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
  } catch (_err) {
    gl = null;
  }
  if (!gl) return null;

  const vertSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fragSrc = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_pointer;
    uniform float u_scroll;
    uniform float u_void;
    uniform vec4 u_drops[10];

    float hash(vec2 p) {
      p = fract(p * vec2(127.1, 311.7));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      for (int i = 0; i < 4; i++) {
        v += amp * noise(p);
        p *= 2.02;
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
      vec2 ptrOffset = (u_pointer - 0.5) * 0.075;
      vec2 st = (v_uv - 0.5) * aspect - ptrOffset * aspect;

      float dist = length(st);
      float angle = atan(st.y, st.x);

      float horizon = mix(0.088, 0.062, clamp(u_scroll, 0.0, 1.0));
      float coreMask = smoothstep(horizon + 0.007, horizon - 0.004, dist);

      // Orbiting accretion filaments + crisp secondary telemetry ring
      float swirl = angle + (0.3 / max(dist, 0.06)) - u_time * 0.28;
      vec2 polar = vec2(cos(swirl), sin(swirl)) * (dist * 4.4) + vec2(u_time * 0.14);
      float rings = fbm(polar * 1.45);

      float photonRing = exp(-pow((dist - (horizon + 0.018)) / 0.019, 2.0));
      float outerOrbit = smoothstep(0.0045, 0.0, abs(dist - (horizon + 0.056 + sin(angle * 3.0 + u_time) * 0.004)));
      float outerHalo = exp(-pow((dist - (horizon + 0.068)) / 0.072, 2.0)) * (0.4 + rings * 0.6);

      float pulse = 0.0;
      for (int i = 0; i < 10; i++) {
        vec4 d = u_drops[i];
        if (d.z > 0.0) {
          vec2 dPos = (d.xy - 0.5) * aspect;
          float dd = length((v_uv - 0.5) * aspect - dPos);
          float ring = smoothstep(0.025, 0.0, abs(dd - d.w * 0.65));
          pulse += ring * d.z * 0.6;
        }
      }

      vec3 paperInk = vec3(0.04, 0.04, 0.06);
      vec3 paperHalo = vec3(0.14, 0.14, 0.18);
      vec3 voidCore = vec3(0.01, 0.01, 0.02);
      vec3 voidGlow = vec3(0.95, 0.95, 0.99);

      float haloAlpha = clamp(photonRing * 0.45 + outerHalo * 0.28 + outerOrbit * 0.22 + pulse, 0.0, 0.88);
      float totalAlpha = clamp(max(coreMask * 0.95, haloAlpha), 0.0, 0.97);

      vec3 paperCol = mix(paperHalo, paperInk, smoothstep(0.15, 0.9, coreMask + photonRing * 0.4));
      vec3 voidCol = mix(voidGlow, voidCore, coreMask);
      vec3 finalCol = mix(paperCol, voidCol, u_void);

      gl_FragColor = vec4(finalCol * totalAlpha, totalAlpha);
    }
  `;

  const compile = (type, src) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, "a_pos");
  const uRes = gl.getUniformLocation(program, "u_resolution");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uPointer = gl.getUniformLocation(program, "u_pointer");
  const uScroll = gl.getUniformLocation(program, "u_scroll");
  const uVoid = gl.getUniformLocation(program, "u_void");
  const uDrops = gl.getUniformLocation(program, "u_drops");

  return {
    render(state) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(uRes, state.width, state.height);
      gl.uniform1f(uTime, state.time);
      gl.uniform2f(uPointer, state.nx, state.ny);
      gl.uniform1f(uScroll, state.scrollRatio);
      gl.uniform1f(uVoid, state.isVoid ? 1.0 : 0.0);

      const dropsFlat = new Float32Array(40);
      for (let i = 0; i < 10; i += 1) {
        const drop = state.drops[i];
        if (drop) {
          dropsFlat[i * 4 + 0] = drop.nx;
          dropsFlat[i * 4 + 1] = drop.ny;
          dropsFlat[i * 4 + 2] = drop.strength;
          dropsFlat[i * 4 + 3] = drop.radiusNorm;
        }
      }
      gl.uniform4fv(uDrops, dropsFlat);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    },
  };
}

function initOpeningFocus(prefersReduced) {
  const curtain = document.getElementById("opening-curtain");
  const statement = document.getElementById("opening-statement");
  const needle = document.getElementById("ruler-needle");
  const readout = document.getElementById("opening-focus-readout");
  const status = document.getElementById("opening-status");
  const skipBtn = document.getElementById("opening-skip");

  if (!curtain) return;
  if (prefersReduced) {
    curtain.remove();
    return;
  }

  let closed = false;
  const finish = () => {
    if (closed) return;
    closed = true;
    curtain.classList.add("is-leaving");
    window.setTimeout(() => {
      if (curtain.parentNode) curtain.parentNode.removeChild(curtain);
    }, 600);
  };

  if (skipBtn) skipBtn.addEventListener("click", finish);
  const onEsc = (e) => {
    if (e.key === "Escape") {
      finish();
      document.removeEventListener("keydown", onEsc);
    }
  };
  document.addEventListener("keydown", onEsc);

  const start = performance.now();
  const duration = 1100;
  const distances = ["0.30 M", "0.45 M", "0.70 M", "1.11 M", "2.00 M", "5.00 M", "LOCKED ∞"];

  const step = (now) => {
    if (closed) return;
    const t = clamp((now - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    if (statement) statement.style.setProperty("--focus-blur", `${((1 - eased) * 9.5).toFixed(2)}px`);
    if (needle) needle.style.setProperty("--needle-pos", `${(8 + eased * 88).toFixed(1)}%`);
    if (readout) {
      const idx = Math.min(distances.length - 1, Math.floor(eased * distances.length));
      readout.textContent = idx === distances.length - 1 ? distances[idx] : `CALIBRATING ${distances[idx]}`;
    }
    if (status && t > 0.72) status.textContent = "SYSTEMS READY";
    if (t < 1) {
      window.requestAnimationFrame(step);
    } else {
      window.setTimeout(finish, 160);
    }
  };
  window.requestAnimationFrame(step);
}

function initPortfolio() {
  if (typeof document === "undefined") {
    return;
  }

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initOpeningFocus(prefersReduced);

  // 1. World (Paper <-> Void) & Mount (Unframed <-> Framed) Controls
  const htmlEl = document.documentElement;
  const worldToggle = document.getElementById("world-toggle");
  const worldLabel = document.getElementById("world-toggle-label");
  const frameToggle = document.getElementById("frame-toggle");
  const themeColorMeta = document.getElementById("theme-color-meta");

  const applyWorld = (world) => {
    const next = world === "void" ? "void" : "paper";
    htmlEl.setAttribute("data-world", next);
    if (worldToggle) worldToggle.setAttribute("aria-pressed", String(next === "void"));
    if (worldLabel) worldLabel.textContent = next === "void" ? "PAPER" : "VOID";
    if (themeColorMeta) themeColorMeta.content = next === "void" ? "#020205" : "#ffffff";
    try {
      localStorage.setItem("gilani:world", next);
    } catch (_err) {
      // Ignore
    }
  };

  const applyMount = (mount) => {
    const next = mount === "framed" ? "framed" : "unframed";
    htmlEl.setAttribute("data-mount", next);
    if (frameToggle) frameToggle.setAttribute("aria-pressed", String(next === "framed"));
    try {
      sessionStorage.setItem("gilani:mount", next);
    } catch (_err) {
      // Ignore
    }
  };

  try {
    const savedWorld = localStorage.getItem("gilani:world");
    if (savedWorld === "void" || savedWorld === "paper") applyWorld(savedWorld);
    const savedMount = sessionStorage.getItem("gilani:mount");
    if (savedMount === "framed" || savedMount === "unframed") applyMount(savedMount);
  } catch (_err) {
    // Ignore
  }

  if (worldToggle) {
    worldToggle.addEventListener("click", () => {
      applyWorld(htmlEl.getAttribute("data-world") === "void" ? "paper" : "void");
    });
  }

  if (frameToggle) {
    frameToggle.addEventListener("click", () => {
      applyMount(htmlEl.getAttribute("data-mount") === "framed" ? "unframed" : "framed");
    });
  }

  // 2. Sector Map Modal
  const sectorMapTrigger = document.getElementById("sector-map-trigger");
  const sectorMapModal = document.getElementById("sector-map-modal");
  const sectorMapClose = document.getElementById("sector-map-close");

  const closeSectorMap = () => {
    if (!sectorMapModal || sectorMapModal.hidden) return;
    sectorMapModal.hidden = true;
    document.body.style.overflow = "";
    if (sectorMapTrigger) {
      sectorMapTrigger.setAttribute("aria-expanded", "false");
      sectorMapTrigger.focus();
    }
  };

  if (sectorMapTrigger && sectorMapModal) {
    sectorMapTrigger.addEventListener("click", () => {
      sectorMapModal.hidden = false;
      sectorMapTrigger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (sectorMapClose) sectorMapClose.focus();
    });
  }
  if (sectorMapClose) sectorMapClose.addEventListener("click", closeSectorMap);
  if (sectorMapModal) {
    sectorMapModal.addEventListener("click", (event) => {
      if (event.target === sectorMapModal) closeSectorMap();
    });
    sectorMapModal.querySelectorAll("[data-sector-jump]").forEach((link) => {
      link.addEventListener("click", () => closeSectorMap());
    });
  }

  // 3. Multi-Frame Specimen Card Reel (Dots + Hover Scrub + 3D Tilt)
  document.querySelectorAll("[data-specimen-project]").forEach((specimenEl) => {
    const projectId = specimenEl.getAttribute("data-specimen-project");
    const project = PROJECTS[projectId];
    if (!project || !project.gallery || project.gallery.length === 0) return;

    const img = specimenEl.querySelector(".specimen-figure img");
    const caption = specimenEl.querySelector("[data-specimen-caption]");
    const dots = Array.from(specimenEl.querySelectorAll(".s-dot"));
    const trigger = specimenEl.querySelector(".specimen-trigger");
    let currentIdx = 0;

    const setFrame = (idx) => {
      const clampedIdx = clamp(idx, 0, project.gallery.length - 1);
      if (clampedIdx === currentIdx && img && img.getAttribute("src") === project.gallery[clampedIdx].src) {
        return;
      }
      currentIdx = clampedIdx;
      const frame = project.gallery[clampedIdx];
      if (img) {
        img.src = frame.src;
        img.alt = frame.alt;
      }
      if (caption) {
        caption.textContent = `${String(clampedIdx + 1).padStart(2, "0")}/${String(project.gallery.length).padStart(2, "0")} · ${frame.label}`;
      }
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === clampedIdx));
    };

    dots.forEach((dot, i) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        setFrame(i);
      });
    });

    if (trigger) {
      trigger.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const rect = trigger.getBoundingClientRect();
        const px = clamp((event.clientX - rect.left) / Math.max(rect.width, 1), 0, 0.999);
        const frameIdx = Math.floor(px * project.gallery.length);
        setFrame(frameIdx);
      });
    }
  });

  // 4. Specimen Preview Lightbox Modal (with Multi-Frame Filmstrip + Arrows)
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");
  const modalCounter = document.getElementById("modal-counter");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalImage = document.getElementById("modal-image");
  const modalFilmstrip = document.getElementById("modal-filmstrip");
  const modalResult = document.getElementById("modal-result");
  const modalSpecs = document.getElementById("modal-specs");
  const modalLink = document.getElementById("modal-link");
  const modalLinkLabel = document.getElementById("modal-link-label");
  let lastTrigger = null;
  let activeProjectId = PROJECT_ORDER[0];

  const renderModalFrame = (project, frameIdx) => {
    const frames = project.gallery && project.gallery.length > 0 ? project.gallery : [{ src: project.image, alt: project.alt, label: "SPECIMEN" }];
    const frame = frames[clamp(frameIdx, 0, frames.length - 1)];
    if (modalImage) {
      modalImage.src = frame.src;
      modalImage.alt = frame.alt;
    }
    if (modalFilmstrip) {
      modalFilmstrip.querySelectorAll(".filmstrip-btn").forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === frameIdx);
      });
    }
  };

  const renderModalProject = (projectId) => {
    const project = PROJECTS[projectId];
    if (!project) return;
    activeProjectId = projectId;
    const index = PROJECT_ORDER.indexOf(projectId);
    if (modalCounter && index !== -1) {
      modalCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(PROJECT_ORDER.length).padStart(2, "0")}`;
    }
    if (modalKicker) modalKicker.textContent = project.kicker;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalResult) modalResult.textContent = project.result;

    if (modalFilmstrip) {
      modalFilmstrip.innerHTML = "";
      const frames = project.gallery || [];
      frames.forEach((f, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filmstrip-btn${idx === 0 ? " is-active" : ""}`;
        btn.textContent = `${String(idx + 1).padStart(2, "0")} · ${f.label}`;
        btn.addEventListener("click", () => renderModalFrame(project, idx));
        modalFilmstrip.appendChild(btn);
      });
    }
    renderModalFrame(project, 0);

    if (modalSpecs) {
      modalSpecs.innerHTML = "";
      [
        ["PROBLEM", project.problem],
        ["ARCHITECTURE", project.architecture],
      ].forEach(([term, desc]) => {
        const wrap = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = term;
        const dd = document.createElement("dd");
        dd.textContent = desc;
        wrap.appendChild(dt);
        wrap.appendChild(dd);
        modalSpecs.appendChild(wrap);
      });
    }
    if (modalLink) modalLink.href = project.link;
    if (modalLinkLabel) modalLinkLabel.textContent = project.linkLabel;
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  };

  const openModal = (projectId, trigger) => {
    if (!PROJECTS[projectId] || !modal) return;
    lastTrigger = trigger || null;
    renderModalProject(projectId);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  };

  document.querySelectorAll("[data-preview-project]").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.getAttribute("data-preview-project"), button);
    });
  });

  if (modalPrev) modalPrev.addEventListener("click", () => renderModalProject(getAdjacentProjectId(activeProjectId, -1)));
  if (modalNext) modalNext.addEventListener("click", () => renderModalProject(getAdjacentProjectId(activeProjectId, 1)));
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      closeSectorMap();
    } else if (modal && !modal.hidden) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderModalProject(getAdjacentProjectId(activeProjectId, -1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderModalProject(getAdjacentProjectId(activeProjectId, 1));
      }
    }
  });

  // 5. Interactive Practice 8x8 Matrix & Cell Inspector
  const matrix = document.getElementById("checkerboard-matrix");
  const matrixReadout = document.getElementById("matrix-readout");
  const defaultMatrixNote = "INSTRUMENT MATRIX · HOVER A CELL OR DISCIPLINE TO INSPECT";
  if (matrix) {
    const cells = Array.from(matrix.querySelectorAll(".cb-cell"));
    const highlightCat = (cat, labelText) => {
      if (!cat) {
        matrix.classList.remove("is-filtering");
        cells.forEach((c) => c.classList.remove("is-highlighted"));
        if (matrixReadout) matrixReadout.textContent = defaultMatrixNote;
        return;
      }
      matrix.classList.add("is-filtering");
      cells.forEach((c) => c.classList.toggle("is-highlighted", c.getAttribute("data-cat") === cat));
      if (matrixReadout && labelText) matrixReadout.textContent = labelText;
    };

    document.querySelectorAll(".discipline-card[data-discipline]").forEach((card) => {
      const cat = card.getAttribute("data-discipline");
      const title = card.querySelector(".disc-title")?.textContent || "";
      card.addEventListener("pointerenter", () => highlightCat(cat, `DISCIPLINE: ${title}`));
      card.addEventListener("focus", () => highlightCat(cat, `DISCIPLINE: ${title}`));
      card.addEventListener("pointerleave", () => highlightCat(null));
      card.addEventListener("blur", () => highlightCat(null));
    });

    cells.forEach((cell) => {
      const note = cell.getAttribute("data-note");
      const name = (cell.textContent || "").trim();
      cell.addEventListener("pointerenter", () => {
        if (matrixReadout && note) matrixReadout.textContent = `${name} — ${note}`;
      });
      cell.addEventListener("pointerleave", () => {
        if (matrixReadout && !matrix.classList.contains("is-filtering")) {
          matrixReadout.textContent = defaultMatrixNote;
        }
      });
    });
  }

  // 6. Copy Email, Expandable Note Form, Validation
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");
  let copyResetTimer = null;

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "abdulrahmang5100@gmail.com";
      const ok = await copyTextToClipboard(email);
      if (copyResetTimer) window.clearTimeout(copyResetTimer);

      if (ok) {
        copyBtn.textContent = "COPIED ✓";
        if (copyStatus) copyStatus.textContent = `${email} copied to clipboard.`;
      } else if (copyStatus) {
        copyStatus.textContent = `Reach out at ${email}.`;
      }

      copyResetTimer = window.setTimeout(() => {
        copyBtn.textContent = "COPY EMAIL";
        if (copyStatus) copyStatus.textContent = "";
      }, 2800);
    });
  }

  const toggleNoteBtn = document.getElementById("toggle-note-btn");
  const noteDrawer = document.getElementById("contact-note-drawer");
  if (toggleNoteBtn && noteDrawer) {
    toggleNoteBtn.addEventListener("click", () => {
      const open = noteDrawer.hidden;
      noteDrawer.hidden = !open;
      toggleNoteBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        const nameInput = document.getElementById("contact-name");
        if (nameInput) nameInput.focus();
      }
    });
  }

  const form = document.getElementById("contact-form");
  const confirmation = document.getElementById("form-confirmation");
  const confirmationSummary = document.getElementById("confirmation-summary");
  const confirmationMailto = document.getElementById("confirmation-mailto");
  const resetFormBtn = document.getElementById("reset-form-btn");

  if (form && confirmation) {
    const fieldInputs = {
      name: document.getElementById("contact-name"),
      email: document.getElementById("contact-email"),
      message: document.getElementById("contact-message"),
    };
    const fieldErrors = {
      name: document.getElementById("error-name"),
      email: document.getElementById("error-email"),
      message: document.getElementById("error-message"),
    };

    const renderFieldError = (key, message) => {
      const input = fieldInputs[key];
      const errorEl = fieldErrors[key];
      if (!input || !errorEl) return;
      if (message) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
        errorEl.hidden = false;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    };

    Object.keys(fieldInputs).forEach((key) => {
      const input = fieldInputs[key];
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          const res = validateContactForm({
            name: fieldInputs.name ? fieldInputs.name.value : "",
            email: fieldInputs.email ? fieldInputs.email.value : "",
            message: fieldInputs.message ? fieldInputs.message.value : "",
          });
          renderFieldError(key, res.errors[key] || "");
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = validateContactForm({
        name: fieldInputs.name ? fieldInputs.name.value : "",
        email: fieldInputs.email ? fieldInputs.email.value : "",
        message: fieldInputs.message ? fieldInputs.message.value : "",
      });
      renderFieldError("name", result.errors.name || "");
      renderFieldError("email", result.errors.email || "");
      renderFieldError("message", result.errors.message || "");

      if (!result.isValid) {
        const firstInvalid = ["name", "email", "message"].find((k) => result.errors[k]);
        if (firstInvalid && fieldInputs[firstInvalid]) fieldInputs[firstInvalid].focus();
        return;
      }

      const recipient =
        (copyBtn && copyBtn.getAttribute("data-email")) || "abdulrahmang5100@gmail.com";
      if (confirmationSummary) {
        confirmationSummary.textContent = `Thanks, ${result.values.name}. Your note is ready—open it directly in your email client below.`;
      }
      if (confirmationMailto) {
        confirmationMailto.href = buildMailtoHref(recipient, result.values);
      }
      form.hidden = true;
      confirmation.hidden = false;
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", () => {
        form.reset();
        renderFieldError("name", "");
        renderFieldError("email", "");
        renderFieldError("message", "");
        confirmation.hidden = true;
        form.hidden = false;
        if (fieldInputs.name) fieldInputs.name.focus();
      });
    }
  }

  // 7. Live Islamabad Local Time Clock
  const timeEl = document.getElementById("local-time-readout");
  if (timeEl) {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        timeEl.textContent = `LOCAL TIME · ISB ${fmt.format(new Date())}`;
      } catch (_err) {
        timeEl.textContent = "LOCAL TIME · ISB PKT";
      }
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  // 8. Scroll Choreography, Velocity Ticker, Count-Up, Spacetime Grid & Lens
  initMotionAndPhysics(prefersReduced);
}

function initMotionAndPhysics(prefersReduced) {
  const isFinePointer =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(pointer: fine)").matches;

  let motionEnabled = !prefersReduced;
  const motionToggle = document.getElementById("motion-toggle");
  const inkHint = document.getElementById("ink-hint");

  const revealItems = Array.from(document.querySelectorAll(".reveal-item"));
  const parallaxImgs = Array.from(document.querySelectorAll("[data-parallax-img='true']"));
  const kineticTiles = Array.from(document.querySelectorAll(".kinetic-tile"));
  const coreDomains = document.getElementById("core-domains");
  const mottoSection = document.getElementById("the-motto");
  let domainsCounted = false;

  const animateDomainCounts = () => {
    if (domainsCounted || !coreDomains) return;
    domainsCounted = true;
    const cells = Array.from(coreDomains.querySelectorAll("[data-target-pct]"));
    if (!motionEnabled) {
      cells.forEach((cell) => {
        const pct = cell.getAttribute("data-target-pct");
        const label = cell.querySelector("[data-pct-label]");
        if (label) label.textContent = `${pct}%`;
      });
      return;
    }
    const start = performance.now();
    const dur = 760;
    const tickCount = (now) => {
      const p = clamp((now - start) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      cells.forEach((cell) => {
        const target = Number(cell.getAttribute("data-target-pct") || 0);
        const label = cell.querySelector("[data-pct-label]");
        if (label) label.textContent = `${Math.round(target * eased)}%`;
      });
      if (p < 1) window.requestAnimationFrame(tickCount);
    };
    window.requestAnimationFrame(tickCount);
  };

  // Word-by-word ink reveal in Bio
  const bioEl = document.getElementById("about-bio");
  const bioFill = document.getElementById("bio-progress-fill");
  const bioWordSpans = [];
  if (bioEl && bioEl.getAttribute("data-ink-reveal") === "true") {
    const raw = (bioEl.textContent || "").trim().replace(/\s+/g, " ");
    const words = raw.split(" ");
    bioEl.textContent = "";
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "ink-word";
      span.textContent = word;
      bioEl.appendChild(span);
      if (index < words.length - 1) bioEl.appendChild(document.createTextNode(" "));
      bioWordSpans.push(span);
    });
    bioEl.classList.add("is-ink-ready");
  }

  const updateBioInkReveal = () => {
    if (!bioEl || bioWordSpans.length === 0) return;
    if (!motionEnabled) {
      bioWordSpans.forEach((s) => s.classList.add("is-lit"));
      if (bioFill) bioFill.style.transform = "scaleX(1)";
      return;
    }
    const rect = bioEl.getBoundingClientRect();
    const litCount = computeBioRevealCount(rect.top, window.innerHeight, bioWordSpans.length);
    for (let i = 0; i < bioWordSpans.length; i += 1) {
      bioWordSpans[i].classList.toggle("is-lit", i < litCount);
    }
    if (bioFill) bioFill.style.transform = `scaleX(${(litCount / bioWordSpans.length).toFixed(4)})`;
  };

  const applyMotionState = (enabled) => {
    motionEnabled = enabled;
    document.body.classList.toggle("motion-reduced", !enabled);
    document.body.classList.toggle("has-custom-cursor", Boolean(enabled && isFinePointer));
    if (motionToggle) motionToggle.setAttribute("aria-pressed", String(enabled));
    if (inkHint) {
      inkHint.textContent = enabled
        ? "Move to bend the field · Click to pulse telemetry"
        : "Motion paused · Toggle Motion to animate field";
    }
    if (!enabled) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      if (mottoSection) mottoSection.classList.add("is-motto-active");
      animateDomainCounts();
      parallaxImgs.forEach((img) => img.style.setProperty("--img-py", "0px"));
      kineticTiles.forEach((tile) => {
        tile.style.setProperty("--scroll-skew", "0deg");
        tile.style.setProperty("--tilt-x", "0deg");
        tile.style.setProperty("--tilt-y", "0deg");
      });
    }
    updateBioInkReveal();
  };

  if (motionEnabled) {
    document.documentElement.classList.add("js-reveal-enabled");
  }
  applyMotionState(motionEnabled);

  if ("IntersectionObserver" in window && motionEnabled) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const t = entry.target;
          if (t.classList.contains("reveal-item")) t.classList.add("is-visible");
          if (t === coreDomains) animateDomainCounts();
          if (t === mottoSection) mottoSection.classList.add("is-motto-active");
          obs.unobserve(t);
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 90px 0px" }
    );
    revealItems.forEach((item) => {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.96) {
        item.classList.add("is-visible");
        if (item === coreDomains) animateDomainCounts();
      } else {
        obs.observe(item);
      }
    });
    if (mottoSection) {
      if (mottoSection.getBoundingClientRect().top < window.innerHeight * 0.9) {
        mottoSection.classList.add("is-motto-active");
      } else {
        obs.observe(mottoSection);
      }
    }
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    if (mottoSection) mottoSection.classList.add("is-motto-active");
    animateDomainCounts();
  }

  // Spotlight & 3D Tilt Tracking
  document.querySelectorAll("[data-spotlight='true']").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (!motionEnabled) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
    });
  });

  document.querySelectorAll("[data-tilt='true']").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (!motionEnabled || event.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--tilt-x", `${((0.5 - py) * 3.4).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((px - 0.5) * 4.0).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });

  // Custom Crosshair Cursor
  const cursorEl = document.getElementById("ink-cursor");
  const cursorDot = cursorEl ? cursorEl.querySelector(".ink-cursor-dot") : null;
  const cursorRing = cursorEl ? cursorEl.querySelector(".ink-cursor-ring") : null;
  const cursorLabel = document.getElementById("ink-cursor-label");
  let pointerViewX = window.innerWidth * 0.5;
  let pointerViewY = window.innerHeight * 0.45;
  let pointerActive = false;

  if (cursorEl && cursorDot && cursorRing && isFinePointer) {
    let ringX = -100;
    let ringY = -100;
    let cursorRaf = null;
    let cursorVisible = false;

    const syncCursorContext = (target) => {
      const labelEl = target ? target.closest("[data-cursor]") : null;
      const interactive = target ? target.closest("a, button, input, textarea") : null;
      const stirZone = target ? target.closest("[data-cursor-zone='stir']") : null;
      const labelText = labelEl ? labelEl.getAttribute("data-cursor") : "";

      if (labelText && cursorLabel) {
        cursorLabel.textContent = labelText;
        cursorEl.classList.add("has-label");
      } else {
        cursorEl.classList.remove("has-label");
      }
      cursorEl.classList.toggle("is-pointer", Boolean(interactive));
      cursorEl.classList.toggle("is-zone-stir", Boolean(stirZone && !interactive && !labelText));
    };

    const renderCursor = () => {
      cursorDot.style.transform = `translate3d(${pointerViewX.toFixed(1)}px, ${pointerViewY.toFixed(1)}px, 0)`;
      const t = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      cursorRing.style.transform = t;
      if (cursorLabel) cursorLabel.style.transform = `${t} translate(-50%, 0)`;
    };

    const tickCursor = () => {
      cursorRaf = null;
      if (!motionEnabled || !cursorVisible) return;
      ringX = lerp(ringX, pointerViewX, 0.28);
      ringY = lerp(ringY, pointerViewY, 0.28);
      renderCursor();
      if (Math.abs(pointerViewX - ringX) > 0.2 || Math.abs(pointerViewY - ringY) > 0.2) {
        cursorRaf = window.requestAnimationFrame(tickCursor);
      }
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        pointerViewX = event.clientX;
        pointerViewY = event.clientY;
        pointerActive = true;
        if (!motionEnabled || event.pointerType !== "mouse") return;
        if (!cursorVisible) {
          ringX = pointerViewX;
          ringY = pointerViewY;
          cursorVisible = true;
          cursorEl.classList.add("is-active");
        }
        renderCursor();
        syncCursorContext(event.target instanceof Element ? event.target : null);
        if (!cursorRaf) cursorRaf = window.requestAnimationFrame(tickCursor);
      },
      { passive: true }
    );

    window.addEventListener(
      "scroll",
      () => {
        if (!motionEnabled || !cursorVisible) return;
        const under = document.elementFromPoint(pointerViewX, pointerViewY);
        syncCursorContext(under instanceof Element ? under : null);
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      pointerActive = false;
      cursorVisible = false;
      cursorEl.classList.remove("is-active", "has-label", "is-pointer", "is-zone-stir");
    });
  }

  // Spacetime Warped Dotted Grid Canvas
  const spaceCanvas = document.getElementById("spacetime-canvas");
  const spaceCtx = spaceCanvas && spaceCanvas.getContext ? spaceCanvas.getContext("2d") : null;
  let spaceW = 0;
  let spaceH = 0;

  const resizeSpaceCanvas = () => {
    if (!spaceCanvas || !spaceCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    spaceW = window.innerWidth;
    spaceH = window.innerHeight;
    spaceCanvas.width = Math.round(spaceW * dpr);
    spaceCanvas.height = Math.round(spaceH * dpr);
    spaceCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawSpacetimeGrid = (scrollY, timeSec) => {
    if (!spaceCtx || !spaceW || !spaceH) return;
    spaceCtx.clearRect(0, 0, spaceW, spaceH);

    const isVoid = document.documentElement.getAttribute("data-world") === "void";
    spaceCtx.fillStyle = isVoid ? "rgba(255, 255, 255, 0.34)" : "rgba(0, 0, 0, 0.32)";

    const cellSize = spaceW < 640 ? 64 : 88;
    const step = 11;
    const scrollPhase = (scrollY * 0.25) % cellSize;

    const wellX = spaceW * 0.56 + Math.sin(timeSec * 0.35) * 28;
    const wellY = spaceH * 0.48 + Math.cos(timeSec * 0.28) * 22;
    const ptrX = pointerActive ? pointerViewX : wellX;
    const ptrY = pointerActive ? pointerViewY : wellY;

    const warpPoint = (px, py) => {
      const dx = px - wellX;
      const dy = py - wellY;
      const d2 = dx * dx + dy * dy + 16000;
      const pull = motionEnabled ? 34000 / d2 : 12000 / d2;
      let outX = px - dx * pull * 0.18;
      let outY = py - dy * pull * 0.18;

      if (motionEnabled && pointerActive) {
        const pdx = px - ptrX;
        const pdy = py - ptrY;
        const pd2 = pdx * pdx + pdy * pdy + 11000;
        const pPull = 16000 / pd2;
        outX -= pdx * pPull * 0.14;
        outY -= pdy * pPull * 0.14;
      }
      return [outX, outY];
    };

    for (let gx = (spaceW % cellSize) * 0.5; gx <= spaceW; gx += cellSize) {
      for (let py = -scrollPhase; py <= spaceH + cellSize; py += step) {
        const [wx, wy] = warpPoint(gx, py);
        spaceCtx.fillRect(wx, wy, 1.35, 1.35);
      }
    }

    for (let gy = -scrollPhase; gy <= spaceH + cellSize; gy += cellSize) {
      for (let px = 0; px <= spaceW; px += step) {
        const [wx, wy] = warpPoint(px, gy);
        spaceCtx.fillRect(wx, wy, 1.35, 1.35);
      }
    }
  };

  // Gravitational Lensing Hero Canvas (WebGL + 2D Fallback)
  const hero = document.getElementById("top");
  const lensCanvas = document.getElementById("ink-canvas");
  const webglLens = lensCanvas ? createGravitationalLensRenderer(lensCanvas) : null;
  const ctx2d = !webglLens && lensCanvas && lensCanvas.getContext ? lensCanvas.getContext("2d") : null;

  let lensW = 0;
  let lensH = 0;
  let plumes = [];
  let dropCounter = 0;
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, nx: 0.5, ny: 0.5, active: false };

  const resizeLensCanvas = () => {
    if (!hero || !lensCanvas) return;
    const rect = lensCanvas.getBoundingClientRect();
    lensW = Math.max(320, rect.width || window.innerWidth);
    lensH = Math.max(360, rect.height || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lensCanvas.width = Math.round(lensW * dpr);
    lensCanvas.height = Math.round(lensH * dpr);
    if (ctx2d) ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawLensFrame = (timeSec, heroScrollRatio) => {
    if (!lensCanvas) return;
    const isVoid = document.documentElement.getAttribute("data-world") === "void";

    if (webglLens) {
      const drops = plumes
        .filter((p) => !p.ambient)
        .slice(-10)
        .map((p) => ({
          nx: p.x / Math.max(lensW, 1),
          ny: 1 - p.y / Math.max(lensH, 1),
          strength: clamp(p.alpha / Math.max(p.baseAlpha, 0.01), 0, 1),
          radiusNorm: p.radius / Math.max(Math.min(lensW, lensH), 1),
        }));
      webglLens.render({
        width: lensCanvas.width,
        height: lensCanvas.height,
        time: timeSec,
        nx: pointer.nx,
        ny: pointer.ny,
        scrollRatio: heroScrollRatio,
        isVoid,
        drops,
      });
      return;
    }

    if (!ctx2d) return;
    ctx2d.clearRect(0, 0, lensW, lensH);
    const cx = lensW * 0.5 + (pointer.nx - 0.5) * 32;
    const cy = lensH * 0.5 - (pointer.ny - 0.5) * 24;
    const coreR = Math.min(lensW, lensH) * lerp(0.088, 0.062, heroScrollRatio);

    const halo = ctx2d.createRadialGradient(cx, cy, coreR * 0.85, cx, cy, coreR * 2.4);
    halo.addColorStop(0, isVoid ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.4)");
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx2d.fillStyle = halo;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, coreR * 2.4, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = isVoid ? "#020205" : "#070707";
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx2d.fill();
  };

  if (hero) {
    hero.addEventListener("pointermove", (event) => {
      if (!motionEnabled || !lensCanvas) return;
      const rect = lensCanvas.getBoundingClientRect();
      const nx = event.clientX - rect.left;
      const ny = event.clientY - rect.top;
      if (pointer.active) {
        pointer.vx = clamp(nx - pointer.x, -36, 36);
        pointer.vy = clamp(ny - pointer.y, -36, 36);
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.nx = clamp(nx / Math.max(lensW, 1), 0, 1);
      pointer.ny = clamp(1 - ny / Math.max(lensH, 1), 0, 1);
      pointer.active = true;
    });

    hero.addEventListener("click", (event) => {
      if (!motionEnabled || !lensCanvas) return;
      if (event.target && event.target.closest("a, button")) return;
      const rect = lensCanvas.getBoundingClientRect();
      dropCounter += 1;
      plumes.push(
        createInkPlume(event.clientX - rect.left, event.clientY - rect.top, {
          maxRadius: 240,
          radius: 14,
          alpha: 0.25,
          life: 160,
          seed: dropCounter,
        })
      );
      if (plumes.length > 14) plumes.shift();
    });
  }

  // Scroll Choreography, Velocity Ticker & Kinetic Skew
  const hudChrome = document.getElementById("site-header");
  const hudFolio = document.getElementById("hud-folio");
  const progressBar = document.getElementById("scroll-progress-bar");
  const scrollTelemetry = document.getElementById("scroll-telemetry");
  const lensStage = document.getElementById("lens-stage");
  const lensWordLeft = document.getElementById("lens-word-left");
  const lensWordRight = document.getElementById("lens-word-right");
  const mottoLines = Array.from(document.querySelectorAll("[data-motto-reveal] .motto-line"));
  const singularitySection = document.getElementById("sector-singularity");
  const singularitySquare = document.getElementById("singularity-square");
  const tickerTrack = document.getElementById("ticker-track-a");
  const sectorEls = Array.from(document.querySelectorAll("[data-sector]"));

  let smoothScroll = window.scrollY || 0;
  let prevScrollY = smoothScroll;
  let scrollVelocity = 0;
  let scrollDirection = 1;
  let tickerOffset = 0;
  let animTime = 0;
  let lastNow = performance.now();
  let mainRaf = null;

  const updateScrollChoreography = (timeSec, dt) => {
    const scrollY = window.scrollY || 0;
    const jumped = Math.abs(scrollY - smoothScroll) > window.innerHeight * 0.9;
    if (!motionEnabled || jumped) {
      smoothScroll = scrollY;
      scrollVelocity = 0;
    } else {
      const rawDelta = scrollY - prevScrollY;
      if (Math.abs(rawDelta) > 0.5) scrollDirection = rawDelta >= 0 ? 1 : -1;
      scrollVelocity = lerp(scrollVelocity, rawDelta / Math.max(dt, 0.008), 0.18);
      smoothScroll = lerp(smoothScroll, scrollY, 0.22);
    }
    prevScrollY = scrollY;

    const ratio = computeScrollProgress(
      scrollY,
      document.documentElement.scrollHeight,
      window.innerHeight
    );
    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (scrollTelemetry) {
      scrollTelemetry.textContent = `${String(Math.round(ratio * 100)).padStart(2, "0")}%`;
    }
    if (hudChrome) hudChrome.classList.toggle("is-scrolled", scrollY > 24);

    if (hudFolio && sectorEls.length > 0) {
      const probe = scrollY + window.innerHeight * 0.35;
      let activeLabel = sectorEls[0].getAttribute("data-sector");
      for (const sec of sectorEls) {
        if (sec.offsetTop <= probe) {
          activeLabel = sec.getAttribute("data-sector") || activeLabel;
        }
      }
      hudFolio.textContent = activeLabel;
    }

    updateBioInkReveal();

    // Kinetic subtle scroll-velocity skew
    if (motionEnabled) {
      const skew = clamp(scrollVelocity * 0.00075, -1.25, 1.25);
      kineticTiles.forEach((tile) => tile.style.setProperty("--scroll-skew", `${skew.toFixed(2)}deg`));
    }

    // Velocity-reactive ticker
    if (motionEnabled && tickerTrack) {
      const half = tickerTrack.scrollWidth / 2;
      if (half > 0) {
        tickerOffset -= computeMarqueeStep(44, scrollVelocity, scrollDirection, dt);
        tickerOffset = ((tickerOffset % half) - half) % half;
        tickerTrack.style.transform = `translate3d(${tickerOffset.toFixed(2)}px, 0, 0)`;
      }
    }

    // Hero Gravitational Orbit Scrub
    let heroScrollRatio = 0;
    if (hero) {
      const maxHeroScroll = Math.max(1, hero.offsetHeight - window.innerHeight);
      heroScrollRatio = clamp(smoothScroll / maxHeroScroll, 0, 1);
      if (motionEnabled && lensStage && lensWordLeft && lensWordRight) {
        const pull = heroScrollRatio * heroScrollRatio;
        lensWordLeft.style.transform = `translate3d(${(pull * 64).toFixed(1)}px, ${(pull * -22).toFixed(1)}px, 0) rotate(${(-pull * 8).toFixed(2)}deg) scale(${(1 - pull * 0.25).toFixed(3)})`;
        lensWordRight.style.transform = `translate3d(${(-pull * 64).toFixed(1)}px, ${(pull * 22).toFixed(1)}px, 0) rotate(${(pull * 8).toFixed(2)}deg) scale(${(1 - pull * 0.25).toFixed(3)})`;
        lensStage.style.opacity = `${clamp(1 - pull * 1.15, 0, 1).toFixed(3)}`;
      }
    }

    // Dark Principle Chamber Scrub
    if (motionEnabled && mottoSection && mottoLines.length > 0) {
      const rect = mottoSection.getBoundingClientRect();
      const span = Math.max(1, mottoSection.offsetHeight - window.innerHeight);
      const prog = clamp(-rect.top / span, 0, 1);
      mottoLines.forEach((line, i) => {
        const shift = (prog - 0.5) * (i % 2 === 0 ? -24 : 24);
        line.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0) scale(${(0.94 + prog * 0.08).toFixed(3)})`;
      });
    }

    // 1x1 Kernel Expansion Scrub
    if (motionEnabled && singularitySection && singularitySquare) {
      const rect = singularitySection.getBoundingClientRect();
      const span = Math.max(1, singularitySection.offsetHeight - window.innerHeight);
      const prog = clamp(-rect.top / span, 0, 1);
      const scale = 1 + prog * prog * 4.5;
      singularitySquare.style.transform = `scale(${scale.toFixed(3)}) rotate(${(prog * 45).toFixed(2)}deg)`;
    }

    if (motionEnabled) {
      parallaxImgs.forEach((img) => {
        const rect = img.getBoundingClientRect();
        const py = computeParallaxOffset(rect.top, window.innerHeight, rect.height, 14);
        img.style.setProperty("--img-py", `${py.toFixed(2)}px`);
      });
    }

    drawSpacetimeGrid(smoothScroll, timeSec);
    drawLensFrame(timeSec, heroScrollRatio);
  };

  const tick = (now) => {
    mainRaf = null;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    animTime += dt;
    plumes = stepInkPlumes(plumes, pointer, { width: lensW, height: lensH });
    updateScrollChoreography(animTime, dt);
    if (motionEnabled) mainRaf = window.requestAnimationFrame(tick);
  };

  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      applyMotionState(!motionEnabled);
      if (motionEnabled) {
        document.documentElement.classList.add("js-reveal-enabled");
        lastNow = performance.now();
        if (!mainRaf) mainRaf = window.requestAnimationFrame(tick);
      } else {
        if (mainRaf) {
          window.cancelAnimationFrame(mainRaf);
          mainRaf = null;
        }
        updateScrollChoreography(animTime, 0.016);
      }
    });
  }

  window.addEventListener("scroll", () => {
    if (!motionEnabled) updateScrollChoreography(animTime, 0.016);
  }, { passive: true });

  window.addEventListener("resize", () => {
    resizeSpaceCanvas();
    resizeLensCanvas();
    updateScrollChoreography(animTime, 0.016);
  }, { passive: true });

  resizeSpaceCanvas();
  resizeLensCanvas();
  updateScrollChoreography(0, 0.016);
  if (motionEnabled) mainRaf = window.requestAnimationFrame(tick);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolio);
  } else {
    initPortfolio();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PROJECTS,
    validateContactForm,
    buildMailtoHref,
    computeScrollProgress,
    computeBioRevealCount,
    computeParallaxOffset,
    computeMarqueeStep,
    getAdjacentProjectId,
    createInkPlume,
    stepInkPlumes,
  };
}
