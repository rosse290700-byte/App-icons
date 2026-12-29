const REPO_RAW_BASE =
  "https://raw.githubusercontent.com/rosse290700-byte/App-icons/png/";

const FALLBACK_PALETTE = {
  theme: "Kuromi",
  character: {
    name: "Kuromi",
    franchise: "Sanrio",
    birthday: "10-31",
    rival: "My Melody",
  },
  palette: {
    pastelLilac: "#E6CFF5",
    softPurple: "#BD95E4",
    pastelPink: "#FA9FD8",
    accentPink: "#FF66C1",
    darkBlack: "#1A161F",
    pureWhite: "#FFFFFF",
  },
};

const PALETTE_ROLES = {
  pastelLilac: "Fondos suaves y acentos claros",
  softPurple: "Elementos secundarios y bordes",
  pastelPink: "Detalles y brillos pastel",
  accentPink: "Resaltados e indicadores activos",
  darkBlack: "Fondos oscuros y texto principal",
  pureWhite: "Superficies claras y contraste",
};

const ICONS = [
  {
    name: "kuromi01.png",
    path: "kuromi.png/kuromi01.png",
    width: 2000,
    height: 2000,
    format: "PNG indexado (tRNS)",
    bytes: 415900,
    ratio: "1:1",
    square: true,
  },
  {
    name: "kuromi02.png",
    path: "kuromi.png/kuromi02.png",
    width: 360,
    height: 450,
    format: "PNG indexado (tRNS)",
    bytes: 26796,
    ratio: "4:5",
    square: false,
  },
  {
    name: "kuromi03.png",
    path: "kuromi.png/kuromi03.png",
    width: 1280,
    height: 1280,
    format: "PNG indexado (tRNS)",
    bytes: 263229,
    ratio: "1:1",
    square: true,
  },
  {
    name: "kuromi04.png",
    path: "kuromi.png/kuromi04.png",
    width: 2083,
    height: 2341,
    format: "PNG RGBA",
    bytes: 325554,
    ratio: "No cuadrada",
    square: false,
  },
  {
    name: "kuromi05.png",
    path: "kuromi.png/kuromi05.png",
    width: 1530,
    height: 1765,
    format: "PNG RGBA",
    bytes: 1176396,
    ratio: "No cuadrada",
    square: false,
  },
  {
    name: "kuromi06.png",
    path: "kuromi.png/kuromi06.png",
    width: 1491,
    height: 1798,
    format: "PNG RGBA",
    bytes: 624718,
    ratio: "No cuadrada",
    square: false,
  },
  {
    name: "kuromi07.png",
    path: "kuromi.png/kuromi07.png",
    width: 2040,
    height: 1853,
    format: "PNG RGBA",
    bytes: 1993862,
    ratio: "No cuadrada",
    square: false,
  },
  {
    name: "kuromi08.png",
    path: "kuromi.png/kuromi08.png",
    width: 929,
    height: 1192,
    format: "PNG RGBA",
    bytes: 804529,
    ratio: "No cuadrada",
    square: false,
  },
  {
    name: "kuromi09.png",
    path: "kuromi.png/kuromi09.png",
    width: 894,
    height: 894,
    format: "PNG RGBA",
    bytes: 129334,
    ratio: "1:1",
    square: true,
  },
];

const ARCHIVES = [
  {
    name: "kuromi10.zip",
    path: "kuromi.png/kuromi10.zip",
    bytes: 1588915,
    files: [
      "vecteezy_cute-gothic-bunny-background_24624898.eps",
      "vecteezy_cute-gothic-bunny-background_24624898.jpg",
      "Vecteezy-License-Information.pdf",
    ],
  },
  {
    name: "kuromi11.zip",
    path: "kuromi.png/kuromi11.zip",
    bytes: 4475101,
    files: [
      "vecteezy_cute-little-bunny-in-social-media-story-template_23948998.eps",
      "vecteezy_cute-little-bunny-in-social-media-story-template_23948998.jpg",
      "Vecteezy-License-Information.pdf",
    ],
  },
];

const state = {
  filter: "all",
  query: "",
  bg: "checker",
  mask: "original",
  activeIndex: null,
};

