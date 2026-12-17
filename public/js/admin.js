(function () {
  const $ = (sel, root = document) => root.querySelector(sel);

  function buttonFrom(event) {
    const node = event.target && event.target.closest
      ? event.target.closest("button, a, [data-close], [data-create], [data-edit], [data-del], [data-view], [data-act], [data-filter], [data-cv], [data-fcv], [data-file], [data-reqs], [data-img]")
      : null;
    return node || event.target;
  }
  const view = $("#view");
  const tokenKey = "fm_admin_token";
  const userKey = "fm_admin_user";
  const NAV = [
    { group: "Home", items: [
      { id: "overview", label: "Overview" },
      { id: "testimonials", label: "Testimonials", perm: "home.testimonials" }
    ]},
    { group: "Advertise", items: [
      { id: "offers", label: "Offers", perm: "advertise.offers" },
      { id: "offer-enquiries", label: "Offer enquiries", perm: "advertise.enquiries" }
    ]},
    { group: "Conferences", items: [
      { id: "conference", label: "Page and highlights", perm: "conferences.content" },
      { id: "conference-requests", label: "Forms", perm: "conferences.requests" }
    ]},
    { group: "Brands", items: [
      { id: "brands", label: "Brands and their offers", perm: "brands.catalog" }
    ]},
    { group: "Audience Insights", items: [
      { id: "insights", label: "Statistics", perm: "insights.content" },
      { id: "audits", label: "Media audits", perm: "insights.audits" }
    ]},
    { group: "Latest News", items: [
      { id: "news", label: "News", perm: "news.manage" }
    ]},
    { group: "Company", items: [
      { id: "gallery", label: "Gallery", perm: "gallery.manage" },
      { id: "vacancies", label: "Vacancies", perm: "vacancies.manage" },
      { id: "applications", label: "Job applications", perm: "applications.jobs" },
      { id: "contacts", label: "Contact messages", perm: "contacts.inbox" },
      { id: "subscribers", label: "Newsletter", perm: "newsletter.manage" }
    ]},
    { group: "Inbox", items: [
      { id: "leads", label: "Leads", perm: "leads.manage" },
      { id: "downloads", label: "Document requests", perm: "documents.manage" },
      { id: "freelancer-applications", label: "Freelancer applications", perm: "applications.freelancers" },
      { id: "shopbeat", label: "Shopbeat demos", perm: "shopbeat.manage" }
    ]},
    { group: "Studio", items: [
      { id: "events", label: "Events", perm: "events.manage" },
      { id: "banners", label: "Banners", perm: "banners.manage" },
      { id: "documents", label: "Documents", perm: "documents.manage" },
      { id: "freelancers", label: "Freelancer roles", perm: "freelancers.manage" },
      { id: "templates", label: "Email templates", perm: "email.manage" },
      { id: "campaigns", label: "Email campaigns", perm: "email.manage" },
      { id: "sales", label: "Sales options", perm: "catalog.manage" },
      { id: "services", label: "Services", perm: "catalog.manage" },
      { id: "sources", label: "Lead sources", perm: "catalog.manage" },
      { id: "feelings", label: "Shopbeat feelings", perm: "shopbeat.manage" }
    ]},
    { group: "Access", super: true, items: [
      { id: "users", label: "People" },
      { id: "departments", label: "Departments" },
      { id: "access-roles", label: "Roles" }
    ]}
  ];

  const ICONS = {
    overview: `<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>`,
    testimonials: `<path d="M7 16.5c.4-2.6 1.8-4 4-4V9.2C7.8 9.6 6 12 6 15.2V16.5h1zM15 16.5c.4-2.6 1.8-4 4-4V9.2c-3.2.4-5 2.8-5 6V16.5h1z"/>`,
    offers: `<path d="M12.5 4.5l7 7-8 8-7-7V4.5h8z"/><circle cx="14.2" cy="9.2" r="1.1" fill="currentColor" stroke="none"/>`,
    "offer-enquiries": `<path d="M5 6.5h14v9H8l-3 2.5v-2.5H5z"/>`,
    conference: `<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M8 4.5v3M16 4.5v3M4 10h16"/>`,
    "conference-requests": `<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/>`,
    brands: `<path d="M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2z"/><path d="M4 12.2l8 4.2 8-4.2M4 16.2l8 4.2 8-4.2"/>`,
    insights: `<path d="M5 19V11M12 19V5M19 19v-6"/>`,
    audits: `<circle cx="11" cy="11" r="5.5"/><path d="M15.2 15.2L20 20"/>`,
    news: `<path d="M5 6.5h11v12H7a2 2 0 0 1-2-2z"/><path d="M16 9h3v8a1.5 1.5 0 0 1-1.5 1.5H7"/><path d="M8 10h5M8 13h5"/>`,
    gallery: `<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.4"/><path d="M5.5 16.5l4-4 3 3 2-2 4 4"/>`,
    vacancies: `<rect x="4" y="7.5" width="16" height="11" rx="2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M4 12h16"/>`,
    applications: `<circle cx="12" cy="8.5" r="3"/><path d="M6 19.5c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5"/>`,
    contacts: `<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4 7.5l8 6 8-6"/>`,
    subscribers: `<path d="M4 7h11v8H4z"/><path d="M15 10l5-2.5v9L15 14"/>`,
    leads: `<path d="M7 4.5h10v15l-5-3-5 3z"/>`,
    downloads: `<path d="M12 4.5v10M8 11l4 4 4-4"/><path d="M5 19h14"/>`,
    "freelancer-applications": `<circle cx="10" cy="8.5" r="3"/><path d="M4.5 19c.7-2.8 2.6-4.2 5.5-4.2 1 0 1.9.2 2.6.6"/><path d="M17 9.5v5M14.5 12h5"/>`,
    shopbeat: `<path d="M6 8.5h12l-1 11H7z"/><path d="M9 8.5a3 3 0 0 1 6 0"/>`,
    events: `<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M8 4.5v3M16 4.5v3M4 10h16M12 13.2l.8 1.6 1.8.2-1.3 1.2.4 1.8L12 17.2 10.3 18l.4-1.8-1.3-1.2 1.8-.2z"/>`,
    banners: `<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M7 15l3-3 2 2 2-2 3 3"/>`,
    documents: `<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4M9.5 12h5M9.5 15.5h5"/>`,
    freelancers: `<rect x="9" y="3.5" width="6" height="9" rx="3"/><path d="M7 11.5a5 5 0 0 0 10 0M12 16.5V20M9 20h6"/>`,
    templates: `<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>`,
    campaigns: `<path d="M5 10v4h3l7 3.5V6.5L8 10z"/><path d="M16.5 10.2a3 3 0 0 1 0 3.6"/>`,
    sales: `<circle cx="8" cy="8" r="3"/><circle cx="16" cy="16" r="3"/><path d="M17.5 6.5l-11 11"/>`,
    services: `<circle cx="7" cy="7" r="2.2"/><circle cx="17" cy="7" r="2.2"/><circle cx="7" cy="17" r="2.2"/><circle cx="17" cy="17" r="2.2"/>`,
    sources: `<path d="M10 13.5a4 4 0 0 0 6 0l2-2a4 4 0 0 0-5.6-5.6L11 7.2"/><path d="M14 10.5a4 4 0 0 0-6 0l-2 2a4 4 0 0 0 5.6 5.6L13 16.8"/>`,
    feelings: `<path d="M12 19s-6.5-4-6.5-8.2A3.4 3.4 0 0 1 12 8.6a3.4 3.4 0 0 1 6.5 2.2C18.5 15 12 19 12 19z"/>`,
    users: `<circle cx="9" cy="9" r="2.6"/><circle cx="16" cy="10" r="2.1"/><path d="M4.5 18.5c.6-2.4 2.4-3.6 4.5-3.6s3.9 1.2 4.5 3.6M14 15c1.6.1 3 .9 3.6 2.8"/>`,
    departments: `<path d="M4.5 20V8.5L12 4.5l7.5 4V20"/><path d="M9.5 20v-5h5v5M4.5 12h15"/>`,
    "access-roles": `<path d="M12 3.5l7 2.5v6c0 4.2-2.8 6.8-7 8.5-4.2-1.7-7-4.3-7-8.5v-6z"/><path d="M9 12.2l2 2 4-4.2"/>`
  };

  function navIcon(id) {
    return `<svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[id] || ICONS.overview}</svg>`;
  }

  const state = { user: null, token: localStorage.getItem(tokenKey), saving: false };

  function toast(message, tone, existing) {
    const node = existing || document.createElement("div");
    const kind = tone === true ? "bad" : tone === false || tone === "ok" || tone == null ? "ok" : tone;
    node.className = "toast" + (kind === "bad" ? " bad" : kind === "pending" ? "" : " ok");
    node.textContent = message;
    if (!node.parentNode) $("#toasts").appendChild(node);
    clearTimeout(node._timer);
    node._timer = setTimeout(() => node.remove(), kind === "bad" ? 5600 : kind === "pending" ? 12000 : 3200);
    return node;
  }

  function hold(button, label) {
    if (!button) return () => {};
    const previous = button.textContent;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.textContent = label;
    return () => {
      button.disabled = false;
      button.removeAttribute("aria-busy");
      button.textContent = previous;
    };
  }

  function debounce(fn, wait = 320) {
    let timer = 0;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        requestAnimationFrame(() => fn(...args));
      }, wait);
    };
  }

  async function saveForm(ev, pending, success, work) {
    ev.preventDefault();
    if (state.saving) return;
    state.saving = true;
    const form = ev.target;
    const card = $("#modalCard");
    const button = form.querySelector("[type=submit]");
    const release = hold(button, pending);
    card?.classList.add("is-busy");
    const note = toast(pending, "pending");
    try {
      const refresh = await work(ev);
      toast(success, "ok", note);
      closeModal();
      keepSessionAlive();
      if (typeof refresh === "function") {
        try { await refresh(); } catch (error) {
          toast(error.message || "Saved, but the list could not refresh", true);
        }
      }
    } catch (error) {
      toast(error.message || "Could not complete that", true, note);
      release();
    } finally {
      state.saving = false;
      card?.classList.remove("is-busy");
    }
  }

  async function keepSessionAlive() {
    const token = state.token || localStorage.getItem(tokenKey);
    if (!token) return;
    try {
      const res = await FM.request("/api/auth/refresh", { method: "POST", token, timeoutMs: 15000 });
      if (res.data?.token) {
        state.token = res.data.token;
        localStorage.setItem(tokenKey, res.data.token);
        const next = Object.assign({}, user() || {}, res.data);
        state.user = next;
        localStorage.setItem(userKey, JSON.stringify(next));
      }
    } catch {
      // Stay on the current token; do not bounce the admin out for a soft refresh miss.
    }
  }

  function fileName(url) {
    try {
      const clean = String(url || "").split("?")[0];
      return decodeURIComponent(clean.split("/").pop() || "File");
    } catch {
      return "File";
    }
  }

  function fileKind(type, url) {
    const value = `${type || ""} ${url || ""}`.toLowerCase();
    if (value.includes("video") || /\.(mp4|webm|mov|m4v)(\b|$)/.test(value)) return "video";
    if (value.includes("pdf") || /\.(pdf|doc|docx|csv|xls|xlsx|ppt|pptx)(\b|$)/.test(value)) return "file";
    return "image";
  }

  function escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function fmt(value) {
    if (!value) return "—";
    const text = String(value).replace("T", " ");
    return text.length > 19 ? text.slice(0, 16) : text;
  }

  function pill(label, tone = "navy") {
    return `<span class="pill ${tone}">${escape(label)}</span>`;
  }

  function user() {
    try { return JSON.parse(localStorage.getItem(userKey) || "null"); } catch { return null; }
  }

  async function api(path, options = {}) {
    // Always rehydrate the token so a long upload/session never loses the signed-in state.
    const token = state.token || localStorage.getItem(tokenKey);
    if (token && token !== state.token) state.token = token;
    try {
      return await FM.request(path, Object.assign({
        token,
        timeoutMs: options.form ? 180000 : 45000
      }, options));
    } catch (error) {
      // Only force sign-out on a real auth failure, never on timeouts/network blips (no status).
      if (error.status === 401) {
        const message = String(error.message || "").toLowerCase();
        const authFailure = message.includes("sign in") || message.includes("unauthorized") || message.includes("token") || message.includes("expired");
        if (authFailure && !location.hash.includes("login")) {
          signOut(true);
          toast("Your session expired. Please sign in again.", true);
        }
      }
      throw error;
    }
  }

  function signOut(silent) {
    localStorage.removeItem(tokenKey);
    localStorage.removeItem(userKey);
    state.token = null;
    state.user = null;
    $("#shell").hidden = true;
    $("#login").hidden = false;
    if (!silent) toast("Signed out");
  }

  function personLabel(data) {
    if (!data) return "";
    if (data.role === "SUPER_ADMIN") return "Super admin";
    return data.accessRole || data.department || "Admin";
  }

  function signIn(data) {
    state.token = data.token;
    state.user = data;
    localStorage.setItem(tokenKey, data.token);
    localStorage.setItem(userKey, JSON.stringify(data));
    $("#login").hidden = true;
    $("#shell").hidden = false;
    $("#who").textContent = data.fullName + " · " + personLabel(data);
    renderNav();
    const currentId = (location.hash || "#/overview").replace(/^#\/?/, "").split("?")[0].split("/")[0] || "overview";
    if (!pageAllowed(currentId, data)) {
      if (location.hash !== "#/overview") {
        location.hash = "#/overview";
        return;
      }
    }
    scheduleRoute();
  }

  function pageAllowed(id, data) {
    if (!id || id === "overview") return true;
    const group = NAV.find(entry => entry.items.some(item => item.id === id));
    const item = group && group.items.find(entry => entry.id === id);
    if (!group || !item) return true;
    return allowed(item, group, data.role, new Set(data.permissions || []));
  }

  function allowed(item, group, role, perms) {
    if (group.super || item.super) return role === "SUPER_ADMIN";
    if (role === "SUPER_ADMIN") return true;
    if (!item.perm) return true;
    return perms.has(item.perm);
  }

  function renderNav() {
    const current = state.user || user() || {};
    const role = current.role;
    const perms = new Set(current.permissions || []);
    const drawer = $("#drawer");
    if (drawer && !drawer.querySelector(".brand")) {
      drawer.insertAdjacentHTML("afterbegin", `<a class="brand" href="#/overview" aria-label="Future Media"><img src="/assets/logo.png" alt="Future Media"></a>`);
    }
    $("#nav").innerHTML = NAV.map(group => {
      const items = group.items.filter(item => allowed(item, group, role, perms));
      if (!items.length) return "";
      const links = items.map(item => `<a href="#/${item.id}" data-id="${item.id}">${navIcon(item.id)}<span>${item.label}</span></a>`).join("");
      return `<div class="nav-group"><h4>${group.group}</h4>${links}</div>`;
    }).join("");
  }

  function setActive(id) {
    document.querySelectorAll("#nav a").forEach(link => link.classList.toggle("on", link.dataset.id === id));
    const item = NAV.flatMap(group => group.items).find(entry => entry.id === id);
    $("#crumb").textContent = item ? (NAV.find(group => group.items.includes(item))?.group || "Home") : "Home";
    $("#pageTitle").textContent = item ? item.label : "Dashboard";
  }

  function toolbar(title, actions = "") {
    return `<div class="toolbar"><div class="grow"><h2 style="font-size:18px">${title}</h2></div>${actions}</div>`;
  }

  function table(headers, rowsHtml) {
    if (!rowsHtml) return `<div class="empty">Nothing here yet.</div>`;
    return `<div class="card" style="overflow:auto"><table><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rowsHtml}</tbody></table></div>`;
  }

  function actions(id, extra = "") {
    return `<div class="row-actions">${extra}<button type="button" class="mini" data-view="${id}">View</button><button type="button" class="mini danger" data-del="${id}">Delete</button></div>`;
  }

  function openModal(html, wide) {
    $("#modalCard").className = "modal-card" + (wide ? " wide" : "");
    $("#modalCard").innerHTML = html;
    $("#modal").hidden = false;
  }

  function accessBoard(catalog, selected, hint = "Choose a role to fill these in, or pick the areas one by one.") {
    const groups = {};
    (catalog || []).forEach(entry => { (groups[entry.group] ||= []).push(entry); });
    const cards = Object.entries(groups).map(([group, items]) => {
      const chips = items.map(entry => `<label class="access-chip"><input type="checkbox" name="perm" value="${escape(entry.key)}" ${selected.has(entry.key) ? "checked" : ""}><span>${escape(entry.label)}</span></label>`).join("");
      return `<section class="perm-group"><header><h3>${escape(group)}</h3><button type="button" class="perm-all" data-perm-all>All</button></header><div class="checks">${chips}</div></section>`;
    }).join("");
    return `<div class="access-board full" id="permGrid">
      <div class="access-head"><b>What they can open</b><span id="permCount"></span></div>
      ${hint ? `<p class="access-hint">${hint}</p>` : ""}
      <div class="perm-grid">${cards}</div>
    </div>
    <p class="access-note full" id="superNote" hidden>Super admins can open every area.</p>`;
  }

  function bindAccessBoard(root) {
    const grid = root.querySelector("#permGrid");
    if (!grid) return () => {};
    const count = root.querySelector("#permCount");
    const refresh = () => {
      const boxes = [...grid.querySelectorAll("input[name=perm]")];
      const on = boxes.filter(box => box.checked).length;
      if (count) count.textContent = on + " of " + boxes.length + " selected";
      grid.querySelectorAll(".perm-group").forEach(group => {
        const groupBoxes = [...group.querySelectorAll("input[name=perm]")];
        const button = group.querySelector("[data-perm-all]");
        if (button) button.textContent = groupBoxes.every(box => box.checked) ? "Clear" : "All";
      });
    };
    grid.addEventListener("change", refresh);
    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-perm-all]");
      if (!button) return;
      const groupBoxes = [...button.closest(".perm-group").querySelectorAll("input[name=perm]")];
      const clear = groupBoxes.every(box => box.checked);
      groupBoxes.forEach(box => { box.checked = !clear; });
      refresh();
    });
    refresh();
    return refresh;
  }

  function closeModal() { $("#modal").hidden = true; }

  function field(label, name, value = "", type = "text", extra = "") {
    if (type === "textarea") return `<label class="full">${label}<textarea name="${name}" rows="5">${escape(value)}</textarea></label>`;
    if (type === "select") return `<label>${label}<select name="${name}">${extra}</select></label>`;
    if (type === "checkbox") return `<label><input type="checkbox" name="${name}" ${value ? "checked" : ""}> ${label}</label>`;
    if (type === "color") return `<label>${label}<span class="color"><input type="color" value="${escape(value || "#0b1f3a")}" data-color="${name}"><input name="${name}" value="${escape(value || "")}"></span></label>`;
    if (type === "file") {
      const accept = name === "images" || name === "image" || name === "logo" ? "accept=\"image/*\"" : name === "media" ? "accept=\"image/*,video/*,.pdf\"" : "";
      const multiple = name === "images" ? "multiple" : "";
      return `<label class="${extra}">${label}<input type="file" name="${name}" ${multiple} ${accept}></label>`;
    }
    return `<label>${label}<input name="${name}" type="${type}" value="${escape(value)}" ${extra}></label>`;
  }

  async function confirmDelete(path, label) {
    if (!confirm("Delete this " + label + "?")) return false;
    const note = toast("Deleting " + label + "…", "pending");
    await api(path, { method: "DELETE" });
    toast(label.charAt(0).toUpperCase() + label.slice(1) + " deleted", "ok", note);
    return true;
  }

  async function download(path, name) {
    const note = toast("Preparing download…", "pending");
    const response = await fetch(FM.base + path, { headers: { Authorization: "Bearer " + state.token } });
    if (!response.ok) {
      toast("Download failed", true, note);
      throw new Error("Download failed");
    }
    const header = response.headers.get("Content-Disposition") || "";
    const named = header.match(/filename="?([^";]+)"?/i);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = (named && named[1]) || name || "download";
    link.click();
    URL.revokeObjectURL(url);
    toast("Download started", "ok", note);
  }

  function dl(obj) {
    return `<div class="activity">` + Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== "")
      .map(([k, v]) => `<article><b>${escape(k)}</b><span>${escape(typeof v === "object" ? JSON.stringify(v) : v)}</span><span></span></article>`).join("") + `</div>`;
  }

  async function pageOverview() {
    const data = (await api("/api/dashboard/overview")).data || {};
    const k = data.kpis || {};
    const content = data.content || {};
    const sources = data.sources || [];
    const forms = sources.filter(s => s.kind !== "lead-source");
    const tags = sources.filter(s => s.kind === "lead-source");
    const bars = (rows) => {
      const max = Math.max(1, ...rows.map(s => Number(s.count || 0)));
      return rows.length ? rows.map(s => `
        <div class="bar"><span>${escape(s.name)}</span><i><em style="width:${Math.round((Number(s.count)/max)*100)}%"></em></i><b>${s.count}</b></div>
      `).join("") : "<p class='empty'>No inbound data yet.</p>";
    };
    view.innerHTML = `
      <div class="kpis">
        ${kpi("Captured people", k.capturedTotal, "All inbound forms")}
        ${kpi("Leads", k.leads, "Tagged by source")}
        ${kpi("Media audits", k.mediaAudits, "Campaign requests")}
        ${kpi("Applications", k.applications, "Vacancies")}
      </div>
      <div class="kpis">
        ${kpi("Contact Us", k.contacts)}
        ${kpi("Shopbeat", k.shopbeat)}
        ${kpi("Subscribers", k.activeSubscribers, k.subscribers + " total")}
        ${kpi("Gated downloads", k.gatedRequests)}
      </div>
      <div class="pipes">${(data.pipeline || []).map(p => `
        <a class="pipe" href="#/${p.id}"><span>${escape(p.name)}</span><b>${p.count}</b></a>
      `).join("")}</div>
      <div class="grid-2">
        <section class="card">
          <h2>Where people come from</h2>
          <p class="hint">Form channels</p>
          <div class="bars">${bars(forms)}</div>
          <p class="hint" style="margin-top:18px">Lead source tags</p>
          <div class="bars">${bars(tags)}</div>
        </section>
        <section class="card">
          <h2>Content health</h2>
          <div class="activity">
            <article><span>News live</span><b>${content.newsApproved || content.news || 0}</b><span>${content.news || 0} total</span></article>
            <article><span>Vacancies live</span><b>${content.vacanciesLive || 0}</b><span>${content.vacancies || 0} total</span></article>
            <article><span>Campaigns sent</span><b>${content.campaignsSent || 0}</b><span>${content.campaignsDraft || 0} drafts</span></article>
            <article><span>Gallery / events</span><b>${content.gallery || 0}</b><span>${content.events || 0} events</span></article>
            <article><span>Templates</span><b>${content.templates || 0}</b><span>${content.banners || 0} banners</span></article>
          </div>
        </section>
      </div>
      <section class="card">
        <h2>Recent activity</h2>
        <div class="activity">${(data.recent || []).map(item => `
          <article>
            ${pill(item.source, "red")}
            <div><b>${escape(item.name)}</b><div style="color:var(--muted);font-size:13px">${escape(item.email || item.detail || "")}</div></div>
            <span>${fmt(item.at)}</span>
          </article>
        `).join("") || "<p class='empty'>No recent captures.</p>"}</div>
      </section>`;
  }

  function kpi(label, value, hint = "") {
    return `<article class="kpi"><span>${label}</span><b>${value ?? 0}</b>${hint ? `<small>${hint}</small>` : ""}</article>`;
  }

  async function pageLeads() {
    const [leads, sources] = await Promise.all([
      api("/api/leads"),
      api("/api/leads/sources")
    ]);
    const sourceFilter = `<select id="sourceFilter"><option value="">All sources</option>${(sources.data || []).map(s => `<option value="${s.id}">${escape(s.name)}</option>`).join("")}</select>`;
    view.innerHTML = toolbar("Every captured lead, tagged by source", `<div class="filters">${sourceFilter}<input id="q" placeholder="Search"></div>`) +
      `<div id="leadTable"></div>`;
    const draw = async () => {
      const q = $("#q").value.trim();
      const sourceId = $("#sourceFilter").value;
      const res = sourceId ? await api("/api/leads/source/" + sourceId) : q ? await api("/api/leads/search?keyword=" + encodeURIComponent(q)) : leads;
      const rows = (res.data || []).map(row => `<tr>
        <td><b>${escape(row.name)}</b><div style="color:var(--muted)">${escape(row.email)}</div></td>
        <td>${escape(row.telephone)}</td>
        <td>${escape(row.company)}</td>
        <td>${pill(row.source?.name || "Unknown", "red")}</td>
        <td>${fmt(row.capturedDate)}</td>
        <td>${actions(row.id)}</td>
      </tr>`).join("");
      $("#leadTable").innerHTML = table(["Person", "Phone", "Company", "Source", "Captured", ""], rows);
    };
    $("#q").addEventListener("input", debounce(draw, 320));
    $("#sourceFilter").addEventListener("change", draw);
    $("#leadTable").addEventListener("click", async e => {
      const id = buttonFrom(e).dataset.view || buttonFrom(e).dataset.del;
      if (!id) return;
      if (buttonFrom(e).dataset.del) { if (await confirmDelete("/api/leads/" + id, "lead")) pageLeads(); return; }
      const item = (await api("/api/leads/" + id)).data;
      openModal(`<h2>${escape(item.name)}</h2>${dl({ Email: item.email, Phone: item.telephone, Company: item.company, Source: item.source?.name, Date: fmt(item.capturedDate) })}<div class="modal-actions"><button type="button" class="ghost" data-close>Close</button></div>`);
    });
    draw();
  }

  function listPage(opts) {
    return async function () {
      const res = await api(opts.path);
      const rows = (res.data || []).map(opts.row).join("");
      view.innerHTML = toolbar(opts.title, opts.action || "") + table(opts.headers, rows);
      view.onclick = async e => {
        if ("create" in buttonFrom(e).dataset) return opts.onCreate && opts.onCreate();
        const id = buttonFrom(e).dataset.view || buttonFrom(e).dataset.del || buttonFrom(e).dataset.act;
        if (!id) return;
        if (buttonFrom(e).dataset.del) { if (await confirmDelete(opts.path + "/" + id, opts.noun)) listPage(opts)(); return; }
        if (buttonFrom(e).dataset.act) return opts.onAct && opts.onAct(buttonFrom(e).dataset.act, buttonFrom(e).dataset.kind);
        const item = (await api(opts.path + "/" + id)).data;
        opts.onView(item);
      };
    };
  }

  const pageContacts = listPage({
    path: "/api/contact", noun: "contact", title: "Contact form submissions",
    headers: ["Person", "Company", "Brand / sales / service", "Date", ""],
    row: c => `<tr><td><b>${escape(c.name)}</b><div style="color:var(--muted)">${escape(c.email)} · ${escape(c.telephone)}</div></td><td>${escape(c.company)}</td><td>${pill("Contact Us","blue")} ${escape(c.brand?.name)} / ${escape(c.sales?.name)} / ${escape(c.service?.name)}</td><td>${fmt(c.submittedDate)}</td><td>${actions(c.id)}</td></tr>`,
    onView: c => openModal(`<h2>${escape(c.name)}</h2>${dl({ Email: c.email, Phone: c.telephone, Company: c.company, Brand: c.brand?.name, Sales: c.sales?.name, Service: c.service?.name, Source: "Contact Us", Sent: c.emailSent ? "Yes" : "No", Date: fmt(c.submittedDate) })}<div class="modal-actions"><button type="button" class="ghost" data-close>Close</button></div>`)
  });

  const pageAudits = listPage({
    path: "/api/media-audit", noun: "audit", title: "Media audit requests",
    headers: ["Person", "Campaign", "Audience / budget", "Date", ""],
    row: a => `<tr><td><b>${escape(a.name)}</b><div style="color:var(--muted)">${escape(a.email)}</div></td><td>${escape(a.campaignName)}<div style="color:var(--muted)">${escape(a.location)}</div></td><td>${pill("Media Audit","red")}<div>${escape(a.primaryAudience || "")}</div><div style="color:var(--muted)">${escape(a.advertisingBudget || "Budget skipped")}</div></td><td>${fmt(a.submittedDate)}</td><td>${actions(a.id)}</td></tr>`,
    onView: a => openModal(`<h2>${escape(a.campaignName)}</h2>${dl({
      Name: a.name, Email: a.email, Phone: a.telephone, Company: a.company, Location: a.location,
      Business: a.businessDescription, "Campaign type": a.campaignType, Other: a.campaignTypeOther,
      Audience: a.primaryAudience, Advertising: a.currentAdvertising, Timing: a.advertiseTimeline,
      Budget: a.advertisingBudget, Details: a.additionalDetails, Source: "Media Audit", Date: fmt(a.submittedDate)
    })}<div class="modal-actions"><button type="button" class="ghost" data-close>Close</button></div>`)
  });

  const pageShopbeat = listPage({
    path: "/api/shopbeat", noun: "request", title: "Shopbeat demo requests",
    headers: ["Person", "Feeling", "Company", "Date", ""],
    row: r => `<tr><td><b>${escape(r.name)}</b><div style="color:var(--muted)">${escape(r.email)}</div></td><td>${pill("Shopbeat","amber")} ${escape(r.feeling?.name)}</td><td>${escape(r.company)}</td><td>${fmt(r.submittedDate)}</td><td>${actions(r.id)}</td></tr>`,
    onView: r => openModal(`<h2>${escape(r.name)}</h2>${dl({ Email: r.email, Phone: r.telephone, Company: r.company, Feeling: r.feeling?.name, Inspiration: r.hasSoundInspiration ? r.soundInspiration : "No", Message: r.message, Source: "Shopbeat", Date: fmt(r.submittedDate) })}<div class="modal-actions"><button type="button" class="ghost" data-close>Close</button></div>`)
  });

  async function pageSubscribers() {
    const activeOnly = pageSubscribers.activeOnly;
    const res = await api(activeOnly ? "/api/subscriptions/active" : "/api/subscriptions");
    const rows = (res.data || []).map(s => `<tr>
      <td>${escape(s.fullName)}</td><td>${escape(s.email)}</td><td>${escape(s.language)}</td>
      <td>${s.active ? pill("Active","green") : pill("Unsubscribed","amber")}</td>
      <td>${fmt(s.subscribedDate)}</td>
      <td><div class="row-actions">${s.active ? `<button type="button" class="mini" data-act="${s.id}">Unsubscribe</button>` : ""}<button class="mini danger" data-del="${s.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Newsletter subscribers", `<button class="mini ${activeOnly ? "on" : ""}" id="activeOnly" type="button">${activeOnly ? "Show all" : "Active only"}</button>`) +
      table(["Name", "Email", "Language", "Status", "Date", ""], rows);
    $("#activeOnly").onclick = () => { pageSubscribers.activeOnly = !activeOnly; pageSubscribers(); };
    view.onclick = async e => {
      const id = buttonFrom(e).dataset.act || buttonFrom(e).dataset.del;
      if (!id) return;
      if (buttonFrom(e).dataset.del) { if (await confirmDelete("/api/subscriptions/" + id, "subscriber")) pageSubscribers(); return; }
      await api("/api/subscriptions/" + id + "/unsubscribe", { method: "PUT" });
      toast("Unsubscribed");
      pageSubscribers();
    };
  }

  async function pageDownloads() {
    const res = await api("/api/gated-documents/requests");
    const rows = (res.data || []).map(r => `<tr>
      <td><b>${escape(r.name)}</b><div style="color:var(--muted)">${escape(r.email)}</div></td>
      <td>${pill("Gated download","blue")} ${escape(r.document?.title)}</td>
      <td>${escape(r.company)}</td>
      <td>${r.emailSent ? pill("Emailed","green") : pill("Pending","amber")}</td>
      <td>${fmt(r.submittedDate)}</td>
    </tr>`).join("");
    view.innerHTML = toolbar("People who requested a document") + table(["Person", "Document / source", "Company", "Email", "Date"], rows);
  }

  async function pageApplications() {
    const vacancies = (await api("/api/vacancies")).data || [];
    view.innerHTML = toolbar("Vacancy applications", `<div class="filters"><input id="q" placeholder="Search applicants"><select id="vacancyFilter"><option value="">All roles</option>${vacancies.map(v => `<option value="${v.id}">${escape(v.title)}</option>`).join("")}</select></div>`) + `<div id="appTable"></div>`;
    const draw = async () => {
      const q = $("#q").value.trim();
      const vacancyId = $("#vacancyFilter").value;
      const res = vacancyId
        ? await api("/api/applications/vacancy/" + vacancyId)
        : q
          ? await api("/api/applications/search?keyword=" + encodeURIComponent(q))
          : await api("/api/applications");
      const rows = (res.data || []).map(a => `<tr>
        <td><b>${escape(a.name)} ${escape(a.surname)}</b><div class="muted">${escape(a.email || "")}</div></td>
        <td>${pill("Application","navy")} ${escape(a.vacancy?.title || a.roleTitle || "Removed vacancy")}</td>
        <td>${escape(a.telephone || "—")}</td>
        <td>${escape(a.highestQualification)}</td>
        <td>${a.namibian ? "Namibian" : "Other"}</td>
        <td>${fmt(a.appliedDate)}</td>
        <td><div class="row-actions"><button type="button" class="mini" data-view="${a.id}">View</button><button type="button" class="mini" data-cv="${a.id}">CV</button><button class="mini danger" data-del="${a.id}">Delete</button></div></td>
      </tr>`).join("");
      $("#appTable").innerHTML = table(["Applicant", "Role", "Phone", "Qualification", "Nationality", "Date", ""], rows);
    };
    $("#q").addEventListener("input", debounce(draw, 320));
    $("#vacancyFilter").addEventListener("change", draw);
    $("#appTable").addEventListener("click", async e => {
      const id = buttonFrom(e).dataset.view || buttonFrom(e).dataset.del || buttonFrom(e).dataset.cv;
      if (!id) return;
      if (buttonFrom(e).dataset.del) { if (await confirmDelete("/api/applications/" + id, "application")) pageApplications(); return; }
      if (buttonFrom(e).dataset.cv) { await download("/api/applications/" + id + "/cv", "cv"); return; }
      const item = (await api("/api/applications/" + id)).data;
      const inbox = item.vacancy?.notificationEmail
        ? `${item.vacancy.notificationEmail} and vacancies@futuremedia.com.na`
        : "vacancies@futuremedia.com.na";
      openModal(`<h2>${escape(item.name)} ${escape(item.surname)}</h2>${dl({ Role: item.vacancy?.title || item.roleTitle || "Removed vacancy", "Sent to": inbox, Email: item.email || "—", Telephone: item.telephone || "—", DOB: item.dateOfBirth, Qualification: item.highestQualification, Experience: item.workExperience, Namibian: item.namibian ? "Yes" : "No", Date: fmt(item.appliedDate) })}<div class="modal-actions"><button type="button" class="ghost" data-close>Close</button><button data-cv="${item.id}">Download CV</button></div>`);
    });
    draw();
  }

  async function pageFreelancerApplications() {
    const roles = (await api("/api/freelancers")).data || [];
    view.innerHTML = toolbar("Freelancer applications", `<div class="filters"><input id="q" placeholder="Search applicants"><select id="roleFilter"><option value="">All roles</option>${roles.map(role => `<option value="${role.id}">${escape(role.title)}</option>`).join("")}</select></div>`) + `<div id="appTable"></div>`;
    const draw = async () => {
      const q = $("#q").value.trim();
      const roleId = $("#roleFilter").value;
      const res = roleId
        ? await api("/api/freelancer-applications/role/" + roleId)
        : q
          ? await api("/api/freelancer-applications/search?keyword=" + encodeURIComponent(q))
          : await api("/api/freelancer-applications");
      const rows = (res.data || []).map(a => `<tr>
        <td><b>${escape(a.name)} ${escape(a.surname)}</b><div style="color:var(--muted)">${escape(a.email)}</div></td>
        <td>${pill("Freelancer","blue")} ${escape(a.role?.title)}</td>
        <td>${escape(a.skill)}</td>
        <td>${a.namibian ? "Namibian" : "Other"}</td>
        <td>${fmt(a.appliedDate)}</td>
        <td><div class="row-actions"><button type="button" class="mini" data-view="${a.id}">View</button><button type="button" class="mini" data-fcv="${a.id}">CV</button><button type="button" class="mini danger" data-del="${a.id}">Delete</button></div></td>
      </tr>`).join("");
      $("#appTable").innerHTML = table(["Applicant", "Role / source", "Skill", "Nationality", "Date", ""], rows);
    };
    $("#q").addEventListener("input", debounce(draw, 320));
    $("#roleFilter").addEventListener("change", draw);
    $("#appTable").addEventListener("click", async e => {
      const target = buttonFrom(e);
      const id = target.dataset.view || target.dataset.del || target.dataset.fcv;
      if (!id) return;
      if (target.dataset.del) { if (await confirmDelete("/api/freelancer-applications/" + id, "application")) pageFreelancerApplications(); return; }
      if (target.dataset.fcv) { await download("/api/freelancer-applications/" + id + "/cv", "cv"); return; }
      const item = (await api("/api/freelancer-applications/" + id)).data;
      openModal(`<h2>${escape(item.name)} ${escape(item.surname)}</h2>${dl({ Role: item.role?.title, Email: item.email, Phone: item.telephone, Based: item.location, Skill: item.skill, Experience: item.experience, Namibian: item.namibian ? "Yes" : "No", Date: fmt(item.appliedDate) })}<div class="modal-actions"><button type="button" class="ghost" data-close>Close</button><button type="button" data-fcv="${item.id}">Download CV</button></div>`);
    });
    draw();
  }

  function mediaCell(url, type, label) {
    if (!url && !label) return `<span class="file-miss">No file</span>`;
    if (!url && label) return `<span class="file-chip">${escape(label)}</span>`;
    const src = escape(FM.fileUrl(url));
    const kind = fileKind(type, url);
    if (kind === "video") {
      return `<video class="list-media" src="${src}" muted playsinline controls preload="metadata" onerror="this.outerHTML='<span class=&quot;file-miss&quot;>Video unavailable</span>'"></video>`;
    }
    if (kind === "file") {
      return `<a class="file-chip" href="${src}" target="_blank" rel="noopener">${escape(label || fileName(url))}</a>`;
    }
    return `<a class="media-link" href="${src}" target="_blank" rel="noopener"><img class="list-media" src="${src}" alt="" loading="lazy" onerror="this.classList.add('contain'); this.onerror=function(){this.closest('.media-link').outerHTML='<span class=&quot;file-miss&quot;>Preview unavailable</span>'}"></a>`;
  }

  function currentFile(item) {
    if (!item) return "";
    const path = item.mediaPath || item.imagePath || null;
    const label = item.originalFileName || null;
    if (!path && !label) return "";
    return `<div class="current-file full"><span>Current file</span>${mediaCell(path, item.mediaType || item.contentType, label)}</div>`;
  }

  async function pageNews() {
    const filter = pageNews.filter || "all";
    const path = filter === "mine" ? "/api/news/my" : "/api/news";
    const res = await api(path);
    const rows = (res.data || []).map(n => `<tr>
      <td>${mediaCell(n.mediaPath, n.mediaType)}</td>
      <td><b>${escape(n.title)}</b></td>
      <td>${pill("Live", "green")}</td>
      <td>${escape(n.createdBy?.fullName)}</td>
      <td>${fmt(n.createdDate)}</td>
      <td><div class="row-actions">
        <button type="button" class="mini" data-edit="${n.id}">Edit</button>
        <button class="mini danger" data-del="${n.id}">Delete</button>
      </div></td>
    </tr>`).join("");
    view.innerHTML = toolbar("News", `<div class="filters">
      <button class="mini ${filter === "all" ? "on" : ""}" data-filter="all">All</button>
      <button class="mini ${filter === "mine" ? "on" : ""}" data-filter="mine">Mine</button>
    </div><button type="button" class="btn" data-create style="width:auto">New story</button>`) + table(["", "Title", "Status", "Author", "Date", ""], rows);
    view.onclick = async e => {
      if (buttonFrom(e).dataset.filter) { pageNews.filter = buttonFrom(e).dataset.filter; return pageNews(); }
      if ("create" in buttonFrom(e).dataset) return newsForm();
      const id = buttonFrom(e).dataset.edit || buttonFrom(e).dataset.del;
      if (!id) return;
      if (buttonFrom(e).dataset.del) { if (await confirmDelete("/api/news/" + id, "story")) pageNews(); return; }
      newsForm((await api("/api/news/" + id)).data);
    };
  }

  function newsForm(item) {
    openModal(`<h2>${item ? "Edit story" : "New story"}</h2><form id="mform" class="form-grid">
      ${field("Title", "title", item?.title || "", "text")}
      ${currentFile(item)}
      ${field(item ? "Replace media" : "Media", "media", "", "file")}
      ${field("Description", "description", item?.description || "", "textarea")}
      <div class="modal-actions full"><button type="button" class="ghost" data-close type="button">Cancel</button><button type="submit">${item ? "Update" : "Publish"}</button></div>
    </form>`);
    $("#mform").onsubmit = ev => saveForm(ev, item ? "Updating story…" : "Publishing story…", item ? "Story updated" : "Story published live", async () => {
      const fd = new FormData(ev.target);
      if (!item && !fd.get("media")?.size) throw new Error("Choose an image or video for this story");
      if (item && !fd.get("media")?.size) fd.delete("media");
      await api(item ? "/api/news/" + item.id : "/api/news", { method: item ? "PUT" : "POST", form: true, body: fd });
      return pageNews;
    });
  }

  async function simpleMediaPage(cfg) {
    const res = await api(cfg.path);
    const rows = (res.data || []).map(cfg.row).join("");
    view.innerHTML = toolbar(cfg.title, `<button type="button" class="btn" data-create style="width:auto">${cfg.createLabel}</button>`) + table(cfg.headers, rows);
    view.onclick = async e => {
      if ("create" in buttonFrom(e).dataset) return cfg.form();
      const id = buttonFrom(e).dataset.edit || buttonFrom(e).dataset.del || buttonFrom(e).dataset.act;
      if (!id) return;
      if (buttonFrom(e).dataset.del) { if (await confirmDelete(cfg.deletePath(id), cfg.noun)) simpleMediaPage(cfg); return; }
      if (buttonFrom(e).dataset.kind) return cfg.onAct(id, buttonFrom(e).dataset.kind);
      cfg.form((await api(cfg.itemPath(id))).data);
    };
  }

  function multipartForm(title, fields, onSubmit) {
    openModal(`<h2>${title}</h2><form id="mform" class="form-grid">${fields}<div class="modal-actions full"><button type="button" class="ghost" data-close type="button">Cancel</button><button type="submit">Save</button></div></form>`);
    $("#mform").onsubmit = onSubmit;
  }

  const pageEvents = () => simpleMediaPage({
    path: "/api/events", noun: "event", title: "Events", createLabel: "New event",
    headers: ["", "Title", "Date", ""],
    row: e => `<tr><td>${mediaCell(e.mediaPath, e.mediaType)}</td><td>${escape(e.title)}</td><td>${fmt(e.createdDate)}</td><td><div class="row-actions"><button type="button" class="mini" data-edit="${e.id}">Edit</button><button class="mini danger" data-del="${e.id}">Delete</button></div></td></tr>`,
    deletePath: id => "/api/events/" + id, itemPath: id => "/api/events/" + id,
    form: item => multipartForm(item ? "Edit event" : "New event",
      field("Title", "title", item?.title || "") + currentFile(item) + field(item ? "Replace media" : "Media", "media", "", "file") + field("Description", "description", item?.description || "", "textarea"),
      ev => saveForm(ev, "Saving event…", item ? "Event updated" : "Event created", async () => {
        const fd = new FormData(ev.target);
        if (!item && !fd.get("media")?.size) throw new Error("Choose an image or video for this event");
        if (item && !fd.get("media")?.size) fd.delete("media");
        await api(item ? "/api/events/" + item.id : "/api/events", { method: item ? "PUT" : "POST", form: true, body: fd });
        return pageEvents;
      }))
  });

  async function pageGallery() {
    const [imagesRes, categoriesRes] = await Promise.all([
      api("/api/gallery"),
      api("/api/gallery/categories")
    ]);
    const categories = categoriesRes.data || [];
    const nameOf = id => categories.find(category => String(category.id) === String(id))?.name || "Uncategorised";
    const rows = (imagesRes.data || []).map(image => `<tr>
      <td>${mediaCell(image.imagePath)}</td>
      <td>${escape(image.title || "Photo")}</td>
      <td>${escape(nameOf(image.category?.id))}</td>
      <td>${fmt(image.createdDate)}</td>
      <td><div class="row-actions"><button type="button" class="mini" data-edit="${image.id}">Edit</button><button class="mini danger" data-del="${image.id}">Delete</button></div></td>
    </tr>`).join("");
    const cats = categories.map(category => `<tr>
      <td><b>${escape(category.name)}</b><div style="color:var(--muted)">${escape(category.blurb || "")}</div></td>
      <td><div class="row-actions"><button type="button" class="mini" data-cat="${category.id}">Edit</button><button class="mini danger" data-catdel="${category.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Gallery", `<button type="button" class="ghost" data-newcat>New category</button><button type="button" class="btn" data-create style="width:auto">Upload photos</button>`)
      + `<div class="grid-2"><div class="card"><h2>Categories</h2>${table(["Category", ""], cats)}</div><div class="card"><h2>Photos</h2>${table(["", "Title", "Category", "Date", ""], rows)}</div></div>`;
    const categoryOptions = categories.map(category => `<option value="${category.id}">${escape(category.name)}</option>`).join("");
    const openPhoto = item => multipartForm(item ? "Edit photo" : "Upload photos",
      `<label>Category<select name="categoryId"><option value="">Uncategorised</option>${categoryOptions}</select></label>` +
      field("Title", "title", item?.title || "") +
      (item ? currentFile(item) : "") +
      field(item ? "Replace image" : "Images", item ? "image" : "images", "", "file", "full"),
      ev => saveForm(ev, "Saving photos…", item ? "Photo updated" : "Photos uploaded", async () => {
        const fd = new FormData(ev.target);
        if (!item && !(ev.target.images?.files || []).length) throw new Error("Choose at least one image");
        if (item) {
          fd.append("updateCategory", "true");
          if (!fd.get("image")?.size) fd.delete("image");
          await api("/api/gallery/" + item.id, { method: "PUT", form: true, body: fd });
        } else {
          const files = ev.target.images.files;
          if (files.length === 1) {
            const single = new FormData();
            if (fd.get("title")) single.append("title", fd.get("title"));
            if (fd.get("categoryId")) single.append("categoryId", fd.get("categoryId"));
            single.append("image", files[0]);
            await api("/api/gallery/single", { method: "POST", form: true, body: single });
          } else {
            const multi = new FormData();
            if (fd.get("title")) multi.append("title", fd.get("title"));
            if (fd.get("categoryId")) multi.append("categoryId", fd.get("categoryId"));
            [...files].forEach(file => multi.append("images", file));
            await api("/api/gallery/multiple", { method: "POST", form: true, body: multi });
          }
        }
        return pageGallery;
      }));
    const openCategory = item => {
      openModal(`<h2>${item ? "Edit category" : "New category"}</h2><form id="mform">${field("Name", "name", item?.name || "")}${field("Description", "blurb", item?.blurb || "", "textarea")}<div class="modal-actions"><button type="button" class="ghost" data-close>Cancel</button><button type="submit">Save</button></div></form>`);
      $("#mform").onsubmit = ev => saveForm(ev, "Saving category…", "Category saved", async () => {
        const body = Object.fromEntries(new FormData(ev.target).entries());
        if (!body.name) throw new Error("Name is required");
        await api(item ? "/api/gallery/categories/" + item.id : "/api/gallery/categories", { method: item ? "PUT" : "POST", body });
        return pageGallery;
      });
    };
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) return openPhoto(null);
      if ("newcat" in btn.dataset) return openCategory(null);
      if (btn.dataset.cat) return openCategory(categories.find(category => String(category.id) === btn.dataset.cat));
      if (btn.dataset.catdel) { if (await confirmDelete("/api/gallery/categories/" + btn.dataset.catdel, "category")) pageGallery(); return; }
      if (btn.dataset.edit) {
        const item = (imagesRes.data || []).find(image => String(image.id) === btn.dataset.edit);
        openPhoto(item);
        const select = document.querySelector("#mform select[name=categoryId]");
        if (select && item?.category?.id) select.value = String(item.category.id);
        return;
      }
      if (btn.dataset.del && await confirmDelete("/api/gallery/" + btn.dataset.del, "photo")) pageGallery();
    };
  }

  async function pageVacancies() {
    const [vacanciesRes, appsRes] = await Promise.all([
      api("/api/vacancies"),
      api("/api/applications").catch(() => ({ data: [] }))
    ]);
    const apps = appsRes.data || [];
    const counts = apps.reduce((map, app) => {
      const id = app.vacancy?.id;
      if (id != null) map[id] = (map[id] || 0) + 1;
      return map;
    }, {});
    const vacancyStatus = v => {
      if (!v.published) return pill("Hidden", "amber");
      if (v.scheduledPublishDate && String(v.scheduledPublishDate) > new Date().toISOString().slice(0, 10)) {
        return pill("Scheduled " + v.scheduledPublishDate, "amber");
      }
      return pill("Live", "green");
    };
    view.innerHTML = toolbar("Vacancies", `<button type="button" class="btn" data-create style="width:auto">New vacancy</button>`) +
      table(["", "Role", "Status", "Apps", "Closes", ""], (vacanciesRes.data || []).map(v => `<tr>
        <td>${v.mediaPath ? mediaCell(v.mediaPath, v.mediaType) : "—"}</td>
        <td><b>${escape(v.title)}</b><div style="color:var(--muted);font-size:12px">${escape(v.notificationEmail || "Add a redirect email")}</div>${v.scheduledPublishDate ? `<div style="color:var(--muted);font-size:12px">Goes live ${escape(v.scheduledPublishDate)}</div>` : ""}</td>
        <td>${vacancyStatus(v)}</td>
        <td><button type="button" class="mini" data-apps="${v.id}">${counts[v.id] || 0}</button></td>
        <td>${v.closingDate || "—"}</td>
        <td><div class="row-actions"><button type="button" class="mini" data-act="${v.id}" data-kind="${v.published ? "unpublish" : "publish"}">${v.published ? "Unpublish" : "Publish"}</button><button type="button" class="mini" data-edit="${v.id}">Edit</button><button class="mini danger" data-del="${v.id}">Delete</button></div></td>
      </tr>`).join(""));
    const openVacancyForm = item => multipartForm(item ? "Edit vacancy" : "New vacancy",
      field("Title", "title", item?.title || "", "text", "required") +
      field("Redirect Email", "notificationEmail", item?.notificationEmail || "", "email", "required placeholder=\"hiring@futuremedia.com.na\"") +
      `<p class="full" style="margin:-4px 0 10px;color:var(--muted);font-size:13px;font-weight:500">Every application is emailed to vacancies@futuremedia.com.na and to this address.</p>` +
      field("Closing date", "closingDate", item?.closingDate || "", "date") +
      field("Schedule publish date", "scheduledPublishDate", item?.scheduledPublishDate || "", "date") +
      `<p class="full" style="margin:-4px 0 10px;color:var(--muted);font-size:13px;font-weight:500">Leave schedule empty to post now. Pick a future date to publish automatically on that day.</p>` +
      (item?.mediaPath ? currentFile(item) : "") +
      field(item?.mediaPath ? "Replace image / PDF (optional)" : "Image / PDF (optional)", "media", "", "file") +
      `<label>Published <select name="published"><option value="true" ${item?.published !== false ? "selected" : ""}>Yes</option><option value="false" ${item?.published === false ? "selected" : ""}>No</option></select></label>` +
      field("Description", "description", item?.description || "", "textarea"),
      ev => saveForm(ev, "Saving vacancy…", item ? "Vacancy updated" : "Vacancy created", async () => {
        const fd = new FormData(ev.target);
        if (!fd.get("media")?.size) fd.delete("media");
        const closing = fd.get("closingDate");
        if (closing == null || String(closing).trim() === "") fd.delete("closingDate");
        // Always send schedule field so clearing the date removes a previous schedule.
        if (!fd.has("scheduledPublishDate")) fd.set("scheduledPublishDate", "");
        await api(item ? "/api/vacancies/" + item.id : "/api/vacancies", { method: item ? "PUT" : "POST", form: true, body: fd });
        return pageVacancies;
      }));
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) { openVacancyForm(null); return; }
      if (btn.dataset.apps) { location.hash = "#/applications"; return; }
      if (btn.dataset.act) {
        const note = toast(btn.dataset.kind === "publish" ? "Publishing vacancy…" : "Hiding vacancy…", "pending");
        try {
          await api("/api/vacancies/" + btn.dataset.act + "/" + btn.dataset.kind, { method: "PUT" });
          toast(btn.dataset.kind === "publish" ? "Vacancy is live" : "Vacancy hidden", "ok", note);
          pageVacancies();
        } catch (error) {
          toast(error.message || "Could not update this vacancy", true, note);
        }
        return;
      }
      if (btn.dataset.edit) {
        const item = (await api("/api/vacancies/" + btn.dataset.edit)).data;
        openVacancyForm(item);
        return;
      }
      if (btn.dataset.del) {
        if (await confirmDelete("/api/vacancies/" + btn.dataset.del, "vacancy")) pageVacancies();
      }
    };
  }

  const pageFreelancers = () => simpleMediaPage({
    path: "/api/freelancers", noun: "role", title: "Freelancer roles", createLabel: "New role",
    headers: ["Role", "Status", "Closes", ""],
    row: role => `<tr><td><b>${escape(role.title)}</b></td><td>${role.published ? pill("Live","green") : pill("Hidden","amber")}</td><td>${role.closingDate || "—"}</td><td><div class="row-actions"><button type="button" class="mini" data-act="${role.id}" data-kind="${role.published ? "unpublish" : "publish"}">${role.published ? "Unpublish" : "Publish"}</button><button type="button" class="mini" data-edit="${role.id}">Edit</button><button type="button" class="mini danger" data-del="${role.id}">Delete</button></div></td></tr>`,
    deletePath: id => "/api/freelancers/" + id, itemPath: id => "/api/freelancers/" + id,
    onAct: async (id, kind) => {
      const note = toast(kind === "publish" ? "Publishing role…" : "Hiding role…", "pending");
      await api("/api/freelancers/" + id + "/" + kind, { method: "PUT" });
      toast(kind === "publish" ? "Role is live" : "Role hidden", "ok", note);
      pageFreelancers();
    },
    form: item => {
      openModal(`<h2>${item ? "Edit role" : "New freelancer role"}</h2><form id="mform" class="form-grid">
        ${field("Title", "title", item?.title || "")}
        ${field("Closing date", "closingDate", item?.closingDate || "", "date")}
        <label>Published <select name="published"><option value="true" ${item?.published !== false ? "selected" : ""}>Yes</option><option value="false" ${item?.published === false ? "selected" : ""}>No</option></select></label>
        ${field("Description", "description", item?.description || "", "textarea")}
        <div class="modal-actions full"><button type="button" class="ghost" data-close>Cancel</button><button type="submit">Save</button></div>
      </form>`);
      $("#mform").onsubmit = ev => saveForm(ev, "Saving role…", item ? "Role updated" : "Role created", async () => {
        const body = Object.fromEntries(new FormData(ev.target).entries());
        if (!body.title) throw new Error("Title is required");
        body.published = body.published !== "false";
        await api(item ? "/api/freelancers/" + item.id : "/api/freelancers", { method: item ? "PUT" : "POST", body });
        return pageFreelancers;
      });
    }
  });

  const pageBanners = () => simpleMediaPage({
    path: "/api/banners", noun: "banner", title: "Banners", createLabel: "New banner",
    headers: ["", "Title", "Status", ""],
    row: b => `<tr><td>${mediaCell(b.imagePath)}</td><td>${escape(b.title)}</td><td>${b.active ? pill("Active","green") : pill("Off","amber")}</td><td><div class="row-actions"><button type="button" class="mini" data-edit="${b.id}">Edit</button><button class="mini danger" data-del="${b.id}">Delete</button></div></td></tr>`,
    deletePath: id => "/api/banners/" + id, itemPath: id => "/api/banners/" + id,
    form: item => multipartForm(item ? "Edit banner" : "New banner",
      field("Title", "title", item?.title || "") + currentFile(item) + field(item ? "Replace image" : "Image", "image", "", "file") +
      (item ? `<label>Active <select name="active"><option value="true" ${item.active ? "selected" : ""}>Yes</option><option value="false">No</option></select></label>` : "") +
      field("Description", "description", item?.description || "", "textarea"),
      ev => saveForm(ev, "Saving banner…", item ? "Banner updated" : "Banner created", async () => {
        const fd = new FormData(ev.target);
        if (!item && !fd.get("image")?.size) throw new Error("Choose a banner image");
        if (item && !fd.get("image")?.size) fd.delete("image");
        await api(item ? "/api/banners/" + item.id : "/api/banners", { method: item ? "PUT" : "POST", form: true, body: fd });
        return pageBanners;
      }))
  });

  const pageDocuments = () => simpleMediaPage({
    path: "/api/gated-documents", noun: "document", title: "Gated documents", createLabel: "Upload document",
    headers: ["File", "Title", "Status", "Date", ""],
    row: d => `<tr><td>${mediaCell(null, d.contentType, d.originalFileName || "Document")}</td><td><b>${escape(d.title)}</b><div style="color:var(--muted)">${escape(d.description || "")}</div></td><td>${d.active ? pill("Live","green") : pill("Hidden","amber")}</td><td>${fmt(d.createdDate)}</td><td><div class="row-actions"><button type="button" class="mini" data-reqs="${d.id}">Requests</button><button type="button" class="mini" data-file="${d.id}">Download</button><button type="button" class="mini" data-edit="${d.id}">Edit</button><button class="mini danger" data-del="${d.id}">Delete</button></div></td></tr>`,
    deletePath: id => "/api/gated-documents/" + id, itemPath: id => "/api/gated-documents/" + id,
    form: item => multipartForm(item ? "Edit document" : "Upload document",
      field("Public title", "title", item?.title || "") + currentFile(item) + field(item ? "Replace file" : "File", "file", "", "file") +
      (item ? `<label>Active <select name="active"><option value="true" ${item.active ? "selected" : ""}>Yes</option><option value="false">No</option></select></label>` : "") +
      field("Description", "description", item?.description || "", "textarea"),
      ev => saveForm(ev, "Uploading document…", item ? "Document updated" : "Document uploaded", async () => {
        const fd = new FormData(ev.target);
        if (!item && !fd.get("file")?.size) throw new Error("Choose the document file to upload");
        if (!String(fd.get("title") || "").trim()) throw new Error("A public title is required");
        if (item && !fd.get("file")?.size) fd.delete("file");
        await api(item ? "/api/gated-documents/" + item.id : "/api/gated-documents", { method: item ? "PUT" : "POST", form: true, body: fd });
        return pageDocuments;
      }))
  });

  let pressTarget = null;
  let shieldCloseUntil = 0;
  document.addEventListener("pointerdown", e => { pressTarget = e.target; }, true);
  document.addEventListener("change", e => {
    const field = e.target;
    if (!field.closest || !field.closest("#modalCard")) return;
    if (field.matches("select, input[type=color], input[type=date], input[type=file], input[type=datetime-local]")) {
      shieldCloseUntil = Date.now() + 600;
    }
  }, true);

  document.body.addEventListener("click", async e => {
    const pressed = pressTarget;
    const mouseClick = e.detail > 0;
    const startedInForm = pressed && pressed.closest && pressed.closest("#modalCard");
    const closeControl = e.target.closest ? e.target.closest("[data-close]") : null;
    const pressedClose = pressed && pressed.closest ? pressed.closest("[data-close]") : null;
    const pressedBackdrop = pressed && pressed.id === "modal";
    const shielded = Date.now() < shieldCloseUntil;
    if (!shielded && closeControl && (!mouseClick || pressedClose)) closeModal();
    else if (!shielded && !startedInForm && e.target.id === "modal" && (!mouseClick || pressedBackdrop)) closeModal();
    if (buttonFrom(e).dataset.file) { e.stopPropagation(); await download("/api/gated-documents/" + buttonFrom(e).dataset.file + "/file", "document"); }
    if (buttonFrom(e).dataset.reqs) {
      const res = await api("/api/gated-documents/" + buttonFrom(e).dataset.reqs + "/requests");
      openModal(`<h2>Download requests</h2>${table(["Name","Email","Company","Date"], (res.data || []).map(r => `<tr><td>${escape(r.name)}</td><td>${escape(r.email)}</td><td>${escape(r.company)}</td><td>${fmt(r.submittedDate)}</td></tr>`).join(""))}<div class="modal-actions"><button type="button" class="ghost" data-close>Close</button></div>`);
    }
    if (buttonFrom(e).dataset.cv) { try { await download("/api/applications/" + buttonFrom(e).dataset.cv + "/cv", "cv"); } catch (err) { toast(err.message, true); } }
    if (buttonFrom(e).dataset.fcv) { try { await download("/api/freelancer-applications/" + buttonFrom(e).dataset.fcv + "/cv", "cv"); } catch (err) { toast(err.message, true); } }
  });

  function catalogPage(cfg) {
    return async function () {
      const res = await api(cfg.path);
      const rows = (res.data || []).map(item => `<tr>
        <td>${escape(item.name)}</td>
        <td>${item.active !== false ? pill("Active","green") : pill("Off","amber")}</td>
        <td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td>
      </tr>`).join("");
      view.innerHTML = toolbar(cfg.title, `<button type="button" class="btn" data-create style="width:auto">Add</button>`) + table(["Name", "Status", ""], rows);
      view.onclick = async e => {
        if ("create" in buttonFrom(e).dataset) return catalogForm(cfg);
        const id = buttonFrom(e).dataset.edit || buttonFrom(e).dataset.del;
        if (!id) return;
        if (buttonFrom(e).dataset.del) { if (await confirmDelete(cfg.path + "/" + id, cfg.noun)) catalogPage(cfg)(); return; }
        const loaded = (await api(cfg.path + "/" + id)).data;
        catalogForm(cfg, loaded || (res.data || []).find(item => String(item.id) === String(id)));
      };
    };
  }

  function catalogForm(cfg, item) {
    openModal(`<h2>${item ? "Edit" : "Add"} ${cfg.noun}</h2><form id="mform">
      ${field("Name", "name", item?.name || "")}
      ${item ? `<label>Active <select name="active"><option value="true" ${item.active !== false ? "selected" : ""}>Yes</option><option value="false">No</option></select></label>` : ""}
      <div class="modal-actions"><button type="button" class="ghost" data-close type="button">Cancel</button><button type="submit">Save</button></div>
    </form>`);
    $("#mform").onsubmit = async ev => {
      ev.preventDefault();
      return saveForm(ev, "Saving…", item ? cfg.noun + " updated" : cfg.noun + " added", async () => {
        const body = Object.fromEntries(new FormData(ev.target).entries());
        if (!String(body.name || "").trim()) throw new Error("Name is required");
        await api(item ? cfg.path + "/" + item.id : cfg.path, { method: item ? "PUT" : "POST", body });
        return () => catalogPage(cfg)();
      });
    };
  }

  const pageBrands = pageBrandDesk;
  const pageSales = catalogPage({ path: "/api/sales", title: "Sales options", noun: "sales option" });
  const pageServices = catalogPage({ path: "/api/services", title: "Services", noun: "service" });
  const pageSources = catalogPage({ path: "/api/leads/sources", title: "Lead sources", noun: "source" });
  const pageFeelings = catalogPage({ path: "/api/shopbeat/feelings", title: "Shopbeat feelings", noun: "feeling" });

  async function pageUsers() {
    view.innerHTML = toolbar("Users", `<div class="filters"><input id="q" placeholder="Search users"></div><button type="button" class="btn" data-create style="width:auto">New user</button>`) + `<div id="userTable"></div>`;
    const draw = async () => {
      const q = $("#q").value.trim();
      const res = q ? await api("/api/users/search?keyword=" + encodeURIComponent(q)) : await api("/api/users");
      const rows = (res.data || []).map(u => `<tr>
        <td>${escape(u.fullName)}</td><td>${escape(u.email)}</td>
        <td>${u.role === "SUPER_ADMIN" ? pill("Super admin", "red") : pill(u.accessRole || "Staff")}</td>
        <td>${escape(u.department || "—")}</td>
        <td>${u.enabled ? pill("Enabled","green") : pill("Disabled","red")}</td>
        <td><div class="row-actions">
          <button type="button" class="mini" data-act="${u.id}" data-kind="${u.enabled ? "disable" : "enable"}">${u.enabled ? "Disable" : "Enable"}</button>
          <button type="button" class="mini" data-reset="${u.id}">Change Password</button>
          <button type="button" class="mini" data-edit="${u.id}">Access</button>
          <button class="mini danger" data-del="${u.id}">Delete</button>
        </div></td>
      </tr>`).join("");
      $("#userTable").innerHTML = table(["Name","Email","Role","Department","Status",""], rows);
    };
    $("#q").addEventListener("input", debounce(draw, 320));
    view.onclick = async e => {
      if ("create" in buttonFrom(e).dataset) return userForm();
      const resetId = buttonFrom(e).dataset.reset;
      if (resetId) {
        const note = toast("Sending password email…");
        try {
          const res = await api("/api/users/" + resetId + "/change-password", { method: "POST" });
          toast("Change-password email sent to " + (res.data?.email || "the admin"), "ok", note);
        } catch (error) {
          toast(error.message, true, note);
        }
        return;
      }
      const id = buttonFrom(e).dataset.edit || buttonFrom(e).dataset.del || buttonFrom(e).dataset.act;
      if (!id) return;
      if (buttonFrom(e).dataset.del) { if (await confirmDelete("/api/users/" + id, "user")) pageUsers(); return; }
      if (buttonFrom(e).dataset.kind) {
        const kind = buttonFrom(e).dataset.kind;
        const note = toast(kind === "enable" ? "Enabling user…" : "Disabling user…");
        await api("/api/users/" + id + "/" + kind, { method: "PUT" });
        toast(kind === "enable" ? "User enabled" : "User disabled", false, note);
        return pageUsers();
      }
      userForm((await api("/api/users/" + id)).data);
    };
    draw();
  }

  async function userForm(item) {
    const [deps, roles, catalog] = await Promise.all([
      api("/api/access/departments"),
      api("/api/access/roles"),
      api("/api/access/catalog")
    ]);
    const selected = new Set(item?.permissions || []);
    openModal(`<h2>${item ? "Edit admin" : "New admin"}</h2><p class="access-lead">Set the account, then choose which parts of the portal they can use.</p><form id="mform" class="form-grid">
      ${field("Full name", "fullName", item?.fullName || "")}
      ${field("Email", "email", item?.email || "", "email")}
      ${field(item ? "New password (optional)" : "Password", "password", "", "password")}
      <label>Account<select name="role" id="accountRole"><option value="USER" ${item?.role !== "SUPER_ADMIN" ? "selected" : ""}>Admin</option><option value="SUPER_ADMIN" ${item?.role === "SUPER_ADMIN" ? "selected" : ""}>Super admin</option></select></label>
      <label>Department<select name="departmentId"><option value="">None</option>${(deps.data || []).map(dep => `<option value="${dep.id}" ${String(item?.departmentId) === String(dep.id) ? "selected" : ""}>${escape(dep.name)}</option>`).join("")}</select></label>
      <label>Role<select name="accessRoleId" id="accessRole"><option value="">Custom</option>${(roles.data || []).map(role => `<option value="${role.id}" ${String(item?.accessRoleId) === String(role.id) ? "selected" : ""}>${escape(role.name)}</option>`).join("")}</select></label>
      ${accessBoard(catalog.data, selected)}
      <div class="modal-actions full"><button type="button" class="ghost" data-close>Cancel</button><button type="submit">Save</button></div>
    </form>`, true);
    const roleSelect = $("#accessRole");
    const account = $("#accountRole");
    const refreshAccess = bindAccessBoard($("#mform"));
    const paintAccess = () => {
      const superAdmin = account.value === "SUPER_ADMIN";
      $("#permGrid").hidden = superAdmin;
      $("#superNote").hidden = !superAdmin;
    };
    account.onchange = paintAccess;
    roleSelect.onchange = () => {
      const role = (roles.data || []).find(entry => String(entry.id) === roleSelect.value);
      if (!role) return;
      const keys = new Set(role.permissions || []);
      document.querySelectorAll("#permGrid input[name=perm]").forEach(box => { box.checked = keys.has(box.value); });
      refreshAccess();
    };
    paintAccess();
    $("#mform").onsubmit = ev => saveForm(ev, "Saving person…", item ? "Access updated" : "Person created", async () => {
      const form = ev.target;
      const body = {
        fullName: form.fullName.value,
        email: form.email.value,
        password: form.password.value,
        role: form.role.value,
        departmentId: form.departmentId.value || null,
        accessRoleId: form.accessRoleId.value || null,
        permissions: [...form.querySelectorAll("input[name=perm]:checked")].map(box => box.value)
      };
      if (!body.fullName || !body.email) throw new Error("Name and email are required");
      if (!item && !body.password) throw new Error("A password is required for a new person");
      if (item && !body.password) delete body.password;
      await api(item ? "/api/users/" + item.id : "/api/users", { method: item ? "PUT" : "POST", body });
      return pageUsers;
    });
  }

  async function pageTemplates() {
    const res = await api("/api/email-templates");
    const rows = (res.data || []).map(t => `<tr>
      <td><b>${escape(t.name)}</b><div style="color:var(--muted)">${escape(t.headerHeadline || t.preheader || "")}</div></td>
      <td>${t.active ? pill("Active","green") : pill("Off","amber")}</td>
      <td>${fmt(t.updatedDate || t.createdDate)}</td>
      <td><div class="row-actions"><a class="mini" href="#/templates/${t.id}" style="display:inline-flex">Edit</a><button class="mini danger" data-del="${t.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Email templates", `<button type="button" class="btn" data-create style="width:auto">New template</button>`) + table(["Template","Status","Updated",""], rows);
    view.onclick = async e => {
      if ("create" in buttonFrom(e).dataset) return createTemplate();
      if (buttonFrom(e).dataset.del) { if (await confirmDelete("/api/email-templates/" + buttonFrom(e).dataset.del, "template")) pageTemplates(); }
    };
  }

  async function createTemplate() {
    openModal(`<h2>New template</h2><form id="mform">${field("Name", "name")}<div class="modal-actions"><button type="button" class="ghost" data-close type="button">Cancel</button><button type="submit">Create</button></div></form>`);
    $("#mform").onsubmit = ev => saveForm(ev, "Creating template…", "Template created", async () => {
      if (!ev.target.name.value.trim()) throw new Error("A template name is required");
      const created = await api("/api/email-templates", { method: "POST", body: { name: ev.target.name.value, headerHeadline: "Hello {{name}}", bodyContent: "Write your message here.", ctaText: "Visit Future Media", ctaUrl: "https://futuremedia.simplyfound.com.na", footerText: "Future Media · Namibia" } });
      location.hash = "#/templates/" + created.data.id;
    });
  }

  async function pageTemplateEditor(id) {
    const item = (await api("/api/email-templates/" + id)).data;
    const defaults = (await api("/api/email-templates/defaults")).data || {};
    view.innerHTML = `
      ${toolbar("Edit template", `<button type="button" class="ghost" id="testBtn" type="button">Send test</button><button type="button" class="btn" id="saveBtn" type="button" style="width:auto">Save</button>`)}
      <div class="split">
        <form id="tpl" class="card">
          ${field("Name", "name", item.name)}
          ${field("Inbox preview", "preheader", item.preheader)}
          ${field("Header headline", "headerHeadline", item.headerHeadline)}
          ${field("Header subheadline", "headerSubheadline", item.headerSubheadline, "textarea")}
          ${field("Header colour", "headerColor", item.headerColor || defaults.headerColor, "color")}
          ${field("Header text", "headerTextColor", item.headerTextColor || defaults.headerTextColor, "color")}
          ${field("Body headline", "bodyHeadline", item.bodyHeadline)}
          ${field("Body copy. Use {{name}}, {{email}}, {{company}}", "bodyContent", item.bodyContent, "textarea")}
          ${field("Body colour", "bodyColor", item.bodyColor || defaults.bodyColor, "color")}
          ${field("Body text", "bodyTextColor", item.bodyTextColor || defaults.bodyTextColor, "color")}
          ${field("Button text", "ctaText", item.ctaText)}
          ${field("Button URL", "ctaUrl", item.ctaUrl)}
          ${field("Button colour", "ctaButtonColor", item.ctaButtonColor || defaults.ctaButtonColor, "color")}
          ${field("Button text colour", "ctaTextColor", item.ctaTextColor || defaults.ctaTextColor, "color")}
          ${field("Footer", "footerText", item.footerText, "textarea")}
          ${field("Footer colour", "footerColor", item.footerColor || defaults.footerColor, "color")}
          ${field("Footer text", "footerTextColor", item.footerTextColor || defaults.footerTextColor, "color")}
          <label><input type="checkbox" name="useCompanyLogo" ${item.useCompanyLogo ? "checked" : ""}> Show company logo</label>
          <label><input type="checkbox" name="active" ${item.active ? "checked" : ""}> Active</label>
          <hr style="border:0;border-top:1px solid var(--line);margin:12px 0">
          <b>Images</b>
          <div class="thumbs" id="tplImages">${(item.images || []).map(img => `<span><img src="${escape(FM.fileUrl(img.imageUrl))}" alt=""><br><button type="button" class="mini danger" data-img="${img.id}">×</button></span>`).join("")}</div>
          <label>Add image<select name="section"><option>HEADER</option><option>BODY</option><option>FOOTER</option></select></label>
          <input type="file" id="tplFile">
        </form>
        <div class="preview"><iframe id="preview" title="Preview"></iframe></div>
      </div>`;
    async function payload() {
      const form = $("#tpl");
      const data = Object.fromEntries(new FormData(form).entries());
      ["headerColor","headerTextColor","bodyColor","bodyTextColor","ctaButtonColor","ctaTextColor","footerColor","footerTextColor"].forEach(key => {
        data[key] = form[key].value;
      });
      data.useCompanyLogo = form.useCompanyLogo.checked;
      data.active = form.active.checked;
      delete data.section;
      return data;
    }
    async function refresh() {
      await api("/api/email-templates/" + id, { method: "PUT", body: await payload() });
      const html = (await api("/api/email-templates/" + id + "/preview")).data.html;
      $("#preview").srcdoc = html;
    }
    $("#saveBtn").onclick = async () => {
      const release = hold($("#saveBtn"), "Saving…");
      const note = toast("Saving template…");
      try {
        await refresh();
        toast("Template saved", false, note);
      } catch (error) {
        toast(error.message || "Could not save the template", true, note);
      } finally {
        release();
      }
    };
    const previewSoon = debounce(() => { refresh().catch(() => {}); }, 500);
    $("#tpl").addEventListener("input", e => {
      if (buttonFrom(e).dataset.color) {
        const linked = e.target.closest("label")?.querySelector(`[name="${buttonFrom(e).dataset.color}"]`);
        if (linked) linked.value = e.target.value;
      }
      const colorPick = e.target.name && e.target.closest("label")?.querySelector(`[data-color="${e.target.name}"]`);
      if (colorPick && /^#?[0-9a-fA-F]{6}$/.test(e.target.value)) colorPick.value = e.target.value.startsWith("#") ? e.target.value : "#" + e.target.value;
      previewSoon();
    });
    $("#tplFile").onchange = async ev => {
      if (!ev.target.files[0]) return;
      const note = toast("Uploading image…");
      const fd = new FormData();
      fd.append("section", $("#tpl").section.value);
      fd.append("file", ev.target.files[0]);
      await api("/api/email-templates/" + id + "/images", { method: "POST", form: true, body: fd });
      toast("Image added", false, note);
      pageTemplateEditor(id);
    };
    $("#tplImages")?.addEventListener("click", async e => {
      if (!buttonFrom(e).dataset.img) return;
      await api("/api/email-templates/" + id + "/images/" + buttonFrom(e).dataset.img, { method: "DELETE" });
      pageTemplateEditor(id);
    });
    $("#testBtn").onclick = () => {
      openModal(`<h2>Send test email</h2><form id="mform">${field("Email","email", state.user?.email || "", "email")}${field("Name","name", state.user?.fullName || "")}${field("Company","company","Future Media")}<div class="modal-actions"><button type="button" class="ghost" data-close type="button">Cancel</button><button type="submit">Send</button></div></form>`);
      $("#mform").onsubmit = ev => saveForm(ev, "Sending test…", "Test email sent", async () => {
        await api("/api/email-templates/" + id + "/test", { method: "POST", body: Object.fromEntries(new FormData(ev.target).entries()) });
      });
    };
    refresh();
  }

  async function pageCampaigns() {
    const res = await api("/api/email-campaigns");
    const rows = (res.data || []).map(c => `<tr>
      <td><b>${escape(c.name)}</b><div style="color:var(--muted)">${escape(c.subject)}</div></td>
      <td>${pill(c.audience)} ${c.leadSource ? escape(c.leadSource.name) : ""}</td>
      <td>${pill(c.status, c.status === "SENT" ? "green" : c.status === "FAILED" ? "red" : "amber")}</td>
      <td>${c.sentCount}/${c.totalRecipients}</td>
      <td><div class="row-actions"><a class="mini" href="#/campaigns/${c.id}">Open</a><button class="mini danger" data-del="${c.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Campaigns", `<button type="button" class="btn" data-create style="width:auto">New campaign</button>`) + table(["Campaign","Audience","Status","Sent",""], rows);
    view.onclick = async e => {
      if ("create" in buttonFrom(e).dataset) return createCampaign();
      if (buttonFrom(e).dataset.del) { if (await confirmDelete("/api/email-campaigns/" + buttonFrom(e).dataset.del, "campaign")) pageCampaigns(); }
    };
  }

  async function createCampaign() {
    const templates = (await api("/api/email-templates")).data || [];
    const sources = (await api("/api/leads/sources")).data || [];
    const audiences = (await api("/api/email-campaigns/audiences")).data || [];
    openModal(`<h2>New campaign</h2><form id="mform" class="form-grid">
      ${field("Name","name")}
      ${field("Subject","subject")}
      <label>Template<select name="templateId">${templates.map(t => `<option value="${t.id}">${escape(t.name)}</option>`).join("")}</select></label>
      <label>Audience<select name="audience">${audiences.map(a => `<option>${a}</option>`).join("")}</select></label>
      <label class="full">Lead source (if LEAD_SOURCE)<select name="leadSourceId"><option value=""></option>${sources.map(s => `<option value="${s.id}">${escape(s.name)}</option>`).join("")}</select></label>
      <div class="modal-actions full"><button type="button" class="ghost" data-close type="button">Cancel</button><button type="submit">Create draft</button></div>
    </form>`);
    $("#mform").onsubmit = async ev => {
      ev.preventDefault();
      const body = Object.fromEntries(new FormData(ev.target).entries());
      const created = await api("/api/email-campaigns", { method: "POST", body });
      closeModal(); location.hash = "#/campaigns/" + created.data.id;
    };
  }

  async function pageCampaignEditor(id) {
    const item = (await api("/api/email-campaigns/" + id)).data;
    const preview = await api("/api/email-campaigns/" + id + "/preview");
    const audience = await api("/api/email-campaigns/audience?audience=" + encodeURIComponent(item.audience) + (item.leadSource ? "&leadSourceId=" + item.leadSource.id : ""));
    const templates = item.status === "DRAFT" ? ((await api("/api/email-templates")).data || []) : [];
    const sources = item.status === "DRAFT" ? ((await api("/api/leads/sources")).data || []) : [];
    const audiences = item.status === "DRAFT" ? ((await api("/api/email-campaigns/audiences")).data || []) : [];
    let recipients = [];
    try { recipients = (await api("/api/email-campaigns/" + id + "/recipients")).data || []; } catch {}
    view.innerHTML = `
      ${toolbar(item.name, item.status === "DRAFT" ? `<button type="button" class="ghost" id="saveCamp" type="button">Save draft</button><button type="button" class="btn" id="sendBtn" style="width:auto">Broadcast</button>` : "")}
      <div class="kpis">
        ${kpi("Audience", audience.data?.total || item.totalRecipients, item.audience)}
        ${kpi("Sent", item.sentCount)}
        ${kpi("Failed", item.failedCount)}
        ${kpi("Status", item.status)}
      </div>
      <div class="grid-2">
        <section class="card">
          <h2>Campaign</h2>
          ${item.status === "DRAFT" ? `<form id="campForm">
            ${field("Name","name", item.name)}
            ${field("Subject","subject", item.subject)}
            <label>Template<select name="templateId">${templates.map(t => `<option value="${t.id}" ${t.id === item.template?.id ? "selected" : ""}>${escape(t.name)}</option>`).join("")}</select></label>
            <label>Audience<select name="audience">${audiences.map(a => `<option ${a === item.audience ? "selected" : ""}>${a}</option>`).join("")}</select></label>
            <label>Lead source<select name="leadSourceId"><option value=""></option>${sources.map(s => `<option value="${s.id}" ${item.leadSource?.id === s.id ? "selected" : ""}>${escape(s.name)}</option>`).join("")}</select></label>
            <div class="thumbs">${(item.images || []).map(img => `<span><img src="${escape(FM.fileUrl(img.imageUrl))}" alt=""><br><button type="button" class="mini danger" data-camp-img="${img.id}">×</button></span>`).join("")}</div>
            <label>Add image<input id="campFile" type="file"></label>
          </form>` : dl({ Subject: item.subject, Template: item.template?.name, Audience: item.audience, Source: item.leadSource?.name, Created: fmt(item.createdDate) })}
        </section>
        <section class="preview"><iframe id="campPreview" title="Preview"></iframe></section>
      </div>
      <section class="card">
        <h2>Recipients</h2>
        ${table(["Name","Email","Source","Status"], recipients.map(r => `<tr><td>${escape(r.name)}</td><td>${escape(r.email)}</td><td>${pill(r.source || "—")}</td><td>${escape(r.status)}</td></tr>`).join(""))}
      </section>`;
    const frame = $("#campPreview");
    if (frame) frame.srcdoc = preview.data?.html || "";
    const save = $("#saveCamp");
    if (save) save.onclick = async () => {
      const body = Object.fromEntries(new FormData($("#campForm")).entries());
      await api("/api/email-campaigns/" + id, { method: "PUT", body });
      toast("Draft saved");
      pageCampaignEditor(id);
    };
    const send = $("#sendBtn");
    if (send) send.onclick = async () => {
      if (!confirm("Send this campaign to the selected audience?")) return;
      await api("/api/email-campaigns/" + id + "/broadcast", { method: "POST" });
      toast("Broadcast started");
      pageCampaignEditor(id);
    };
    const file = $("#campFile");
    if (file) file.onchange = async ev => {
      if (!ev.target.files[0]) return;
      const fd = new FormData();
      fd.append("file", ev.target.files[0]);
      await api("/api/email-campaigns/" + id + "/images", { method: "POST", form: true, body: fd });
      toast("Image added"); pageCampaignEditor(id);
    };
    view.querySelectorAll("[data-camp-img]").forEach(btn => {
      btn.onclick = async () => {
        await api("/api/email-campaigns/" + id + "/images/" + btn.dataset.campImg, { method: "DELETE" });
        pageCampaignEditor(id);
      };
    });
  }

  async function pageTestimonials() {
    const res = await api("/api/testimonials");
    const rows = (res.data || []).map(item => `<tr>
      <td>${item.logoUrl ? mediaCell(item.logoUrl) : ""}</td>
      <td><b>${escape(item.name)}</b></td>
      <td>${escape(item.quote)}</td>
      <td>${item.active ? pill("Live","green") : pill("Hidden","amber")}</td>
      <td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Testimonials", `<button type="button" class="btn" data-create style="width:auto">Add testimonial</button>`) + table(["", "Name", "Quote", "Status", ""], rows);
    const open = item => multipartForm(item ? "Edit testimonial" : "New testimonial",
      field("Name", "name", item?.name || "") +
      field("Quote", "quote", item?.quote || "", "textarea") +
      field("Order", "sortOrder", item?.sortOrder ?? "", "number") +
      `<label>Visible <select name="active"><option value="true" ${item?.active !== false ? "selected" : ""}>Yes</option><option value="false" ${item?.active === false ? "selected" : ""}>No</option></select></label>` +
      (item?.logoUrl ? currentFile({ imagePath: item.logoUrl, mediaPath: item.logoUrl }) : "") +
      field(item ? "Replace logo" : "Logo", "logo", "", "file"),
      ev => saveForm(ev, "Saving testimonial…", "Testimonial saved", async () => {
        const fd = new FormData(ev.target);
        if (!item && !fd.get("logo")?.size) throw new Error("Choose a logo");
        if (item && !fd.get("logo")?.size) fd.delete("logo");
        await api(item ? "/api/testimonials/" + item.id : "/api/testimonials", { method: item ? "PUT" : "POST", form: true, body: fd });
        return pageTestimonials;
      }));
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) return open(null);
      if (btn.dataset.edit) return open((res.data || []).find(item => String(item.id) === btn.dataset.edit));
      if (btn.dataset.del && await confirmDelete("/api/testimonials/" + btn.dataset.del, "testimonial")) pageTestimonials();
    };
  }

  async function pageOffers() {
    const [offersRes, categoriesRes] = await Promise.all([api("/api/offers"), api("/api/offers/categories")]);
    const offers = offersRes.data || [];
    const categories = categoriesRes.data || [];
    const brand = decodeURIComponent((location.hash.split("/")[2] || ""));
    const brands = [...new Set(offers.map(item => item.brandName).filter(Boolean))].sort();
    const shown = brand ? offers.filter(item => item.brandName === brand || item.brandKey === brand) : offers;
    const rows = shown.map(item => `<tr>
      <td>${mediaCell(item.imageUrl)}</td>
      <td><b>${escape(item.title)}</b><div style="color:var(--muted)">${escape(item.subtitle || "")}</div></td>
      <td>${escape(item.brandName)}</td>
      <td>${escape(item.category?.label || "")}</td>
      <td>${item.published ? pill("Live","green") : pill("Hidden","amber")}</td>
      <td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Offers", `<button type="button" class="ghost" data-newcat>New category</button><button type="button" class="btn" data-create style="width:auto">Add offer</button>`)
      + `<div class="filters" style="margin-bottom:14px"><button type="button" class="mini ${brand ? "" : "on"}" data-brand="">All brands</button>${brands.map(name => `<button type="button" class="mini ${name === brand ? "on" : ""}" data-brand="${escape(name)}">${escape(name)}</button>`).join("")}</div>`
      + table(["", "Offer", "Brand", "Category", "Status", ""], rows);
    const categoryOptions = categories.length
      ? categories.map(category => `<option value="${category.id}">${escape(category.label)}</option>`).join("")
      : `<option value="">Create a category first</option>`;

    function offerIdOf(item) {
      const raw = item && item.id;
      if (raw == null) return null;
      const text = String(raw).trim();
      if (!text || text === "undefined" || text === "null") return null;
      const num = Number(text);
      return Number.isFinite(num) ? num : null;
    }

    function openOfferForm(item, mode) {
      const offerId = mode === "edit" ? offerIdOf(item) : null;
      const editing = offerId != null;
      const prefill = item || {};
      if (!editing && !categories.length) {
        toast("Create an offer category first", true);
        return;
      }
      multipartForm(editing ? "Edit offer" : "New offer",
        field("Title", "title", prefill.title || "") +
        field("Brand", "brandName", prefill.brandName || "") +
        field("Brand key", "brandKey", prefill.brandKey || "") +
        `<label>Category<select name="categoryId" required>${categoryOptions}</select></label>` +
        field("Short line", "subtitle", prefill.subtitle || "") +
        field("When", "whenText", prefill.whenText || "") +
        field("With", "withHost", prefill.withHost || "") +
        field("Description", "description", prefill.description || "", "textarea") +
        field("What the sponsor receives, one per line", "benefits", prefill.benefits || "", "textarea") +
        field("Prime note", "prime", prefill.prime || "", "textarea") +
        `<label>Image fit<select name="fit"><option value="cover" ${prefill.fit !== "contain" ? "selected" : ""}>Cover</option><option value="contain" ${prefill.fit === "contain" ? "selected" : ""}>Contain</option></select></label>` +
        `<label>Published <select name="published"><option value="true" ${prefill.published !== false ? "selected" : ""}>Yes</option><option value="false">No</option></select></label>` +
        field("Order", "sortOrder", prefill.sortOrder != null ? prefill.sortOrder : "", "number") +
        (editing && prefill.slug ? `<input type="hidden" name="slug" value="${escape(prefill.slug)}">` : "") +
        (prefill.imageUrl ? currentFile({ imagePath: prefill.imageUrl }) : "") +
        `<label class="full">${editing ? "Replace cover (1920×1080 / 16:9)" : "Cover image (1920×1080 / 16:9)"}<input type="file" name="image" accept="image/*"><small style="font-weight:500;color:var(--muted)">Images are cropped and fitted to 1920×1080 (16:9). New offers get an ID automatically.</small></label>`,
        ev => saveForm(ev, "Saving offer…", editing ? "Offer updated" : "Offer published", async () => {
          const fd = new FormData(ev.target);
          const categoryId = String(fd.get("categoryId") || "").trim();
          if (!fd.get("title") || !fd.get("brandName")) throw new Error("Title and brand are required");
          if (!categoryId || categoryId === "undefined" || categoryId === "null") {
            throw new Error("Choose an offer category");
          }
          if (!editing && !fd.get("image")?.size) throw new Error("Choose a cover image");
          if (editing && !fd.get("image")?.size) fd.delete("image");
          ["brandKey", "subtitle", "description", "whenText", "withHost", "benefits", "prime", "sortOrder", "slug"].forEach(key => {
            const value = fd.get(key);
            if (value == null || String(value).trim() === "") fd.delete(key);
          });
          // New offers always POST — the database assigns the id.
          if (editing) {
            await api("/api/offers/" + offerId, { method: "PUT", form: true, body: fd });
          } else {
            await api("/api/offers", { method: "POST", form: true, body: fd });
          }
          return pageOffers;
        }));
      const select = document.querySelector("#mform select[name=categoryId]");
      if (select && prefill.category?.id) select.value = String(prefill.category.id);
    }

    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) {
        openOfferForm(brand ? { brandName: brand } : {}, "create");
        return;
      }
      if (btn.dataset.brand != null && btn.dataset.brand !== undefined && !btn.dataset.edit && !btn.dataset.del) {
        location.hash = btn.dataset.brand ? "#/offers/" + encodeURIComponent(btn.dataset.brand) : "#/offers";
        return;
      }
      if ("newcat" in btn.dataset) {
        openModal(`<h2>New offer category</h2><form id="mform">${field("Name", "label")}<div class="modal-actions"><button type="button" class="ghost" data-close>Cancel</button><button type="submit">Save</button></div></form>`);
        $("#mform").onsubmit = ev => saveForm(ev, "Saving category…", "Category saved", async () => {
          const body = Object.fromEntries(new FormData(ev.target).entries());
          await api("/api/offers/categories", { method: "POST", body });
          return pageOffers;
        });
        return;
      }
      if (btn.dataset.edit) {
        const item = offers.find(offer => String(offer.id) === String(btn.dataset.edit));
        if (!item || offerIdOf(item) == null) {
          toast("Could not find that offer to edit", true);
          return;
        }
        openOfferForm(item, "edit");
        return;
      }
      if (btn.dataset.del && await confirmDelete("/api/offers/" + btn.dataset.del, "offer")) pageOffers();
    };
  }

  async function pageOfferEnquiries() {
    const res = await api("/api/offer-enquiries");
    const rows = (res.data || []).map(item => `<tr>
      <td><b>${escape(item.name)}</b><div style="color:var(--muted)">${escape(item.email)}</div></td>
      <td>${escape(item.phone || "—")}</td>
      <td>${escape(item.company || "—")}</td>
      <td><b>${escape(item.offerTitle || "Offer")}</b><div style="color:var(--muted)">${escape(item.brandName || "")} · ${escape(item.category || "")}</div></td>
      <td>${fmt(item.createdAt)}</td>
      <td><button class="mini danger" data-del="${item.id}">Delete</button></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Offer enquiries") + table(["Person", "Phone", "Company", "Offer and brand", "Date", ""], rows);
    view.onclick = async e => {
      const id = buttonFrom(e).dataset.del;
      if (id && await confirmDelete("/api/offer-enquiries/" + id, "enquiry")) pageOfferEnquiries();
    };
  }

  async function pageConference() {
    const [settingsRes, highlightsRes] = await Promise.all([
      api("/api/conference/settings"),
      api("/api/conference/highlights")
    ]);
    const settings = settingsRes.data || {};
    const rows = (highlightsRes.data || []).map(item => `<tr>
      <td>${mediaCell(item.imageUrl)}</td>
      <td><b>${escape(item.title)}</b><div style="color:var(--muted)">${escape(item.tag || "")}</div></td>
      <td>${escape(item.summary || "")}</td>
      <td>${item.active ? pill("Live","green") : pill("Hidden","amber")}</td>
      <td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = `<form id="confSettings" class="card form-grid">
      <h2 class="full">Conference page</h2>
      ${field("Title", "title", settings.title || "")}
      ${field("Subtitle", "subtitle", settings.subtitle || "", "textarea")}
      ${field("Description", "description", settings.description || "", "textarea")}
      ${field("Buy a ticket link", "ticketUrl", settings.ticketUrl || "")}
      <div class="modal-actions full"><button type="submit" class="btn">Save page</button></div>
    </form>` + toolbar("Highlights of past events", `<button type="button" class="btn" data-create style="width:auto">Add highlight</button>`) + table(["", "Event", "Summary", "Status", ""], rows);
    $("#confSettings").onsubmit = ev => saveForm(ev, "Saving page…", "Conference page saved", async () => {
      const body = Object.fromEntries(new FormData(ev.target).entries());
      await api("/api/conference/settings", { method: "PUT", body });
      return pageConference;
    });
    const open = item => multipartForm(item ? "Edit highlight" : "New highlight",
      field("Title", "title", item?.title || "") +
      field("Tag", "tag", item?.tag || "Conference") +
      field("Summary", "summary", item?.summary || "", "textarea") +
      field("Link", "linkUrl", item?.linkUrl || "/contact.html") +
      `<label>Visible <select name="active"><option value="true" ${item?.active !== false ? "selected" : ""}>Yes</option><option value="false">No</option></select></label>` +
      (item?.imageUrl ? currentFile({ imagePath: item.imageUrl }) : "") +
      field(item ? "Replace image" : "Image", "image", "", "file"),
      ev => saveForm(ev, "Saving highlight…", "Highlight saved", async () => {
        const fd = new FormData(ev.target);
        if (!item && !fd.get("image")?.size) throw new Error("Choose an image");
        if (item && !fd.get("image")?.size) fd.delete("image");
        await api(item ? "/api/conference/highlights/" + item.id : "/api/conference/highlights", { method: item ? "PUT" : "POST", form: true, body: fd });
        return pageConference;
      }));
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) return open(null);
      if (btn.dataset.edit) return open((highlightsRes.data || []).find(item => String(item.id) === btn.dataset.edit));
      if (btn.dataset.del && await confirmDelete("/api/conference/highlights/" + btn.dataset.del, "highlight")) pageConference();
    };
  }

  async function pageConferenceRequests() {
    const type = new URLSearchParams(location.hash.split("?")[1] || "").get("type") || "";
    const res = await api("/api/conference/requests" + (type ? "?type=" + encodeURIComponent(type) : ""));
    const labels = { TABLE: "Book a table", HOST: "Host my conference", SPONSOR: "Become a sponsor", NEWSLETTER: "Newsletter" };
    const filters = ["", "TABLE", "HOST", "SPONSOR", "NEWSLETTER"].map(value => `<button type="button" class="mini ${type === value ? "on" : ""}" data-type="${value}">${value ? labels[value] : "All forms"}</button>`).join("");
    const rows = (res.data || []).map(item => `<tr>
      <td>${pill(labels[item.type] || item.type, "navy")}</td>
      <td><b>${escape(item.name)}</b><div style="color:var(--muted)">${escape(item.email)}</div></td>
      <td>${escape(item.phone || "—")}</td>
      <td>${escape(item.company || "—")}</td>
      <td>${escape(item.message || "—")}</td>
      <td>${fmt(item.createdAt)}</td>
      <td><button class="mini danger" data-del="${item.id}">Delete</button></td>
    </tr>`).join("");
    view.innerHTML = toolbar("Conference forms") + `<div class="filters" style="margin-bottom:14px">${filters}</div>` + table(["Form", "Person", "Phone", "Company", "Message", "Date", ""], rows);
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if (btn.dataset.type != null && !btn.dataset.del) {
        location.hash = btn.dataset.type ? "#/conference-requests?type=" + btn.dataset.type : "#/conference-requests";
        return;
      }
      if (btn.dataset.del && await confirmDelete("/api/conference/requests/" + btn.dataset.del, "request")) pageConferenceRequests();
    };
  }

  async function pageInsights() {
    const res = await api("/api/insights");
    const settings = res.data?.settings || {};
    const metrics = res.data?.metrics || [];
    const rows = metrics.map(item => `<tr>
      <td>${item.logoUrl ? mediaCell(item.logoUrl) : ""}</td>
      <td>${escape(item.kind)}</td>
      <td><b>${escape(item.name)}</b></td>
      <td>${Number(item.metricValue || 0).toLocaleString("en-US")}</td>
      <td><span class="swatch" style="background:${escape(item.color || "#ccc")}"></span></td>
      <td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td>
    </tr>`).join("");
    view.innerHTML = `<form id="insightSettings" class="card form-grid">
      <h2 class="full">Insights page</h2>
      <p class="full" style="color:var(--muted);margin:-6px 0 12px">The coverage map stays on the page. Everything else here is what visitors see.</p>
      ${field("Title", "landingTitle", settings.landingTitle || "")}
      ${field("Tagline", "landingTag", settings.landingTag || "", "textarea")}
      ${field("Introduction", "landingBody", settings.landingBody || "", "textarea")}
      ${field("Reporting period", "period", settings.period || "")}
      ${field("Audience total", "audienceLabel", settings.audienceLabel || "")}
      ${field("Engagement total", "engagementLabel", settings.engagementLabel || "")}
      ${field("Media plays total", "playsLabel", settings.playsLabel || "")}
      ${field("Source line", "sourceLine", settings.sourceLine || "", "textarea")}
      <div class="modal-actions full"><button type="submit" class="btn">Save page</button></div>
    </form>` + toolbar("Station statistics", `<button type="button" class="btn" data-create style="width:auto">Add station</button>`)
      + table(["", "Chart", "Station", "Value", "Colour", ""], rows);
    $("#insightSettings").onsubmit = ev => saveForm(ev, "Saving insights…", "Insights saved", async () => {
      const body = Object.fromEntries(new FormData(ev.target).entries());
      await api("/api/insights/settings", { method: "PUT", body });
      return pageInsights;
    });
    const open = item => multipartForm(item ? "Edit station" : "Add station",
      `<label>Chart<select name="kind"><option ${item?.kind === "AUDIENCE" ? "selected" : ""}>AUDIENCE</option><option ${item?.kind === "ENGAGEMENT" ? "selected" : ""}>ENGAGEMENT</option><option ${item?.kind === "PLAYS" ? "selected" : ""}>PLAYS</option></select></label>` +
      field("Station", "name", item?.name || "") +
      field("Value", "metricValue", item?.metricValue ?? "", "number") +
      field("Colour", "color", item?.color || "#196232", "color") +
      (item?.logoUrl ? currentFile({ imagePath: item.logoUrl }) : "") +
      field(item ? "Replace logo" : "Logo", "logo", "", "file"),
      ev => saveForm(ev, "Saving statistic…", "Statistic saved", async () => {
        const fd = new FormData(ev.target);
        const color = ev.target.querySelector("[data-color=color]");
        if (color) fd.set("color", color.value);
        if (!fd.get("logo")?.size) fd.delete("logo");
        await api(item ? "/api/insights/metrics/" + item.id : "/api/insights/metrics", { method: item ? "PUT" : "POST", form: true, body: fd });
        return pageInsights;
      }));
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) return open(null);
      if (btn.dataset.edit) return open(metrics.find(item => String(item.id) === btn.dataset.edit));
      if (btn.dataset.del && await confirmDelete("/api/insights/metrics/" + btn.dataset.del, "statistic")) pageInsights();
    };
  }

  async function pageBrandDesk() {
    const [brandsRes, offersRes] = await Promise.all([
      api("/api/brands"),
      api("/api/offers").catch(() => ({ data: [] }))
    ]);
    const offers = offersRes.data || [];
    const chosen = decodeURIComponent(location.hash.split("/")[2] || "");
    const fromOffers = [];
    offers.forEach(item => {
      if (!fromOffers.some(brand => brand.key === item.brandKey)) {
        fromOffers.push({ key: item.brandKey || item.brandName, name: item.brandName, logo: item.brandLogoUrl || item.imageUrl });
      }
    });
    const cards = fromOffers.map(brand => `<button type="button" class="brand-pick ${chosen === brand.key ? "on" : ""}" data-pick="${escape(brand.key)}">${brand.logo ? `<img src="${escape(FM.fileUrl(brand.logo))}" alt="">` : ""}<b>${escape(brand.name)}</b><small>${offers.filter(item => item.brandKey === brand.key).length} offers</small></button>`).join("");
    const shown = chosen ? offers.filter(item => item.brandKey === chosen) : [];
    const rows = shown.map(item => `<tr><td>${mediaCell(item.imageUrl)}</td><td><b>${escape(item.title)}</b></td><td>${escape(item.category?.label || "")}</td><td><a class="mini" href="#/offers/${encodeURIComponent(item.brandName)}">Manage</a></td></tr>`).join("");
    const catalog = (brandsRes.data || []).map(item => `<tr><td>${escape(item.name)}</td><td>${item.active !== false ? pill("Active","green") : pill("Off","amber")}</td><td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td></tr>`).join("");
    view.innerHTML = toolbar("Brands", `<button type="button" class="btn" data-create style="width:auto">Add form brand</button>`)
      + `<div class="card"><h2>Choose a brand</h2><p style="color:var(--muted);margin:-6px 0 14px">Offers sit with the brand they belong to.</p><div class="brand-board">${cards || `<p class="empty">Offers appear here once they are published.</p>`}</div></div>`
      + (chosen ? `<div class="card"><h2>${escape(fromOffers.find(brand => brand.key === chosen)?.name || "Offers")}</h2>${table(["", "Offer", "Category", ""], rows)}</div>` : "")
      + `<div class="card"><h2>Brands used on forms</h2>${table(["Name", "Status", ""], catalog)}</div>`;
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if (btn.dataset.pick) {
        location.hash = "#/brands/" + encodeURIComponent(btn.dataset.pick);
        return;
      }
      if ("create" in btn.dataset || btn.dataset.edit) {
        const item = btn.dataset.edit ? (brandsRes.data || []).find(brand => String(brand.id) === btn.dataset.edit) : null;
        catalogForm({ path: "/api/brands", noun: "brand" }, item);
        const previous = $("#mform").onsubmit;
        $("#mform").onsubmit = ev => {
          const result = previous(ev);
          return result;
        };
        return;
      }
      if (btn.dataset.del && await confirmDelete("/api/brands/" + btn.dataset.del, "brand")) pageBrandDesk();
    };
  }

  async function pageDepartments() {
    const res = await api("/api/access/departments");
    const rows = (res.data || []).map(item => `<tr><td><b>${escape(item.name)}</b></td><td>${escape(item.description || "")}</td><td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td></tr>`).join("");
    view.innerHTML = toolbar("Departments", `<button type="button" class="btn" data-create style="width:auto">Add department</button>`) + table(["Department", "Description", ""], rows);
    const open = item => {
      openModal(`<h2>${item ? "Edit department" : "New department"}</h2><form id="mform">${field("Name", "name", item?.name || "")}${field("Description", "description", item?.description || "", "textarea")}<div class="modal-actions"><button type="button" class="ghost" data-close>Cancel</button><button type="submit">Save</button></div></form>`);
      $("#mform").onsubmit = ev => saveForm(ev, "Saving department…", "Department saved", async () => {
        const body = Object.fromEntries(new FormData(ev.target).entries());
        await api(item ? "/api/access/departments/" + item.id : "/api/access/departments", { method: item ? "PUT" : "POST", body });
        return pageDepartments;
      });
    };
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) return open(null);
      if (btn.dataset.edit) return open((res.data || []).find(item => String(item.id) === btn.dataset.edit));
      if (btn.dataset.del && await confirmDelete("/api/access/departments/" + btn.dataset.del, "department")) pageDepartments();
    };
  }

  async function pageAccessRoles() {
    const [rolesRes, catalogRes] = await Promise.all([api("/api/access/roles"), api("/api/access/catalog")]);
    const rows = (rolesRes.data || []).map(item => `<tr><td><b>${escape(item.name)}</b><div style="color:var(--muted)">${escape(item.description || "")}</div></td><td>${(item.permissions || []).length} areas</td><td><div class="row-actions"><button type="button" class="mini" data-edit="${item.id}">Edit</button><button class="mini danger" data-del="${item.id}">Delete</button></div></td></tr>`).join("");
    view.innerHTML = toolbar("Roles", `<button type="button" class="btn" data-create style="width:auto">Add role</button>`) + table(["Role", "Access", ""], rows);
    const open = item => {
      const selected = new Set(item?.permissions || []);
      openModal(`<h2>${item ? "Edit role" : "New role"}</h2><form id="mform" class="form-grid">${field("Name", "name", item?.name || "")}${field("Description", "description", item?.description || "", "textarea")}${accessBoard(catalogRes.data, selected, "Tick the areas this role should include.")}<div class="modal-actions full"><button type="button" class="ghost" data-close>Cancel</button><button type="submit">Save</button></div></form>`, true);
      bindAccessBoard($("#mform"));
      $("#mform").onsubmit = ev => saveForm(ev, "Saving role…", "Role saved", async () => {
        const form = ev.target;
        const body = {
          name: form.name.value,
          description: form.description.value,
          permissions: [...form.querySelectorAll("input[name=perm]:checked")].map(box => box.value)
        };
        await api(item ? "/api/access/roles/" + item.id : "/api/access/roles", { method: item ? "PUT" : "POST", body });
        return pageAccessRoles;
      });
    };
    view.onclick = async e => {
      const btn = buttonFrom(e);
      if ("create" in btn.dataset) return open(null);
      if (btn.dataset.edit) return open((rolesRes.data || []).find(item => String(item.id) === btn.dataset.edit));
      if (btn.dataset.del && await confirmDelete("/api/access/roles/" + btn.dataset.del, "role")) pageAccessRoles();
    };
  }

  const pages = {
    overview: pageOverview,
    testimonials: pageTestimonials,
    offers: pageOffers,
    "offer-enquiries": pageOfferEnquiries,
    conference: pageConference,
    "conference-requests": pageConferenceRequests,
    insights: pageInsights,
    departments: pageDepartments,
    "access-roles": pageAccessRoles,
    leads: pageLeads,
    contacts: pageContacts,
    audits: pageAudits,
    shopbeat: pageShopbeat,
    subscribers: pageSubscribers,
    downloads: pageDownloads,
    applications: pageApplications,
    "freelancer-applications": pageFreelancerApplications,
    news: pageNews,
    events: pageEvents,
    gallery: pageGallery,
    vacancies: pageVacancies,
    freelancers: pageFreelancers,
    banners: pageBanners,
    documents: pageDocuments,
    templates: pageTemplates,
    campaigns: pageCampaigns,
    brands: pageBrands,
    sales: pageSales,
    services: pageServices,
    sources: pageSources,
    feelings: pageFeelings,
    users: pageUsers
  };

  let routeSerial = 0;
  let routeQueued = false;

  function scheduleRoute() {
    if (routeQueued) return;
    routeQueued = true;
    requestAnimationFrame(() => {
      routeQueued = false;
      route();
    });
  }

  async function route() {
    if (!state.token) return;
    const ticket = ++routeSerial;
    const raw = (location.hash || "#/overview").replace(/^#\/?/, "");
    const path = raw.split("?")[0];
    const [id, extra] = path.split("/");
    if (!pageAllowed(id || "overview", state.user || user() || {})) {
      setActive("overview");
      view.innerHTML = `<div class="card"><p>You do not have access to this.</p></div>`;
      return;
    }
    setActive(id || "overview");
    view.classList.add("is-loading");
    if (!view.textContent.trim()) view.innerHTML = `<div class="view-loading">Loading…</div>`;
    try {
      if (ticket !== routeSerial) return;
      if (id === "templates" && extra) return await pageTemplateEditor(extra);
      if (id === "campaigns" && extra) return await pageCampaignEditor(extra);
      const page = pages[id] || pageOverview;
      await page();
    } catch (error) {
      if (ticket !== routeSerial) return;
      view.innerHTML = `<div class="card"><p>${escape(error.message)}</p></div>`;
      toast(error.message, true);
    } finally {
      if (ticket === routeSerial) view.classList.remove("is-loading");
    }
  }

  let pinChallengeId = "";
  let deferredInstall = null;
  let loginBusy = false;
  let pinBusy = false;
  let pinSubmitAllowed = false;

  function showLoginStep(step) {
    $("#loginStep").hidden = step !== "login";
    $("#pinStep").hidden = step !== "pin";
    $("#resetStep").hidden = step !== "reset";
    if (step === "pin") {
      pinBusy = false;
      pinSubmitAllowed = false;
      const pinInput = $("#pinForm [name=pin]");
      const pinButton = $("#pinForm [type=submit]");
      if (pinButton) {
        pinButton.disabled = false;
        pinButton.removeAttribute("aria-busy");
        pinButton.textContent = "Verify PIN";
      }
      $("#pinError").hidden = true;
      requestAnimationFrame(() => {
        pinInput?.focus();
        pinInput?.select?.();
      });
    }
  }

  function hashParams() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    const query = raw.includes("?") ? raw.slice(raw.indexOf("?") + 1) : "";
    return Object.fromEntries(new URLSearchParams(query).entries());
  }

  function openResetFromHash() {
    const params = hashParams();
    const path = (location.hash || "").replace(/^#\/?/, "").split("?")[0];
    if (path !== "reset-password" || !params.token) return false;
    state.token = null;
    state.user = null;
    localStorage.removeItem(tokenKey);
    localStorage.removeItem(userKey);
    $("#shell").hidden = true;
    $("#login").hidden = false;
    showLoginStep("reset");
    $("#resetForm").dataset.token = params.token;
    return true;
  }

  $("#loginForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    if (loginBusy) return;
    $("#loginError").hidden = true;
    const button = ev.target.querySelector("[type=submit]");
    loginBusy = true;
    const release = hold(button, "Sending PIN…");
    try {
      const body = Object.fromEntries(new FormData(ev.target).entries());
      const res = await FM.request("/api/auth/login", { method: "POST", body, anonymous: true });
      if (res.data?.requiresPin) {
        pinChallengeId = res.data.challengeId;
        $("#pinEmail").textContent = res.data.email || body.email;
        $("#pinForm").reset();
        showLoginStep("pin");
        toast("PIN sent to your email", "ok");
        return;
      }
      toast("Welcome back, " + (res.data.fullName || "admin"), "ok");
      signIn(res.data);
    } catch (error) {
      $("#loginError").hidden = false;
      $("#loginError").textContent = error.message;
    } finally {
      loginBusy = false;
      release();
    }
  });

  const pinInput = $("#pinForm [name=pin]");
  const pinSubmit = $("#pinForm [type=submit]");

  // Digits only while typing/pasting — never start verify here.
  pinInput?.addEventListener("input", () => {
    const digits = String(pinInput.value || "").replace(/\D/g, "").slice(0, 6);
    if (pinInput.value !== digits) pinInput.value = digits;
  });

  // Autofill can submit the form without a real click. Only verify after an explicit action.
  pinSubmit?.addEventListener("pointerdown", () => { pinSubmitAllowed = true; });
  pinInput?.addEventListener("keydown", ev => {
    if (ev.key === "Enter") pinSubmitAllowed = true;
  });

  $("#pinForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    if (!pinSubmitAllowed) return;
    pinSubmitAllowed = false;
    if (pinBusy) return;

    const pin = String(new FormData(ev.target).get("pin") || "").replace(/\D/g, "").slice(0, 6);
    if (pinInput && pinInput.value !== pin) pinInput.value = pin;
    if (pin.length !== 6) {
      $("#pinError").hidden = false;
      $("#pinError").textContent = "Enter the 6-digit PIN from your email";
      pinInput?.focus();
      return;
    }

    $("#pinError").hidden = true;
    const button = pinSubmit || ev.target.querySelector("[type=submit]");
    pinBusy = true;
    const release = hold(button, "Verifying…");
    try {
      const res = await FM.request("/api/auth/verify-pin", {
        method: "POST",
        body: { challengeId: pinChallengeId, pin },
        anonymous: true
      });
      toast("Welcome back, " + (res.data.fullName || "admin"), "ok");
      showLoginStep("login");
      signIn(res.data);
    } catch (error) {
      $("#pinError").hidden = false;
      $("#pinError").textContent = error.message;
      pinInput?.focus();
      pinInput?.select?.();
    } finally {
      pinBusy = false;
      release();
    }
  });

  $("#resendPin").onclick = async () => {
    $("#pinError").hidden = true;
    const release = hold($("#resendPin"), "Sending…");
    try {
      const res = await FM.request("/api/auth/resend-pin", {
        method: "POST",
        body: { challengeId: pinChallengeId },
        anonymous: true
      });
      pinChallengeId = res.data.challengeId;
      $("#pinEmail").textContent = res.data.email || $("#pinEmail").textContent;
      toast("A new PIN is on its way", "ok");
    } catch (error) {
      $("#pinError").hidden = false;
      $("#pinError").textContent = error.message;
    } finally {
      release();
    }
  };

  $("#backToLogin").onclick = () => {
    pinChallengeId = "";
    showLoginStep("login");
  };

  $("#resetForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    $("#resetError").hidden = true;
    const button = ev.target.querySelector("[type=submit]");
    const release = hold(button, "Saving…");
    try {
      const form = Object.fromEntries(new FormData(ev.target).entries());
      if (form.password !== form.confirmPassword) throw new Error("Passwords do not match");
      await FM.request("/api/auth/reset-password", {
        method: "POST",
        body: {
          token: ev.target.dataset.token,
          password: form.password,
          confirmPassword: form.confirmPassword
        },
        anonymous: true
      });
      toast("Password updated. Sign in with your new password.", "ok");
      location.hash = "#/overview";
      showLoginStep("login");
      $("#loginForm").reset();
    } catch (error) {
      $("#resetError").hidden = false;
      $("#resetError").textContent = error.message;
    } finally {
      release();
    }
  });

  $("#resetToLogin").onclick = () => {
    location.hash = "#/overview";
    showLoginStep("login");
  };

  function registerAdminApp() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin.html" }).catch(() => {});
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    if (localStorage.getItem("fm_admin_install_dismissed") === "1") return;
    deferredInstall = event;
    $("#installBanner").hidden = false;
  });

  $("#installApp").onclick = async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    $("#installBanner").hidden = true;
  };

  $("#dismissInstall").onclick = () => {
    localStorage.setItem("fm_admin_install_dismissed", "1");
    $("#installBanner").hidden = true;
  };

  $("#logout").onclick = () => signOut();
  $("#menuBtn").onclick = e => { e.stopPropagation(); $("#drawer").classList.toggle("open"); };
  window.addEventListener("hashchange", () => {
    if (openResetFromHash()) return;
    scheduleRoute();
  });
  document.addEventListener("click", e => {
    if (e.target.closest("#drawer") || e.target.closest("#menuBtn")) return;
    $("#drawer").classList.remove("open");
  });
  window.addEventListener("unhandledrejection", event => {
    const message = event.reason && event.reason.message;
    if (message) toast(message, true);
  });

  registerAdminApp();
  setInterval(keepSessionAlive, 6 * 60 * 60 * 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && state.token) keepSessionAlive();
  });

  if (openResetFromHash()) {
    // password reset screen
  } else if (state.token) {
    state.user = user();
    $("#login").hidden = true;
    $("#shell").hidden = false;
    $("#who").textContent = (state.user?.fullName || "") + " · " + personLabel(state.user);
    renderNav();
    scheduleRoute();
    keepSessionAlive();
  }
})();
