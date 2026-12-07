(() => {
  const lightbox = document.querySelector("#galleryLightbox");
  const main = document.querySelector(".gallery-main");
  if (!lightbox || !main) return;

  const imgEl = lightbox.querySelector("#glImage");
  const caption = lightbox.querySelector("#glCaption");
  let albums = [];
  let items = [];
  let visible = [];
  let index = 0;
  let tabs = document.querySelector(".gallery-tabs");

  function collect() {
    tabs = document.querySelector(".gallery-tabs");
    albums = [...document.querySelectorAll(".gallery-album")];
    items = [...document.querySelectorAll(".gallery-item")];
    visible = items;
  }

  function setAlbum(id) {
    [...tabs.querySelectorAll("button")].forEach((btn) => btn.classList.toggle("on", btn.dataset.album === String(id)));
    albums.forEach((section) => {
      const show = id === "all" || section.dataset.album === String(id);
      section.hidden = !show;
      section.classList.toggle("is-active", show);
    });
    visible = items.filter((item) => id === "all" || item.closest(".gallery-album")?.dataset.album === String(id));
  }

  function openAt(i) {
    if (!visible.length) return;
    index = (i + visible.length) % visible.length;
    const item = visible[index];
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.classList.remove("in");
    requestAnimationFrame(() => lightbox.classList.add("in"));
    imgEl.classList.remove("swap");
    void imgEl.offsetWidth;
    imgEl.classList.add("swap");
    imgEl.src = item.dataset.src;
    imgEl.alt = item.querySelector("img")?.alt || "";
    caption.textContent = item.dataset.title || "";
  }

  function close() {
    lightbox.classList.remove("in");
    document.body.style.overflow = "";
    setTimeout(() => {
      lightbox.hidden = true;
      imgEl.removeAttribute("src");
    }, 220);
  }

  main.addEventListener("click", (e) => {
    const button = e.target.closest(".gallery-tabs button[data-album]");
    if (button) {
      setAlbum(button.dataset.album);
      return;
    }
    const item = e.target.closest(".gallery-item");
    if (!item) return;
    const i = visible.indexOf(item);
    openAt(i < 0 ? 0 : i);
  });

  lightbox.querySelector(".gl-close")?.addEventListener("click", close);
  lightbox.querySelector(".gl-prev")?.addEventListener("click", () => openAt(index - 1));
  lightbox.querySelector(".gl-next")?.addEventListener("click", () => openAt(index + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openAt(index - 1);
    if (e.key === "ArrowRight") openAt(index + 1);
  });

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;

  function boot() {
    collect();
    if (!items.length || !tabs) return;
    items.forEach((item) => {
      if (io) io.observe(item);
      else item.classList.add("in");
    });
    setAlbum("all");
  }

  function escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  async function loadAlbums() {
    if (!window.FM || !document.body.classList.contains("gallery-page")) return;
    try {
      const res = await FM.request("/api/gallery/public/albums");
      const albumsData = res.data || [];
      if (!albumsData.length) return;
      const buttons = [`<button type="button" class="on" data-album="all">All</button>`]
        .concat(albumsData.map(album => `<button type="button" data-album="${album.id}">${escape(album.title)}</button>`))
        .join("");
      const sections = albumsData.map(album => `<section class="gallery-album" data-album="${album.id}">
        <div class="gallery-album-head"><h2>${escape(album.title)}</h2><p>${escape(album.blurb || "")}</p></div>
        <div class="gallery-masonry">${(album.images || []).map(image => `<figure class="gallery-item" data-src="${escape(image.src)}" data-title="${escape(image.title || album.title)}">
          <button type="button" class="gallery-frame" aria-label="Open ${escape(album.title)} photo"><img src="${escape(image.src)}" alt="${escape(image.title || album.title)}" loading="lazy" decoding="async"></button>
        </figure>`).join("")}</div>
      </section>`).join("");
      main.innerHTML = `<nav class="gallery-tabs" aria-label="Gallery collections">${buttons}</nav>${sections}`;
    } catch (error) {}
  }

  loadAlbums().finally(boot);
})();
