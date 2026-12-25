"use strict";
const config = window.portfolio;
const works = config.artworks;
const $ = (id) => document.getElementById(id);
const dialog = $("lightbox");
let current = 0;
let opener;
function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content != null) node.textContent = content;
  return node;
}
function metadata(work) {
  return [work.year, work.medium, work.dimensions].filter(Boolean).join(" · ");
}
function visual(work, eager = false) {
  const frame = el("div", "artwork-visual");
  const ratio = /^\d+\s*\/\s*\d+$/.test(work.aspect) ? work.aspect : "4/5";
  frame.style.setProperty("--ratio", ratio);
  const fallback = el("div", "placeholder");
  const icon = el("span", "placeholder-icon");
  icon.setAttribute("aria-hidden", "true");
  fallback.append(icon, el("span", "", "Image placeholder"));
  frame.append(fallback);
  if (work.image) {
    const img = new Image();
    img.alt = work.alt || work.title;
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    img.addEventListener("load", () => { img.classList.add("loaded"); fallback.hidden = true; });
    img.addEventListener("error", () => img.remove());
    img.src = work.image;
    frame.append(img);
  }
  return frame;
}
function card(work, index, eager = false) {
  const figure = el("figure", "art-card");
  const button = el("button", "art-button");
  button.type = "button";
  button.setAttribute("aria-label", "View " + work.title);
  button.append(visual(work, eager));
  button.addEventListener("click", () => openArtwork(index, button));
  const caption = el("figcaption", "art-caption");
  caption.append(el("span", "art-title", work.title), el("span", "art-meta", metadata(work)));
  figure.append(button, caption);
  return figure;
}
function renderDetail(index) {
  current = (index + works.length) % works.length;
  const work = works[current];
  $("position").textContent = (current + 1) + " / " + works.length;
  const view = visual(work, true);
  const ratio = (work.aspect || "4/5").split("/").map(Number);
  const r = ratio[0] / ratio[1] || 0.8;
  view.style.setProperty("--large-width", "min(" + Math.max(25, 60 * r) + "vh, 100%)");
  $("large-art").replaceChildren(view);
  const info = $("art-info");
  info.replaceChildren(el("h3", "", work.title), el("p", "", metadata(work)));
  if (work.description) info.append(el("p", "", work.description));
  $("prev").disabled = $("next").disabled = works.length < 2;
}
function openArtwork(index, button) {
  opener = button;
  renderDetail(index);
  dialog.showModal();
  document.body.style.overflow = "hidden";
  $("close").focus();
}
$("close").addEventListener("click", () => dialog.close());
$("prev").addEventListener("click", () => renderDetail(current - 1));
$("next").addEventListener("click", () => renderDetail(current + 1));
dialog.addEventListener("close", () => { document.body.style.overflow = ""; opener?.focus(); });
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") { event.preventDefault(); renderDetail(current - 1); }
  if (event.key === "ArrowRight") { event.preventDefault(); renderDetail(current + 1); }
});
if (works.length) {
    works.forEach((work, index) =>
        $("gallery").append(card(work, index))
    );
}
$("work-count").textContent = works.length + (works.length === 1 ? " painting" : " paintings");
const year = new Date().getFullYear();
$("year").textContent = $("footer-year").textContent = year;
if (config.instagram && /^https:\/\/(www\.)?instagram\.com\//i.test(config.instagram)) {
  const a = el("a", "", "Instagram ↗");
  a.href = config.instagram;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  $("contact-links").append(a);
}
if (config.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {
  const a = el("a", "", "Email ↗");
  a.href = "mailto:" + config.email;
  $("contact-links").append(a);
}
$("contact-placeholder").hidden = $("contact-links").children.length > 0;
const links = Array.from(document.querySelectorAll(".nav-link"));
const sections = links.map(link => document.querySelector(link.getAttribute("href")));
function updateNav() {
  const threshold = window.innerWidth <= 740 ? 155 : 110;
  let active = 0;
  sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= threshold) active = i; });
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) active = sections.length - 1;
  links.forEach((link, i) => {
    link.classList.toggle("active", i === active);
    if (i === active) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateNav, {passive:true});
window.addEventListener("resize", updateNav);
updateNav();

// Reveal paintings as visitors scroll
if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll("#gallery .art-card")
        .forEach((card) => {
            card.classList.add("reveal");
            revealObserver.observe(card);
        });
}
