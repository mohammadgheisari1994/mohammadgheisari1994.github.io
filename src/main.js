import { startEye } from "./eye.js";

const app = document.getElementById("app");

// The page ships pre-rendered. If data/content.json was edited without a rebuild, render it here instead.
async function refreshIfStale() {
    try {
        const response = await fetch("data/content.json", { cache: "no-cache" });
        if (!response.ok) return;
        const text = await response.text();
        const { renderPage, fingerprint } = await import("./render.js");
        if (fingerprint(text) !== app.dataset.content) app.innerHTML = renderPage(JSON.parse(text));
    } catch (error) {
        console.warn("Showing the pre-rendered page:", error);
    }
}

function initRail() {
    const rail = document.querySelector(".rail");
    const links = [...rail.querySelectorAll("a")];
    const sections = links.map((a) => document.querySelector(a.hash));
    let current = -1, queued = false;
    const update = () => {
        queued = false;
        const line = innerHeight * 0.35;
        let i = sections.findLastIndex((s) => s.getBoundingClientRect().top <= line);
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = sections.length - 1;
        i = Math.max(i, 0);
        if (i === current) return;
        current = i;
        links.forEach((a, n) => (n === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
        const li = links[i].parentElement;
        rail.style.setProperty("--heat", `${li.offsetTop + li.offsetHeight / 2}px`);
        const list = rail.firstElementChild;
        if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: li.offsetLeft - 20, behavior: "auto" });
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", () => { current = -1; queue(); });
    update();
}

// Links within the page: the text fades, the particles change shape, the new section fades in.
function initJumps() {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    addEventListener("click", (event) => {
        const link = event.target.closest?.('a[href^="#"]');
        const target = link && document.querySelector(link.hash || "#top");
        if (!target || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        const land = () => {
            eye?.warp();
            target.scrollIntoView({ behavior: "instant" });
            target.tabIndex = -1;
            target.focus({ preventScroll: true });
            try { history.pushState(null, "", link.hash); } catch { /* sandboxed preview */ }
        };
        clearTimeout(timer);
        if (calm.matches || !eye) return land();
        document.body.classList.add("jumping");
        timer = setTimeout(() => {
            land();
            timer = setTimeout(() => document.body.classList.remove("jumping"), 380);
        }, 240);
    });
}

await refreshIfStale();
const eye = startEye();
initRail();
initJumps();
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
