// Homepage behaviour: the Doba «now» mark, route disclosure, directions index, burger menu, call bar, night reveal.
// Everything works on top of static HTML: without scripts all content stays visible.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Doba: hours from C-006 in Europe/Kyiv time ---------- */
type Hours = { from: number; to: number } | null;
const CONTACT: Hours = { from: 8, to: 20 };
function polyclinicHours(day: number): Hours {
  if (day >= 1 && day <= 5) return { from: 9, to: 18 };
  if (day === 6) return { from: 9, to: 16 };
  return null;
}
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function kyivNow(): { day: number; h: number; m: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: DAYS.indexOf(get("weekday")), h: Number(get("hour")), m: Number(get("minute")) };
}
const two = (n: number) => String(n).padStart(2, "0");

function statusText(day: number, h: number, m: number): string {
  const t = h + m / 60;
  const parts = [`Зараз ${two(h)}:${two(m)} за Києвом.`];
  if (CONTACT && t >= CONTACT.from && t < CONTACT.to) parts.push("Контакт-центр відповідає до 20:00.");
  else parts.push("Контакт-центр відповість о 08:00.");
  const poly = polyclinicHours(day);
  if (poly && t >= poly.from && t < poly.to) parts.push(`Поліклініка приймає до ${poly.to}:00.`);
  parts.push("Стаціонар і невідкладна допомога працюють.");
  return parts.join(" ");
}

function updateDoba() {
  const { day, h, m } = kyivNow();
  const at = h + m / 60;
  document.querySelectorAll<HTMLElement>("[data-doba]").forEach((el) => {
    el.style.setProperty("--now", String(at));
    const status = el.querySelector<HTMLElement>("[data-doba-status]");
    if (status) status.textContent = statusText(day, h, m);
    const time = el.querySelector<HTMLElement>("[data-doba-time]");
    if (time) time.textContent = `${two(h)}:${two(m)}`;
    const poly = el.querySelector<HTMLElement>("[data-doba-polyclinic]");
    const today = polyclinicHours(day);
    if (poly) {
      poly.hidden = !today;
      if (today) { poly.style.setProperty("--from", String(today.from)); poly.style.setProperty("--to", String(today.to)); }
    }
    el.dataset.ready = "";
  });
}
if (document.querySelector("[data-doba]")) {
  updateDoba();
  window.setInterval(updateDoba, 60_000);
}

/* ---------- Routes: one task open at a time ---------- */
const routeButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-route]"));
function openRoute(btn: HTMLButtonElement, focusPanel = false) {
  const desktop = window.matchMedia("(min-width: 64em)").matches;
  const wasOpen = btn.getAttribute("aria-expanded") === "true";
  routeButtons.forEach((b) => {
    const open = b === btn ? (desktop ? true : !wasOpen) : false;
    b.setAttribute("aria-expanded", String(open));
    const panel = document.getElementById(b.getAttribute("aria-controls") || "");
    if (panel) panel.hidden = !open;
  });
  if (focusPanel) btn.focus({ preventScroll: true });
}
if (routeButtons.length) {
  document.querySelector("[data-routes]")?.classList.add("is-enhanced");
  routeButtons.forEach((b) => {
    const panel = document.getElementById(b.getAttribute("aria-controls") || "");
    if (panel) panel.hidden = b.getAttribute("aria-expanded") !== "true";
    b.addEventListener("click", () => { b.closest("[data-routes]")?.classList.add("is-touched"); openRoute(b); });
  });
  const fromHash = () => {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    const btn = target?.querySelector<HTMLButtonElement>("[data-route]");
    if (btn && btn.getAttribute("aria-expanded") !== "true") openRoute(btn);
  };
  fromHash();
  window.addEventListener("hashchange", fromHash);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", () => {
      const target = document.getElementById(a.hash.slice(1));
      const btn = target?.querySelector<HTMLButtonElement>("[data-route]");
      if (btn && btn.getAttribute("aria-expanded") !== "true") openRoute(btn);
    });
  });
}

/* ---------- Directions index: collapsed on phones ---------- */
const index = document.querySelector<HTMLElement>("[data-index]");
const indexToggle = document.querySelector<HTMLButtonElement>("[data-index-toggle]");
if (index && indexToggle) {
  index.classList.add("is-collapsed");
  indexToggle.hidden = false;
  indexToggle.addEventListener("click", () => {
    const open = indexToggle.getAttribute("aria-expanded") !== "true";
    indexToggle.setAttribute("aria-expanded", String(open));
    index.classList.toggle("is-collapsed", !open);
    indexToggle.textContent = open ? "Згорнути список" : "Усі напрями (22)";
  });
}

/* ---------- Burger menu ---------- */
const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
const nav = document.querySelector<HTMLElement>("[data-nav]");
if (burger && nav) {
  const setOpen = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setOpen(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 75em)").addEventListener("change", () => setOpen(false));
}

/* ---------- Call bar: after the first screen ---------- */
const callbar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
if (callbar && hero && "IntersectionObserver" in window) {
  callbar.classList.add("is-hidden");
  callbar.inert = true;
  new IntersectionObserver(([e]) => {
    const show = !e.isIntersecting;
    callbar.classList.toggle("is-hidden", !show);
    callbar.inert = !show;
  }, { rootMargin: "0px 0px -40% 0px" }).observe(hero);
}

/* ---------- Night: the cycle block turns to night once ---------- */
const night = document.querySelector<HTMLElement>("[data-night]");
if (night && !reduce && "IntersectionObserver" in window) {
  const rect = night.getBoundingClientRect();
  if (rect.top > window.innerHeight) {
    night.classList.add("is-waiting");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { night.classList.remove("is-waiting"); io.disconnect(); }
    }, { threshold: 0, rootMargin: "0px 0px -15% 0px" });
    io.observe(night);
  }
}