const els = {
  galleryGrid: document.getElementById("gallery-grid"),
  emptyState: document.getElementById("empty-state"),
  resultsSummary: document.getElementById("results-summary"),
  searchInput: document.getElementById("search-input"),
  resetBtn: document.getElementById("btn-reset-filters"),
  paletteGrid: document.getElementById("palette-grid"),
  archivesGrid: document.getElementById("archives-grid"),
  countAll: document.getElementById("count-all"),
  countSquare: document.getElementById("count-square"),
  countNonSquare: document.getElementById("count-non-square"),
  headerMeta: document.getElementById("header-meta"),
  modal: document.getElementById("preview-modal"),
  modalTitle: document.getElementById("modal-title"),
  modalSubtitle: document.getElementById("modal-subtitle"),
  modalStage: document.getElementById("modal-stage"),
  modalImage: document.getElementById("modal-image"),
  modalMeta: document.getElementById("modal-meta"),
  modalDownload: document.getElementById("modal-download"),
  modalCopyUrl: document.getElementById("modal-copy-url"),
  modalClose: document.getElementById("modal-close"),
  modalPrev: document.getElementById("modal-prev"),
  modalNext: document.getElementById("modal-next"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;
let lastFocusedEl = null;

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2200);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(successMsg);
  }
}

