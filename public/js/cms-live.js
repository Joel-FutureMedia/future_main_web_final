(() => {
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  function rank(items) {
    const rows = items.map(item => ({ ...item, value: Number(item.metricValue || item.value || 0) }));
    const total = rows.reduce((sum, item) => sum + item.value, 0) || 1;
    const ranked = [...rows].sort((a, b) => b.value - a.value);
    const max = ranked[0]?.value || 1;
    return {
      total,
      rows: ranked.map((item, index) => ({
        ...item,
        share: Math.round((item.value / total) * 100),
        width: Math.round(22 + Math.pow(item.value / max, 0.45) * 78),
        delay: 0.05 + index * 0.06
      }))
    };
  }

  function bars(card, data) {
    const list = card.querySelector(".play-bars");
    const metric = card.querySelector(".insight-metric");
    const copy = card.querySelector("p");
    if (metric) metric.textContent = data.total.toLocaleString("en-US").replace(/,/g, " ");
    if (copy && data.blurb) copy.textContent = data.blurb;
    if (!list) return;
    list.innerHTML = data.rows.map(item => `<li style="--w:${item.width}%;--c:${esc(item.color)};--d:${item.delay}s">
      <img src="${esc(item.logoUrl || item.logo || "")}" alt="" width="48" height="48" decoding="async" loading="lazy">
      <div class="play-meta"><span>${esc(item.name)}<small>${item.share}% of total</small></span><div class="play-track"><span class="play-fill"></span></div></div>
      <b>${item.value.toLocaleString("en-US").replace(/,/g, " ")}</b>
    </li>`).join("");
    list.querySelectorAll(".play-fill").forEach(fill => {
      const width = getComputedStyle(fill.closest("li")).getPropertyValue("--w").trim();
      requestAnimationFrame(() => { fill.style.width = width || "0%"; });
    });
  }

  async function insights() {
    if (!document.body.classList.contains("insights-page") || !window.FM) return;
    const res = await FM.request("/api/insights/public");
    const data = res.data || {};
    const metrics = data.metrics || [];
    if (!metrics.length) return;
    const title = document.querySelector(".insights-landing h1");
    const tag = document.querySelector(".insights-tag");
    const intro = document.querySelector(".insights-landing-copy p:not(.insights-tag):not(.eyebrow)");
    if (title && data.landingTitle) title.textContent = data.landingTitle;
    if (tag && data.landingTag) tag.textContent = data.landingTag;
    if (intro && data.landingBody) intro.textContent = data.landingBody;
    const strip = [...document.querySelectorAll(".insights-strip b")];
    [data.audienceLabel, data.engagementLabel, data.playsLabel, data.period].forEach((value, index) => {
      if (strip[index] && value) strip[index].textContent = value;
    });
    const source = document.querySelector(".insights-source");
    if (source && data.sourceLine) source.textContent = data.sourceLine;
    const cards = [...document.querySelectorAll(".insight-plays")];
    const audience = rank(metrics.filter(item => item.kind === "AUDIENCE"));
    const plays = rank(metrics.filter(item => item.kind === "PLAYS"));
    const engagement = rank(metrics.filter(item => item.kind === "ENGAGEMENT"));
    if (cards[0]) bars(cards[0], { ...audience, blurb: `Each brand’s share of ${audience.total.toLocaleString("en-US").replace(/,/g, " ")} people reached` });
    if (cards[1]) bars(cards[1], { ...plays, blurb: `Each brand’s share of ${plays.total.toLocaleString("en-US").replace(/,/g, " ")} audio and video plays` });
    if (cards[2]) bars(cards[2], { ...engagement, blurb: `Each brand’s share of ${engagement.total.toLocaleString("en-US").replace(/,/g, " ")} listens, views and interactions` });
  }

  function formDialog() {
    let dialog = document.querySelector("#cmsForm");
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.id = "cmsForm";
    dialog.className = "cms-form";
    dialog.innerHTML = `<form>
      <div class="cms-form-bar"><b id="cmsFormTitle">Send a note</b><button type="button" data-close aria-label="Close">×</button></div>
      <p id="cmsFormCopy"></p>
      <label>Name<input name="name" required autocomplete="name"></label>
      <label>Email<input name="email" type="email" required autocomplete="email"></label>
      <label>Phone<input name="phone" type="tel" autocomplete="tel"></label>
      <label>Company<input name="company" autocomplete="organization"></label>
      <label>Message<textarea name="message" rows="4"></textarea></label>
      <button type="submit">Send</button>
      <p class="cms-form-note" hidden></p>
    </form>`;
    document.body.appendChild(dialog);
    dialog.querySelector("[data-close]").onclick = () => dialog.close();
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
    return dialog;
  }

  function wireConference(data) {
    const title = document.querySelector("#ctitle");
    const subtitle = document.querySelector("#cdesc");
    const description = document.querySelector(".hero-lede");
    if (title && data.title) title.textContent = data.title;
    if (subtitle && data.subtitle) subtitle.textContent = data.subtitle;
    if (description && data.description) description.textContent = data.description;
    document.querySelectorAll(".panel .offer, .panel a").forEach(link => {
      const label = link.textContent || "";
      if (label.includes("Buy a ticket") && data.ticketUrl) link.href = data.ticketUrl;
    });
    const forms = [
      ["Book a table", "TABLE", "Tell us who is coming and we will hold a table."],
      ["Host My Conference", "HOST", "Tell us about the conference you want Future Media to run."],
      ["Become a Sponsor", "SPONSOR", "Tell us how you would like to sponsor the room."],
      ["Newsletter Sign-up", "NEWSLETTER", "Conference news, straight to your inbox."]
    ];
    document.querySelectorAll(".panel a").forEach(link => {
      const match = forms.find(([label]) => (link.textContent || "").includes(label));
      if (!match) return;
      link.addEventListener("click", event => {
        event.preventDefault();
        const dialog = formDialog();
        dialog.dataset.type = match[1];
        dialog.querySelector("#cmsFormTitle").textContent = match[0];
        dialog.querySelector("#cmsFormCopy").textContent = match[2];
        dialog.querySelector("form").reset();
        dialog.querySelector(".cms-form-note").hidden = true;
        dialog.showModal();
      });
    });
    const dialog = formDialog();
    dialog.querySelector("form").addEventListener("submit", async event => {
      event.preventDefault();
      const note = dialog.querySelector(".cms-form-note");
      const button = dialog.querySelector("[type=submit]");
      const body = Object.fromEntries(new FormData(event.target).entries());
      body.type = dialog.dataset.type;
      button.disabled = true;
      note.hidden = false;
      note.textContent = "Sending…";
      try {
        await FM.request("/api/conference/requests", { method: "POST", body });
        note.textContent = "Received. The team will follow up.";
        button.textContent = "Sent";
      } catch (error) {
        note.textContent = error.message || "Please try again.";
        button.disabled = false;
      }
    });
    const cards = document.querySelector(".upc .cards");
    if (cards && (data.highlights || []).length) {
      cards.innerHTML = data.highlights.map(item => `<a class="card" href="${esc(item.linkUrl || "/contact.html")}" style="background-image:url('${esc(item.imageUrl)}')">
        <span class="tag">${esc(item.tag || "Conference")}</span>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.summary || "")}</p>
      </a>`).join("");
      const show = card => {
        if (window.fmObserve) window.fmObserve(card);
        else card.classList.add("reveal-in");
      };
      cards.querySelectorAll(".card").forEach(show);
      const heading = cards.closest(".upc")?.querySelector("h2");
      if (heading) show(heading);
    }
  }

  async function conference() {
    if (!document.body.classList.contains("conf") || !window.FM) return;
    try {
      const res = await FM.request("/api/conference/public");
      if (res.data) wireConference(res.data);
    } catch (error) {}
  }

  insights().catch(() => {});
  conference().catch(() => {});
})();
