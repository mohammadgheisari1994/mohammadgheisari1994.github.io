// Pure functions: content.json in, HTML out. Used by tools/build.mjs and, when content changed, by the browser.
import { icons } from "./icons.js";
import { figures } from "./figures.js";

const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const paras = (list = []) => list.map((p) => `<p>${esc(p)}</p>`).join("");
const items = (list = [], cls = "") => `<ul${cls ? ` class="${cls}"` : ""}>${list.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const splitDots = (s = "") => s.split(" · ");
const ext = (url) => (/^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "");
const facts = (...list) => `<ul class="facts">${list.filter(Boolean).map((f) => `<li>${f}</li>`).join("")}</ul>`;
const figure = (title) => (figures[title] ? figures[title]() : "");

// Profiles in one row, CVs side by side in the next, whatever the number of either.
function contactLinks(contacts = []) {
    const link = (c) => `<li><a${c.type === "resume" ? ' class="get"' : ""} href="${esc(c.url)}"${c.download ? " download" : ext(c.url)}>${icons[c.type] || icons.link}<span>${esc(c.label || c.value)}</span></a></li>`;
    const row = (list) => (list.length ? `<ul>${list.map(link).join("")}</ul>` : "");
    return `<div class="contacts">${row(contacts.filter((c) => c.type !== "resume"))}${row(contacts.filter((c) => c.type === "resume"))}</div>`;
}

function hero(profile) {
    const first = profile.firstName || profile.fullName;
    return `<header class="hero" id="top" data-scene="eye">
        <h1><span>${esc(first)}</span> <span>${esc(profile.lastName || "")}</span></h1>
        <div class="hero-foot">
            <div><p class="role">${splitDots(profile.role).map((r) => `<span>${esc(r)}</span>`).join(" ")}</p>${profile.statement ? `<p class="statement">${esc(profile.statement)}</p>` : ""}</div>
            ${contactLinks(profile.contacts)}
        </div>
    </header>`;
}

function about(d) {
    return `<div class="about-top">
        <div class="lead">${paras(d.intro)}</div>
        <picture><source type="image/webp" srcset="assets/img/portrait-480.webp 480w, assets/img/portrait-880.webp 880w" sizes="(min-width: 60rem) 20rem, 60vw">
        <img src="assets/img/portrait-480.jpg" width="480" height="600" alt="Mohammadmahdi Gheisari" loading="lazy"></picture>
    </div>
    ${(d.sections || []).map((s) => `<div class="split"><h3>${esc(s.heading)}</h3><div class="prose">${paras(s.body)}${s.list ? items(s.list) : ""}</div></div>`).join("")}`;
}

function highlights(list) {
    const row = (h) => `<li><span class="when">${esc(h.date)}</span><div><h3>${esc(h.title)}</h3><p>${esc(h.text).replace("Projects tab", '<a href="#projects">Projects tab</a>')}</p></div></li>`;
    const open = list.slice(0, 4), rest = list.slice(4);
    return `<ul class="log">${open.map(row).join("")}</ul>${rest.length ? `<details class="more"><summary>${icons.toggle}<span>Earlier highlights</span></summary><ul class="log">${rest.map(row).join("")}</ul></details>` : ""}`;
}

function narrative(blocks) {
    return blocks.map((b) => `<div class="split"><h4>${esc(b.heading || "")}</h4><div class="prose">${paras(b.body)}${b.points ? `<dl class="points">${b.points.map((p) => `<dt>${esc(p.label)}</dt><dd>${esc(p.text)}</dd>`).join("")}</dl>` : ""}</div></div>`).join("");
}

const projectScenes = ["board", "wave", "weld"];
function project(p, i) {
    return `<article class="project" data-scene="${projectScenes[i % 3]}">
        <h3>${esc(p.title)}</h3>
        ${facts(p.organization && esc(p.organization), p.subtitle && esc(p.subtitle), p.date && esc(p.date), p.status && esc(p.status))}
        ${p.tagline ? `<p class="tagline">${esc(p.tagline)}</p>` : ""}
        ${figure(p.title)}
        ${p.stack ? `<ul class="stack">${splitDots(p.stack).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
        ${p.confidentialNote ? `<p class="note">${esc(p.confidentialNote)}</p>` : ""}
        ${(p.links || []).map((l) => `<p><a class="action" href="${esc(l.url)}"${ext(l.url)}>${icons[l.icon] || ""}<span>${esc(l.label)}</span>${icons.link}</a></p>`).join("")}
        ${p.narrative ? `<details class="more"><summary>${icons.toggle}<span>Case study</span><span class="sr">: ${esc(p.title)}</span></summary>${narrative(p.narrative)}</details>` : p.bullets ? items(p.bullets, "prose") : ""}
    </article>`;
}

