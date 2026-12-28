/* Builds the whole page from js/data.js. You normally never need to edit this file. */
(function () {
  var D = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ico(id, color) { return '<svg class="ph"' + (color ? ' style="color:' + color + '"' : '') + ' aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function setText(id, t) { var el = $(id); if (el) el.textContent = t; }

  /* ---------- identity ---------- */
  document.title = D.name;
  document.documentElement.style.setProperty("--photo", 'url("' + new URL(D.photo, document.baseURI).href + '")');
  setText("sb-name", D.name); setText("sb-role", D.role);
  setText("tb-name", D.name); setText("tb-role", D.role);
  document.querySelectorAll(".avatar, .big-avatar, .topbar .mini").forEach(function (el) { el.textContent = D.initials; });
  setText("copy", "© " + new Date().getFullYear() + " " + D.name);
  setText("hero-title", D.hero.title); setText("hero-text", D.hero.text);
  $("hero-btn").insertAdjacentHTML("beforeend", " " + esc(D.hero.button));
  setText("pf-name", D.name); setText("pf-badge", D.badge);
  var av = $("avail"); if (D.available) av.insertAdjacentHTML("beforeend", " " + esc(D.available)); else av.hidden = true;
  setText("focus-text", D.focus.text); setText("focus-label", D.focus.label);
  setText("about-card-text", D.aboutCard.text);
  setText("about-card-detail", D.aboutCard.detail);
  setText("about-card-location", D.contact.location);
  $("about-chips").innerHTML = D.aboutCard.chips.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("");
  setText("projects-card-text", D.projectsCardText);
  setText("about-intro", D.about.intro);
  setText("about-hi", "Hi, I'm " + D.firstName);

  /* ---------- socials ---------- */
  var soc = D.socials.map(function (s) {
    return '<a class="icon-btn" href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '">' + ico(s.icon) + "</a>";
  }).join("");
  $("sb-socials").innerHTML = soc;
  $("tb-socials").innerHTML = soc;

  /* ---------- services ---------- */
  $("services").innerHTML = D.services.map(function (s) {
    return '<li><span class="li-ico">' + ico("i-" + s.icon) + "</span><div>" + esc(s.title) + "<small>" + esc(s.text) + "</small></div></li>";
  }).join("");

  /* ---------- tech stack marquee ---------- */
  var html = "";
  for (var r = 0; r < 2; r++) D.tools.forEach(function (t) {
    html += '<div class="tool"' + (r ? ' aria-hidden="true"' : "") + ">" + ico(t.icon, t.color) + "<span>" + esc(t.name) + "</span></div>";
  });
  $("track").innerHTML = html;

  /* ---------- home project thumbnails ---------- */
  $("mini-shots").innerHTML = D.projects.slice(0, 3).map(function (p) {
    var contain = p.title === "PocketBudget";
    return '<div class="thumb' + (contain ? ' thumb--contain' : '') + '">' +
      (contain ? '<img class="shot-backdrop" src="' + esc(p.image) + '" alt="" aria-hidden="true">' : "") +
      '<img class="' + (contain ? 'shot-image' : '') + '" src="' + esc(p.image) + '" alt=""></div>';
  }).join("");

  /* ---------- about page ---------- */
  $("about-bio").innerHTML = D.about.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  $("education").innerHTML = D.education.map(function (e) {
    return "<li><b>" + esc(e.school) + '</b><span class="when">' + esc(e.period) + "</span><p>" + esc(e.detail) + "</p></li>";
  }).join("");
  $("skills").innerHTML = D.skills.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
  $("experience").innerHTML = D.experience.map(function (e) {
    return "<li><b>" + esc(e.title) + '</b><span class="when">' + esc(e.period) + "</span><p>" + esc(e.text) + "</p></li>";
  }).join("");
  var c = D.contact, rows = [];
  if (c.email) rows.push(["envelope", "Email", '<a class="v" href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>"]);
  if (c.phone) rows.push(["device-mobile", "Phone", '<a class="v" href="tel:' + esc(c.phone.replace(/[^+\d]/g, "")) + '">' + esc(c.phone) + "</a>"]);
  if (c.location) rows.push(["map-pin", "Location", '<span class="v">' + esc(c.location) + "</span>"]);
  $("contact").innerHTML = rows.map(function (r) {
    return '<li><span class="li-ico">' + ico("i-" + r[0]) + '</span><div style="min-width:0"><small>' + r[1] + "</small>" + r[2] + "</div></li>";
  }).join("");

  /* ---------- projects + filters ---------- */
  var grid = $("projects-grid"), filters = $("filters");
  var filterControl = $("project-filter-control"), filterTrigger = $("project-filter-trigger");
  var filterLabel = $("project-filter-label"), filterMenu = $("project-filter-menu");
  var cats = []; D.projects.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
  var filterNames = ["All"].concat(cats);
  filters.innerHTML = filterNames.map(function (n, i) {
    return '<button class="filter" type="button" data-filter="' + esc(i ? n : "all") + '" aria-pressed="' + (i ? "false" : "true") + '">' + esc(n) + "</button>";
  }).join("");
  filterMenu.innerHTML = filterNames.map(function (n, i) {
    return '<button class="project-filter-option" type="button" role="option" data-filter="' + esc(i ? n : "all") + '" aria-selected="' + (i ? "false" : "true") + '">' + esc(n) + "</button>";
  }).join("");
  var activeFilter = "all";
  function closeProjectFilter(returnFocus) {
    filterMenu.hidden = true;
    filterTrigger.setAttribute("aria-expanded", "false");
    if (returnFocus) filterTrigger.focus();
  }
  function setProjectFilter(value) {
    activeFilter = value;
    var selected = filterNames[0];
    filterMenu.querySelectorAll(".project-filter-option").forEach(function (option) {
      var isSelected = option.dataset.filter === value;
      option.setAttribute("aria-selected", String(isSelected));
      if (isSelected) selected = option.textContent;
    });
    filterLabel.textContent = selected;
    filters.querySelectorAll(".filter").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === value));
    });
    renderProjects(value);
  }
  function renderProjects(f) {
    var list = D.projects.filter(function (p) { return f === "all" || p.category === f; });
    grid.innerHTML = list.map(function (p) {
      var links = p.live ? '<a class="pill-btn ghost sm" href="' + esc(p.live) + '" target="_blank" rel="noopener">' + ico("i-globe") + " Live View</a>" : "";
      if (p.pdf) links += '<button class="pill-btn ghost sm" type="button" data-view-pdf="' + esc(p.pdf) + '" data-title="' + esc(p.title) + '">' + ico("i-file-pdf") + " View PDF</button>";
      var hasGallery = Array.isArray(p.gallery) && p.gallery.length > 0;
      if (hasGallery) links += '<button class="pill-btn ghost sm" type="button" data-view-gallery="' + esc(JSON.stringify(p.gallery)) + '" data-title="' + esc(p.title) + '">' + ico("i-folder-open") + " View Images</button>";
      var clickable = hasGallery
        ? ' data-gallery="' + esc(JSON.stringify(p.gallery)) + '" data-title="' + esc(p.title) + '" role="button" tabindex="0" aria-label="Open ' + esc(p.title) + ' screenshots"'
        : p.pdf ? ' data-pdf="' + esc(p.pdf) + '" data-title="' + esc(p.title) + '"' : "";
      var contain = p.title === "PocketBudget";
      var thumbnail = '<div class="shot' + (contain ? ' shot--contain' : '') + '">' +
        (contain ? '<img class="shot-backdrop" src="' + esc(p.image) + '" alt="" aria-hidden="true" loading="lazy">' : "") +
        '<img class="' + (contain ? 'shot-image' : '') + '" src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy"></div>';
      return '<article class="card project' + (p.pdf || hasGallery ? ' project--clickable' : '') + '"' + clickable + '>' + thumbnail +
        "<div><h3>" + esc(p.title) + "</h3><p>" + esc(p.category) + "</p></div>" + (links ? '<div class="links">' + links + "</div>" : "") + "</article>";
    }).join("") || '<div class="empty">No projects here yet.</div>';
  }
  renderProjects("all");
  filters.addEventListener("click", function (e) {
    var b = e.target.closest(".filter"); if (!b) return;
    setProjectFilter(b.dataset.filter);
  });
  filterTrigger.addEventListener("click", function () {
    var opening = filterMenu.hidden;
    filterMenu.hidden = !opening;
    filterTrigger.setAttribute("aria-expanded", String(opening));
    if (opening) {
      var triggerRect = filterTrigger.getBoundingClientRect();
      var spaceAbove = triggerRect.top - 8;
      var spaceBelow = window.innerHeight - triggerRect.bottom - 8;
      var placeAbove = spaceBelow < 220 && spaceAbove > spaceBelow;
      filterMenu.dataset.placement = placeAbove ? "above" : "below";
      filterMenu.style.maxHeight = Math.max(1, Math.min(280, window.innerHeight * 0.45, Math.max(spaceAbove, spaceBelow))) + "px";
      var selected = filterMenu.querySelector('[aria-selected="true"]');
      if (selected) selected.focus();
    }
  });
  filterMenu.addEventListener("click", function (e) {
    var option = e.target.closest(".project-filter-option");
    if (!option) return;
    setProjectFilter(option.dataset.filter);
    closeProjectFilter(true);
  });
  filterMenu.addEventListener("keydown", function (e) {
    var options = Array.prototype.slice.call(filterMenu.querySelectorAll(".project-filter-option"));
    var current = options.indexOf(document.activeElement);
    var next = current;
    if (e.key === "ArrowDown") next = (current + 1) % options.length;
    else if (e.key === "ArrowUp") next = (current - 1 + options.length) % options.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = options.length - 1;
    else if (e.key === "Escape") { e.preventDefault(); closeProjectFilter(true); return; }
    else if (e.key === "Tab") { closeProjectFilter(false); return; }
    else return;
    e.preventDefault();
    options[next].focus();
  });
  document.addEventListener("pointerdown", function (e) {
    if (!filterControl.contains(e.target) && !filterMenu.hidden) closeProjectFilter(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !contactModal.hidden) closeContact();
    if (e.key === "Escape" && !filterMenu.hidden) closeProjectFilter(true);
  });

  /* ---------- in-page PDF viewer ---------- */
  var modal = $("pdf-modal"), pdfFrame = $("pdf-frame");
  var galleryView = $("gallery-view"), galleryImage = $("gallery-image");
  var galleryCount = $("gallery-count"), galleryImages = [], galleryIndex = 0;
  function openPdf(url, title) {
    setText("pdf-title", title);
    galleryView.hidden = true;
    pdfFrame.hidden = false;
    pdfFrame.src = url;
    modal.hidden = false; document.body.classList.add("modal-open"); $("pdf-close").focus();
  }
  function showGalleryImage() {
    galleryImage.src = galleryImages[galleryIndex];
    galleryImage.alt = $("pdf-title").textContent + " screenshot " + (galleryIndex + 1);
    galleryCount.textContent = (galleryIndex + 1) + " / " + galleryImages.length;
  }
  function openGallery(images, title) {
    setText("pdf-title", title);
    galleryImages = images;
    galleryIndex = 0;
    pdfFrame.hidden = true;
    pdfFrame.src = "about:blank";
    galleryView.hidden = false;
    showGalleryImage();
    modal.hidden = false; document.body.classList.add("modal-open"); $("pdf-close").focus();
  }
  function closePdf() { modal.hidden = true; pdfFrame.src = "about:blank"; galleryImage.removeAttribute("src"); galleryView.hidden = true; document.body.classList.remove("modal-open"); }
  function openProject(card) {
    if (card.dataset.gallery) openGallery(JSON.parse(card.dataset.gallery), card.dataset.title);
    else openPdf(card.dataset.pdf, card.dataset.title);
  }
  grid.addEventListener("click", function (e) {
    var pdfButton = e.target.closest("[data-view-pdf]");
    if (pdfButton) {
      openPdf(pdfButton.dataset.viewPdf, pdfButton.dataset.title);
      return;
    }
    var galleryButton = e.target.closest("[data-view-gallery]");
    if (galleryButton) {
      openGallery(JSON.parse(galleryButton.dataset.viewGallery), galleryButton.dataset.title);
      return;
    }
    var card = e.target.closest(".project[data-pdf], .project[data-gallery]");
    if (!card || e.target.closest("a, button")) return;
    openProject(card);
  });
  grid.addEventListener("keydown", function (e) {
    var card = e.target.closest(".project[data-pdf], .project[data-gallery]");
    if (!card || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    openProject(card);
  });
  $("gallery-prev").addEventListener("click", function () { galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length; showGalleryImage(); });
  $("gallery-next").addEventListener("click", function () { galleryIndex = (galleryIndex + 1) % galleryImages.length; showGalleryImage(); });
  $("pdf-close").addEventListener("click", closePdf);
  modal.addEventListener("click", function (e) { if (e.target === modal) closePdf(); });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closePdf();
    else if (!galleryView.hidden && e.key === "ArrowLeft") { galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length; showGalleryImage(); }
    else if (!galleryView.hidden && e.key === "ArrowRight") { galleryIndex = (galleryIndex + 1) % galleryImages.length; showGalleryImage(); }
  });

  /* ---------- contact email composer ---------- */
  var contactModal = $("contact-modal"), contactForm = $("contact-form");
  $("contact-to").value = D.contact.email;
  $("hero-btn").addEventListener("click", function () {
    contactModal.hidden = false;
    document.body.classList.add("modal-open");
    $("contact-from").focus();
  });
  function closeContact() {
    contactModal.hidden = true;
    document.body.classList.remove("modal-open");
    $("hero-btn").focus();
  }
  $("contact-close").addEventListener("click", closeContact);
  contactModal.addEventListener("click", function (e) {
    if (e.target === contactModal) closeContact();
  });
  var contactFallback = $("contact-fallback"), contactGmail = $("contact-gmail");
  contactForm.addEventListener("input", function () { contactFallback.hidden = true; });
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!contactForm.reportValidity()) return;
    var from = $("contact-from").value.trim();
    var subject = $("contact-subject").value.trim();
    var message = $("contact-message").value.trim();
    var body = message + "\n\nYou can reply to me at: " + from;
    var encodedSubject = encodeURIComponent(subject), encodedBody = encodeURIComponent(body);
    contactGmail.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(D.contact.email) + "&su=" + encodedSubject + "&body=" + encodedBody;
    contactFallback.hidden = false;
    var mailto = document.createElement("a");
    mailto.href = "mailto:" + encodeURIComponent(D.contact.email) +
      "?subject=" + encodedSubject + "&body=" + encodedBody;
    mailto.hidden = true;
    document.body.appendChild(mailto);
    mailto.click();
    mailto.remove();
  });

  /* ---------- page switching: #home, #projects, #about ---------- */
  var VIEWS = ["home", "projects", "about"];
  function route() {
    var h = (location.hash || "").replace("#", "");
    if (VIEWS.indexOf(h) < 0) h = "home";
    document.querySelectorAll("[data-view]").forEach(function (v) { v.hidden = v.dataset.view !== h; });
    document.querySelectorAll("[data-nav]").forEach(function (a) { if (a.dataset.nav === h) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route); route();

  /* ---------- dark / light toggle (dark by default) ---------- */
  var root = document.documentElement;
  function setIcon() {
    var dark = root.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) { b.innerHTML = ico(dark ? "i-sun" : "i-moon"); });
  }
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  if (!root.getAttribute("data-theme")) root.setAttribute("data-theme", "dark");
  setIcon();
  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      setIcon();
    });
  });

  /* ---------- pointer glow ---------- */
  var pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var pointerFrame = 0, pointerX = 0, pointerY = 0;
  document.addEventListener("pointermove", function (e) {
    if (!pointerQuery.matches || motionQuery.matches) return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(function () {
      root.style.setProperty("--pointer-x", pointerX + "px");
      root.style.setProperty("--pointer-y", pointerY + "px");
      root.setAttribute("data-pointer-active", "true");
      pointerFrame = 0;
    });
  }, { passive: true });
  document.addEventListener("pointerout", function (e) {
    if (!e.relatedTarget) root.removeAttribute("data-pointer-active");
  });
})();
