const svgText = fetch("/assets/namibia.svg").then(r => r.text());

svgText.then(svg => {
  document.querySelectorAll(".nam-map").forEach(el => {
    el.innerHTML = svg.replace(/<\?xml[\s\S]*?\?>/, "");
    const root = el.querySelector("svg");
    if (root && !root.getAttribute("viewBox")) {
      root.setAttribute("viewBox", `0 0 ${root.getAttribute("width")} ${root.getAttribute("height")}`);
    }
    const on = new Set((el.dataset.regions || "").split(",").map(s => s.trim()));
    el.querySelectorAll("path").forEach(path => {
      const name = path.getAttribute("title") || "";
      if (name && !path.querySelector("title")) {
        const t = document.createElementNS("http://www.w3.org/2000/svg", "title");
        t.textContent = name;
        path.appendChild(t);
      }
      if (on.has(path.id)) path.classList.add("on");
    });
  });
});

document.querySelectorAll(".gender").forEach(el => {
  const f = Number(el.dataset.f);
  const m = Number(el.dataset.m);
  const R = 36;
  const ring = 2 * Math.PI * R;
  el.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true">
    <circle class="ring" cx="60" cy="60" r="${R}"></circle>
    <circle class="arc" cx="60" cy="60" r="${R}" stroke-dasharray="${ring}" stroke-dashoffset="${ring}"></circle>
  </svg>
  <div class="glegend"><span>${f}% Female</span><span>${m}% Male</span></div>`;
  el.dataset.off = String(ring * (1 - f / 100));
});

function runCount(el) {
  if (el.dataset.ran) return;
  el.dataset.ran = "1";
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const step = now => {
    const p = Math.min(1, (now - start) / 1100);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const deck = document.querySelector(".branddeck");
const slides = [...document.querySelectorAll(".brandstage .slide")];
const links = [...document.querySelectorAll(".rail a")];
let index = 0;
let lock = false;

function warm(slide) {
  if (!slide) return;
  slide.querySelectorAll("[data-bg]").forEach(el => {
    if (el.style.backgroundImage) return;
    const url = el.dataset.bg;
    if (url) el.style.backgroundImage = `url("${url}")`;
  });
  slide.querySelectorAll("img[data-src]").forEach(img => {
    if (img.getAttribute("src")) return;
    img.src = img.dataset.src;
  });
}

function show(slide) {
  const at = slides.indexOf(slide);
  warm(slide);
  warm(slides[at - 1]);
  warm(slides[at + 1]);
  slide.classList.add("in");
  slide.querySelectorAll(".count").forEach(runCount);
  slide.querySelectorAll(".gender .arc").forEach(arc => {
    arc.style.strokeDashoffset = arc.closest(".gender").dataset.off;
  });
  links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + slide.id));
}

function go(next, fromScroll) {
  next = Math.max(0, Math.min(slides.length - 1, next));
  if (next === index) return;
  const dir = next > index ? "down" : "up";
  const prev = slides[index];
  prev.classList.remove("on", "dir-down", "dir-up");
  prev.classList.add("out");
  index = next;
  const slide = slides[index];
  slide.classList.remove("out");
  slide.classList.add("on", dir === "down" ? "dir-down" : "dir-up");
  show(slide);
  setTimeout(() => prev.classList.remove("out"), 40);
  if (!fromScroll && deck) {
    const span = deck.offsetHeight - window.innerHeight;
    const y = deck.offsetTop + (slides.length === 1 ? 0 : (index / (slides.length - 1)) * span);
    lock = true;
    window.scrollTo({ top: y, behavior: "smooth" });
    const release = () => { lock = false; };
    window.addEventListener("scrollend", release, { once: true });
    setTimeout(release, 900);
  }
}

if (deck && slides.length) {
  const stacked = () => window.matchMedia("(max-width:900px)").matches;
  const revealAll = () => {
    slides.forEach(slide => {
      slide.classList.add("on", "in");
      slide.classList.remove("out", "dir-down", "dir-up");
      show(slide);
    });
  };
  let sectionMotion = false;
  const armSectionMotion = () => {
    if (sectionMotion || !stacked()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    sectionMotion = true;
    if (document.body.classList.contains("brands")) {
      const handoff = document.createElement("p");
      handoff.className = "brand-handoff";
      handoff.setAttribute("aria-live", "polite");
      const dot = document.createElement("i");
      dot.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      handoff.append(dot, label);
      document.body.appendChild(handoff);
      let current = "";
      let timer = 0;
      const announce = slide => {
        const name = slide.querySelector(".blogo")?.alt || "";
        if (!name || name === current) return;
        current = name;
        const color = getComputedStyle(slide).getPropertyValue("--c").trim();
        if (color) handoff.style.setProperty("--c", color);
        label.textContent = name;
        slide.classList.remove("mark");
        void slide.offsetWidth;
        slide.classList.add("mark");
        handoff.classList.remove("show");
        void handoff.offsetWidth;
        handoff.classList.add("show");
        clearTimeout(timer);
        timer = setTimeout(() => handoff.classList.remove("show"), 1300);
      };
      const observer = new IntersectionObserver(entries => {
        const hit = entries
          .filter(entry => entry.isIntersecting && entry.target.classList.contains("brand"))
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) announce(hit.target);
      }, { threshold: [0.15, 0.35], rootMargin: "-18% 0px -42% 0px" });
      slides.forEach(slide => observer.observe(slide));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("arrive");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    slides.forEach(slide => observer.observe(slide));
  };
  if (stacked()) {
    revealAll();
    armSectionMotion();
  }
  else {
    const start = slides.findIndex(slide => slide.id === location.hash.replace("#", ""));
    show(slides[0]);
    if (start > 0) go(start, true);
  }
  window.matchMedia("(max-width:900px)").addEventListener("change", event => {
    if (event.matches) {
      revealAll();
      armSectionMotion();
    }
  });
  window.addEventListener("scroll", () => {
    if (stacked() || lock) return;
    const span = deck.offsetHeight - window.innerHeight;
    if (span <= 0) return;
    const p = Math.min(1, Math.max(0, (window.scrollY - deck.offsetTop) / span));
    go(Math.round(p * (slides.length - 1)), true);
  }, { passive: true });
  window.addEventListener("wheel", event => {
    if (stacked()) return;
    if (document.body.classList.contains("watch-open")) {
      if (!event.target.closest(".watch-dialog")) event.preventDefault();
      return;
    }
    if (event.target.closest(".rows, .panel")) return;
    const box = deck.getBoundingClientRect();
    const inside = box.top <= 2 && box.bottom >= window.innerHeight - 2;
    if (!inside || Math.abs(event.deltaY) < 12) return;
    const next = index + (event.deltaY > 0 ? 1 : -1);
    if (next < 0 || next > slides.length - 1) return;
    event.preventDefault();
    if (lock) return;
    go(next, false);
  }, { passive: false });
  let touchY = 0;
  window.addEventListener("touchstart", event => { touchY = event.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchend", event => {
    if (stacked() || document.body.classList.contains("watch-open")) return;
    const box = deck.getBoundingClientRect();
    if (box.top > 2 || box.bottom < window.innerHeight - 2) return;
    const delta = touchY - event.changedTouches[0].clientY;
    if (Math.abs(delta) < 40) return;
    const next = index + (delta > 0 ? 1 : -1);
    if (next < 0 || next > slides.length - 1) return;
    go(next, false);
  }, { passive: true });
  const jumpLinks = [...links, ...document.querySelectorAll(".scroll-cue")];
  jumpLinks.forEach(link => {
    link.addEventListener("click", event => {
      if (stacked()) return;
      const href = link.getAttribute("href") || "";
      const id = href.startsWith("#") ? href.slice(1) : "";
      const next = id ? slides.findIndex(slide => slide.id === id) : 1;
      if (next < 0) return;
      event.preventDefault();
      go(next, false);
    });
  });
}

const watchButton = document.querySelector("[data-watch='oneafrica']");
if (watchButton) {
  const STATUS = {
    LIVE: "Live",
    STARTING: "Starting",
    UPCOMING: "Up next",
    REPLAY: "Replay",
    OFFLINE: "Offline",
    UNAVAILABLE: "Unavailable"
  };

  function broadcastApiBase() {
    const host = location.hostname;
    if (host === "localhost" || host === "127.0.0.1") return "http://localhost:8980";
    return (window.FM && window.FM.base) || "https://api.fulcrum.com.na";
  }

  const overlay = document.createElement("div");
  overlay.className = "watch-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="watch-dialog" role="dialog" aria-modal="true" aria-labelledby="watchTitle">
      <div class="watch-head">
        <div class="watch-brand">
          <img src="/assets/Brandlogos/oneafrica.webp" alt="">
          <div>
            <p class="watch-kicker"><span class="watch-badge" id="watchBadge">Live</span> One Africa</p>
            <h2 id="watchTitle">One Africa</h2>
            <p class="watch-desc" id="watchDesc" hidden></p>
          </div>
        </div>
        <button type="button" class="watch-close" id="watchClose">
          <span aria-hidden="true">×</span>
          Close
        </button>
      </div>
      <div class="watch-stage" id="watchStage">
        <div class="watch-loading" id="watchLoading">Opening the live stream…</div>
        <iframe class="watch-frame" id="watchFrame" title="One Africa live stream" hidden
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>
        <div class="watch-empty" id="watchEmpty" hidden><p></p></div>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const badge = overlay.querySelector("#watchBadge");
  const title = overlay.querySelector("#watchTitle");
  const desc = overlay.querySelector("#watchDesc");
  const stage = overlay.querySelector("#watchStage");
  const loading = overlay.querySelector("#watchLoading");
  const frame = overlay.querySelector("#watchFrame");
  const empty = overlay.querySelector("#watchEmpty");
  const closeBtn = overlay.querySelector("#watchClose");
  let lastFocus = null;
  let session = 0;

  function setBadge(status) {
    const key = STATUS[status] ? status : "UNAVAILABLE";
    badge.textContent = STATUS[key];
    badge.className = "watch-badge is-" + key.toLowerCase();
  }

  function stopPlayer() {
    frame.hidden = true;
    frame.removeAttribute("src");
    stage.style.backgroundImage = "";
  }

  function closeWatch() {
    if (overlay.hidden) return;
    session += 1;
    stopPlayer();
    overlay.hidden = true;
    document.body.classList.remove("watch-open");
    if (lastFocus) lastFocus.focus();
  }

  function showMessage(status, heading, message) {
    setBadge(status);
    title.textContent = heading || "One Africa";
    desc.hidden = true;
    loading.hidden = true;
    stopPlayer();
    empty.hidden = false;
    empty.querySelector("p").textContent = message || "The live stream could not be opened.";
  }

  async function loadStream() {
    const response = await fetch(broadcastApiBase() + "/api/broadcasts/live", {
      headers: { Accept: "application/json" }
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload.data) {
      throw new Error(payload.message || "The live stream could not be reached.");
    }
    return payload.data;
  }

  function openWatch(data) {
    const status = data.status || "UNAVAILABLE";
    setBadge(status);
    title.textContent = data.name || "One Africa";
    if (data.description) {
      desc.hidden = false;
      desc.textContent = data.description;
    } else if (data.message && status !== "LIVE") {
      desc.hidden = false;
      desc.textContent = data.message;
    } else {
      desc.hidden = true;
    }
    if (!data.playable || !data.embedUrl) {
      showMessage(status, data.name, data.message || "One Africa is not live right now.");
      return;
    }
    empty.hidden = true;
    loading.hidden = false;
    loading.textContent = status === "LIVE" ? "Opening the live stream…" : "Opening the broadcast…";
    if (data.previewUrl) stage.style.backgroundImage = `url("${data.previewUrl}")`;
    frame.hidden = false;
    frame.src = data.embedUrl;
  }

  frame.addEventListener("load", () => {
    if (frame.getAttribute("src")) loading.hidden = true;
  });

  watchButton.addEventListener("click", async () => {
    const ticket = ++session;
    lastFocus = watchButton;
    overlay.hidden = false;
    document.body.classList.add("watch-open");
    setBadge("LIVE");
    title.textContent = "One Africa";
    desc.hidden = true;
    empty.hidden = true;
    loading.hidden = false;
    loading.textContent = "Opening the live stream…";
    stopPlayer();
    closeBtn.focus();
    try {
      const data = await loadStream();
      if (ticket !== session || overlay.hidden) return;
      watchButton.classList.toggle("is-live", !!data.live);
      openWatch(data);
    } catch (error) {
      if (ticket !== session || overlay.hidden) return;
      showMessage("UNAVAILABLE", "One Africa", error.message || "The live stream could not be reached. Please try again.");
    }
  });

  closeBtn.addEventListener("click", closeWatch);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeWatch();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !overlay.hidden) closeWatch();
  });

  loadStream().then(data => {
    watchButton.classList.toggle("is-live", !!data.live);
  }).catch(() => {});
}

const listenButtons = [...document.querySelectorAll("[data-listen]")];
if (listenButtons.length) {
  const overlay = document.createElement("div");
  overlay.className = "watch-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="watch-dialog is-radio" role="dialog" aria-modal="true" aria-labelledby="listenTitle">
      <div class="watch-head">
        <div class="watch-brand">
          <img id="listenLogo" alt="">
          <div>
            <p class="watch-kicker"><span class="watch-badge is-live" id="listenBadge">Live</span> <span id="listenKicker">Radio</span></p>
            <h2 id="listenTitle">Radio</h2>
            <p class="watch-desc">Hit play to listen live.</p>
          </div>
        </div>
        <button type="button" class="watch-close" id="listenClose">
          <span aria-hidden="true">×</span>
          Close
        </button>
      </div>
      <div class="watch-stage">
        <div class="watch-loading" id="listenLoading">Opening the station…</div>
        <iframe class="watch-frame" id="listenFrame" title="Live radio" hidden
          referrerpolicy="origin" allow="autoplay"></iframe>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const dialog = overlay.querySelector(".watch-dialog");
  const frame = overlay.querySelector("#listenFrame");
  const loading = overlay.querySelector("#listenLoading");
  const closeBtn = overlay.querySelector("#listenClose");
  const logo = overlay.querySelector("#listenLogo");
  const title = overlay.querySelector("#listenTitle");
  const kicker = overlay.querySelector("#listenKicker");
  let lastFocus = null;

  function stopRadio() {
    frame.hidden = true;
    frame.src = "about:blank";
    frame.removeAttribute("src");
  }

  function closeListen() {
    if (overlay.hidden) return;
    stopRadio();
    overlay.hidden = true;
    document.body.classList.remove("watch-open");
    if (lastFocus) lastFocus.focus();
  }

  function openListen(button) {
    const name = button.dataset.name || "Radio";
    const stream = button.dataset.stream;
    if (!stream) return;
    lastFocus = button;
    dialog.style.setProperty("--radio", button.dataset.color || "#e30a7f");
    logo.src = button.dataset.logo || "";
    logo.alt = "";
    kicker.textContent = name;
    title.textContent = name;
    frame.title = name + " live radio";
    loading.hidden = false;
    loading.textContent = "Opening " + name + "…";
    frame.hidden = false;
    frame.src = "https://iframe.iono.fm/s/" + stream + "?layout=modern";
    overlay.hidden = false;
    document.body.classList.add("watch-open");
    closeBtn.focus();
  }

  frame.addEventListener("load", () => {
    if (frame.getAttribute("src") && frame.getAttribute("src") !== "about:blank") loading.hidden = true;
  });

  listenButtons.forEach(button => {
    button.addEventListener("click", () => openListen(button));
  });
  closeBtn.addEventListener("click", closeListen);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeListen();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !overlay.hidden) closeListen();
  });
}
