import { startPlate } from "./plate.js";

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

await refreshIfStale();
initRail();
startPlate();
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