function getFilteredIcons() {
  const q = state.query.trim().toLowerCase();
  return ICONS.filter((icon) => {
    if (state.filter === "square" && !icon.square) return false;
    if (state.filter === "non-square" && icon.square) return false;
    if (q && !icon.name.toLowerCase().includes(q) && !icon.format.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });
}

function renderGallery() {
  const items = getFilteredIcons();
  els.galleryGrid.innerHTML = "";
  els.resultsSummary.textContent = `Mostrando ${items.length} de ${ICONS.length} imágenes`;

  if (items.length === 0) {
    els.emptyState.hidden = false;
    return;
  }
  els.emptyState.hidden = true;

  const fragment = document.createDocumentFragment();
  for (const icon of items) {
    const card = document.createElement("article");
    card.className = "icon-card";

    const badgeClass = icon.square ? "ratio-badge is-square" : "ratio-badge";
    card.innerHTML = `
      <button
        type="button"
        class="card-preview-trigger"
        id="preview-${icon.name.replace(/\W+/g, "-")}"
        aria-label="Ampliar vista previa de ${icon.name}"
      >
        <div class="preview-stage" data-bg="${state.bg}" data-mask="${state.mask}">
          <span class="${badgeClass}">${icon.ratio}</span>
          <div class="icon-frame">
            <img src="${icon.path}" alt="${icon.name} (${icon.width} × ${icon.height})" loading="lazy" decoding="async" />
          </div>
        </div>
      </button>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-name">${icon.name}</h3>
          <span class="card-size">${formatBytes(icon.bytes)}</span>
        </div>
        <p class="card-specs">${icon.width} × ${icon.height} px · ${icon.format}</p>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary btn-inspect">Vista previa</button>
          <a class="btn btn-primary" href="${icon.path}" download="${icon.name}">Descargar</a>
        </div>
      </div>
    `;

    const open = () => openModal(ICONS.indexOf(icon));
    card.querySelector(".card-preview-trigger").addEventListener("click", open);
    card.querySelector(".btn-inspect").addEventListener("click", open);
    fragment.appendChild(card);
  }
  els.galleryGrid.appendChild(fragment);
}

function applyPreviewState() {
  document.querySelectorAll(".preview-stage").forEach((stage) => {
    stage.dataset.bg = state.bg;
    stage.dataset.mask = state.mask;
  });

  document.querySelectorAll(".bg-btn").forEach((btn) => {
    const active = btn.dataset.bg === state.bg;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll(".mask-btn").forEach((btn) => {
    const active = btn.dataset.mask === state.mask;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderPalette(paletteData) {
  const colors = paletteData?.palette || FALLBACK_PALETTE.palette;
  const root = document.documentElement;

  const varMap = {
    pastelLilac: "--pastel-lilac",
    softPurple: "--soft-purple",
    pastelPink: "--pastel-pink",
    accentPink: "--accent-pink",
    darkBlack: "--dark-black",
    pureWhite: "--pure-white",
  };

  els.paletteGrid.innerHTML = "";
  const entries = Object.entries(colors);
  for (const [key, hex] of entries) {
    if (varMap[key]) {
      root.style.setProperty(varMap[key], hex);
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "swatch-card";
    btn.id = `swatch-${key}`;
    btn.setAttribute("aria-label", `Copiar color ${key} ${hex}`);
    btn.innerHTML = `
      <span class="swatch-color" style="background-color: ${hex};"></span>
      <span class="swatch-info">
        <span class="swatch-name">${key}</span>
        <span class="swatch-hex">${hex.toUpperCase()}</span>
        <span class="swatch-role">${PALETTE_ROLES[key] || "Color de la paleta"}</span>
      </span>
    `;
    btn.addEventListener("click", () => copyText(hex.toUpperCase(), `Copiado ${hex.toUpperCase()}`));
    els.paletteGrid.appendChild(btn);
  }

  const squareCount = ICONS.filter((i) => i.square).length;
  els.countAll.textContent = String(ICONS.length);
  els.countSquare.textContent = String(squareCount);
  els.countNonSquare.textContent = String(ICONS.length - squareCount);
  els.headerMeta.innerHTML = `
    <span>${ICONS.length} PNG con transparencia</span>
    <span aria-hidden="true">·</span>
    <span>${ARCHIVES.length} paquetes ZIP</span>
    <span aria-hidden="true">·</span>
    <span>${entries.length} colores base</span>
  `;
}

function renderArchives() {
  els.archivesGrid.innerHTML = "";
  for (const arc of ARCHIVES) {
    const card = document.createElement("article");
    card.className = "archive-card";
    const filesHtml = arc.files.map((f) => `<li>${f}</li>`).join("");
    card.innerHTML = `
      <div>
        <div class="archive-top">
          <h3 class="archive-name">${arc.name}</h3>
          <span class="archive-badge">ZIP · ${formatBytes(arc.bytes)}</span>
        </div>
        <ul class="archive-list">${filesHtml}</ul>
      </div>
      <div>
        <a class="btn btn-primary" href="${arc.path}" download="${arc.name}">
          Descargar ${arc.name}
        </a>
      </div>
    `;
    els.archivesGrid.appendChild(card);
  }
}

function updateModalContent() {
  const icon = ICONS[state.activeIndex];
  if (!icon) return;
  els.modalTitle.textContent = icon.name;
  els.modalSubtitle.textContent = `${icon.width} × ${icon.height} px · ${icon.format}`;
  els.modalImage.src = icon.path;
  els.modalImage.alt = `${icon.name} (${icon.width} × ${icon.height})`;
  els.modalStage.dataset.bg = state.bg;
  els.modalStage.dataset.mask = state.mask;
  els.modalDownload.href = icon.path;
  els.modalDownload.setAttribute("download", icon.name);
  els.modalMeta.innerHTML = `
    <dt>Dimensiones</dt><dd>${icon.width} × ${icon.height} px</dd>
    <dt>Proporción</dt><dd>${icon.ratio}</dd>
    <dt>Formato</dt><dd>${icon.format}</dd>
    <dt>Tamaño</dt><dd>${formatBytes(icon.bytes)}</dd>
    <dt>Ruta</dt><dd>${icon.path}</dd>
  `;
}

function openModal(index) {
  lastFocusedEl = document.activeElement;
  state.activeIndex = index;
  updateModalContent();
  els.modal.hidden = false;
  document.body.style.overflow = "hidden";
  els.modalClose.focus();
}

function closeModal() {
  if (els.modal.hidden) return;
  els.modal.hidden = true;
  document.body.style.overflow = "";
  state.activeIndex = null;
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

function stepModal(delta) {
  if (state.activeIndex === null) return;
  state.activeIndex = (state.activeIndex + delta + ICONS.length) % ICONS.length;
  updateModalContent();
}

async function loadPalette() {
  try {
    const res = await fetch("./kuromi-palette.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderPalette(data);
  } catch {
    renderPalette(FALLBACK_PALETTE);
  }
}

function bindEvents() {
  document.querySelectorAll(".chip[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      document.querySelectorAll(".chip[data-filter]").forEach((c) => {
        const active = c === chip;
        c.classList.toggle("active", active);
        c.setAttribute("aria-selected", String(active));
      });
      renderGallery();
    });
  });

  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderGallery();
  });

  els.resetBtn.addEventListener("click", () => {
    state.filter = "all";
    state.query = "";
    els.searchInput.value = "";
    document.querySelectorAll(".chip[data-filter]").forEach((c) => {
      const active = c.dataset.filter === "all";
      c.classList.toggle("active", active);
      c.setAttribute("aria-selected", String(active));
    });
    renderGallery();
  });

  document.querySelectorAll(".bg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bg = btn.dataset.bg;
      applyPreviewState();
    });
  });

  document.querySelectorAll(".mask-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mask = btn.dataset.mask;
      applyPreviewState();
    });
  });

  els.modalClose.addEventListener("click", closeModal);
  els.modalPrev.addEventListener("click", () => stepModal(-1));
  els.modalNext.addEventListener("click", () => stepModal(1));

  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeModal();
  });

  els.modalCopyUrl.addEventListener("click", () => {
    const icon = ICONS[state.activeIndex];
    if (!icon) return;
    copyText(`${REPO_RAW_BASE}${icon.path}`, `Enlace raw de ${icon.name} copiado`);
  });

  document.addEventListener("keydown", (e) => {
    if (els.modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });
}

renderGallery();
renderArchives();
applyPreviewState();
bindEvents();
loadPalette();
