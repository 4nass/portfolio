const filterLinks = [...document.querySelectorAll("[data-format-link]")];
filterLinks.forEach((link) => { link.hidden = false; });
const list = document.querySelector("[data-notebook-view]");
const params = new URLSearchParams(window.location.search);
const format = params.get("type");
const activeFilter = list?.hasAttribute("data-filter-list")
  ? filterLinks.find((link) => link.dataset.formatLink === format)
  : undefined;

if (activeFilter) {
  document.querySelector("[data-default-filter]").removeAttribute("aria-current");
  activeFilter.setAttribute("aria-current", "page");
  [...list.children].forEach((entry) => { entry.hidden = entry.dataset.format !== format; });
  document.querySelector("[data-empty-filter]").hidden = Boolean(list.querySelector("li:not([hidden])"));

  document.querySelectorAll("[data-language-link]").forEach((link) => {
    const target = new URL(link.href);
    target.searchParams.set("type", format);
    link.href = target.href;
  });
}

if (list) {
  const source = new URL(list.dataset.notebookView, window.location.origin);
  if (activeFilter) source.searchParams.set("type", format);
  list.querySelectorAll("[data-notebook-entry]").forEach((link) => {
    const target = new URL(link.href);
    target.searchParams.set("from", source.pathname + source.search);
    link.href = target.pathname + target.search;
  });
}

const notebookReturn = document.querySelector("[data-notebook-return]");
const from = params.get("from");
if (notebookReturn && from) {
  const [pathname, search] = from.split("?", 2);
  const allowedPaths = notebookReturn.dataset.notebookReturn.split(" ");
  if (allowedPaths.includes(pathname)) {
    const target = new URL(pathname, window.location.origin);
    const filter = new URLSearchParams(search).get("type");
    if (filter) target.searchParams.set("type", filter);
    notebookReturn.href = target.pathname + target.search;
  }
}

const formatToggle = document.querySelector(".format-toggle");
if (formatToggle) {
  const picker = formatToggle.parentElement;
  const nav = document.getElementById(formatToggle.getAttribute("aria-controls"));
  if (activeFilter) picker.querySelector(".format-selection").textContent = activeFilter.textContent.trim();
  formatToggle.hidden = false;

  function updateFilterLayout() {
    // Measure the natural row before applying the compact layout.
    picker.removeAttribute("data-compact");
    const wraps = nav.firstElementChild.offsetTop !== nav.lastElementChild.offsetTop;
    picker.toggleAttribute("data-compact", wraps || nav.scrollWidth > nav.clientWidth);
  }

  let previousWidth = picker.getBoundingClientRect().width;
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (width === previousWidth) return;
    previousWidth = width;
    updateFilterLayout();
  }).observe(picker);
  updateFilterLayout();
  document.fonts.ready.then(updateFilterLayout);

  formatToggle.addEventListener("click", () => {
    const expanded = formatToggle.getAttribute("aria-expanded") === "true";
    formatToggle.setAttribute("aria-expanded", String(!expanded));
  });
  picker.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && picker.hasAttribute("data-compact") && formatToggle.getAttribute("aria-expanded") === "true") {
      formatToggle.setAttribute("aria-expanded", "false");
      formatToggle.focus();
    }
  });
}

document.querySelectorAll(".project-card-cover, .article-preview-image").forEach((cover) => {
  if (cover.complete && cover.naturalWidth === 0) cover.hidden = true;
  cover.addEventListener("error", () => { cover.hidden = true; }, { once: true });
});

document.querySelectorAll("button[data-youtube]").forEach((button) => {
  const player = button.parentElement;
  button.hidden = false;
  player.classList.add("has-player");

  button.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.youtube}?autoplay=1`;
    frame.title = player.dataset.videoTitle;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    player.replaceChildren(frame);
    frame.focus();
  });
});
