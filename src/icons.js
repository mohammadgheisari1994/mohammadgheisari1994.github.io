// One hand-drawn set: 24px grid, 1.75 stroke, square joins like a weld symbol sheet.
const svg = (body, cls = "icon") =>
    `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

// Company marks are the official shapes, filled, never redrawn.
const brand = (box, body) => `<svg class="icon icon-brand" viewBox="${box}" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
    phone: svg('<path d="M5 3h4l2 5-2.5 2a12 12 0 0 0 5.500 5.500L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>'),
    email: svg('<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>'),
    // LinkedIn mark: Font Awesome Free (CC BY 4.0), fontawesome.com/license/free
    linkedin: brand('0 0 448 512', '<path d="M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z"/>'),
    // GitHub's own mark, from its Octicons set (MIT)
    github: brand('0 0 24 24', '<path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/>'),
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
