// One hand-drawn set: 24px grid, 1.75 stroke, square joins like a weld symbol sheet.
const svg = (body, cls = "icon") =>
    `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
    phone: svg('<path d="M5 3h4l2 5-2.5 2a12 12 0 0 0 5.500 5.500L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>'),
    email: svg('<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>'),
    linkedin: svg('<path d="M4 9v11M4 4v1M10 20V9M10 14c0-3 1.800-5 4.500-5S20 11 20 14v6"/>'),
    github: svg('<path d="M8 6 2 12l6 6M16 6l6 6-6 6M14 4l-4 16"/>'),
    resume: svg('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'),
    link: svg('<path d="M9 5h10v10M19 5 5 19"/>'),
    pause: svg('<path d="M8 5v14M16 5v14"/>'),
    play: svg('<path d="M7 4v16l13-8z"/>'),
    toggle: svg('<path class="bar-v" d="M12 5v14"/><path d="M5 12h14"/>', "icon icon-toggle")
};

// Larger pictograms for the thesis pipeline figure.
export const pictograms = {
    frames: `<svg class="picto" viewBox="0 0 96 64" aria-hidden="true"><path d="M24 6h62v38M14 13h62v38"/><rect x="4" y="20" width="62" height="38"/><path d="M4 39h62"/><path class="hot" d="M12 39h30"/></svg>`,
    cluster: `<svg class="picto" viewBox="0 0 96 64" aria-hidden="true"><ellipse cx="36" cy="34" rx="28" ry="20" stroke-dasharray="4 4"/><g class="dots"><circle cx="24" cy="30" r="2.500"/><circle cx="33" cy="24" r="2.500"/><circle cx="43" cy="28" r="2.500"/><circle cx="30" cy="38" r="2.500"/><circle cx="40" cy="41" r="2.500"/><circle cx="50" cy="36" r="2.500"/><circle cx="36" cy="33" r="2.500"/></g><circle class="hot-dot" cx="83" cy="14" r="4"/></svg>`,
    device: `<svg class="picto" viewBox="0 0 96 64" aria-hidden="true"><path d="M4 32h88"/><path class="hot" d="M40 32h18"/><path d="M34 22v-6h6M58 16h6v6M64 42v6h-6M40 48h-6v-6"/></svg>`
};