const projects = (d) => `${d.items.map(project).join("")}
    ${d.additional?.length ? `<h3 class="sub">${esc(d.additionalTitle)}</h3><ul class="log">${d.additional.map((a) => `<li><span class="when">${esc(a.date)}</span><div><h4>${esc(a.title)}</h4><p>${esc(a.description)}</p></div></li>`).join("")}</ul>` : ""}`;

const experience = (d) => d.items.map((j, i) => `<details class="job"${i < 2 ? " open" : ""}>
        <summary><span class="when">${esc(j.date)}</span><span class="job-head"><span class="job-title" role="heading" aria-level="3">${esc(j.title)}</span><span class="job-where">${esc(j.company)}, ${esc(j.location)}</span></span>${icons.toggle}</summary>
        <div class="job-body">${figure(j.title)}${items(j.bullets, "prose bullets")}${j.companyUrl ? `<p><a class="action" href="${esc(j.companyUrl)}"${ext(j.companyUrl)}><span>${esc(j.company)}</span>${icons.link}</a></p>` : ""}</div>
    </details>`).join("");

const skills = (d) => `<dl class="skills">${d.categories.map((c) => `<div><dt>${esc(c.category)}</dt><dd>${items(c.skills)}</dd></div>`).join("")}</dl>`;

const education = (d) => `<div class="pair">${d.items.map((e) => `<article><h3>${esc(e.degree)}</h3>${facts(esc(e.institution), esc(e.location), esc(e.date))}<h4>Key Courses</h4>${items(e.highlights, "plain")}</article>`).join("")}</div>`;

const certificates = (d) => `<ul class="log">${d.items.map((c) => `<li><span class="when">${esc(c.date)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.issuer)}${c.location && c.location !== c.issuer ? `, ${esc(c.location)}` : ""}</p>${c.courses ? `<details class="more more-small"><summary>${icons.toggle}<span>Courses</span></summary>${items(c.courses, "plain")}</details>` : ""}</div></li>`).join("")}</ul>`;

const languages = (d) => `<dl class="langs">${d.items.map((l) => `<div><dt>${esc(l.language)}</dt><dd>${esc(l.level)}</dd></div>`).join("")}</dl>`;

const interests = (d) => `<ul class="interests">${d.items.map((i) => `<li><h3>${esc(i.title)}</h3><p>${esc(i.description)}</p></li>`).join("")}</ul>`;

const renderers = { about, projects, experience, skills, education, certificates, languages, interests };
// Work first, then background. Any section added to content.json without a renderer is ignored.
const sectionScenes = { about: "dive", highlights: "deep", experience: "strand", skills: "clusters" };
const order = ["about", "highlights", "projects", "experience", "skills", "education", "certificates", "languages", "interests"];

export function renderPage(data) {
    const list = order
        .map((id) => id === "highlights"
            ? data.highlights?.length && { id, title: "Highlights", html: highlights(data.highlights) }
            : data.sections[id] && { id, title: data.sections[id].title, html: renderers[id](data.sections[id]) })
        .filter(Boolean);
    return `<a class="skip" href="#about">Skip to content</a>
    <canvas id="eye" aria-hidden="true"></canvas>
    ${hero(data.profile)}
    <div class="body">
        <nav class="rail" aria-label="Sections"><ol>${list.map((s) => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join("")}</ol></nav>
        <main>${list.map((s) => `<section id="${s.id}"${sectionScenes[s.id] ? ` data-scene="${sectionScenes[s.id]}"` : ""} aria-labelledby="h-${s.id}"><h2 id="h-${s.id}">${esc(s.title)}</h2>${s.html}</section>`).join("")}</main>
    </div>
    <button type="button" class="motion" id="motion" aria-pressed="false" aria-label="Pause the background">${icons.pause}${icons.play}</button>
    <footer class="foot" data-scene="close"><div><p class="foot-name">${esc(data.profile.fullName)}</p>${contactLinks(data.profile.contacts)}</div></footer>`;
}

export function fingerprint(text) {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
    return h.toString(36);
}
