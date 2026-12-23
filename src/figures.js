// Figures drawn only from facts already stated in data/content.json.
// If a number changes there, change it here too. A figure is skipped when its title no longer matches.
import { pictograms } from "./icons.js";

const bars = (rows, max, unit) =>
    `<dl class="bars">${rows
        .map(([label, value, shown]) =>
            `<div class="bar-row"><dt>${label}</dt><dd><span class="bar" style="--v:${(value / max * 100).toFixed(1)}%"></span><span class="bar-value">${shown || `${value} ${unit}`}</span></dd></div>`)
        .join("")}</dl>`;

const flow = (steps) =>
    `<ol class="flow">${steps.map((s) => `<li${s.end ? ' class="flow-end"' : ""}>${s.art || ""}<span>${s.text}</span></li>`).join("")}</ol>`;

export const figures = {
    "Edge Anomaly Inspection": () => `
        <figure class="figure figure-split">
            <div><figcaption>Time per image on an Apple M4</figcaption>
            ${bars([
                ["PyTorch, GPU (MPS)", 23.8],
                ["ONNX model, CoreML", 28.5],
                ["PyTorch, CPU", 34.5],
                ["ONNX Runtime INT8, CPU", 35.2],
                ["ONNX Runtime, CPU", 42.3]
            ], 42.3, "ms")}</div>
            <div><figcaption>Model size</figcaption>
            ${bars([["Before INT8", 135], ["After INT8", 61]], 135, "MB")}</div>
        </figure>`,
    "NeuroLingo": () => `
        <figure class="figure"><figcaption>The router tries each provider and ends at local inference</figcaption>
            ${flow([{ text: "Anthropic" }, { text: "OpenAI" }, { text: "Gemini" }, { text: "Local GGUF model through llama.cpp", end: true }])}
        </figure>`,
    "Master's Thesis — One-Shot Learning for Thermographic Weld Inspection": () => `
        <figure class="figure"><figcaption>From unlabeled sequences to a flagged deviation</figcaption>
            ${flow([
                { art: pictograms.frames, text: "Unlabeled thermal sequences" },
                { art: pictograms.cluster, text: "Self-supervised feature space, plus a handful of labeled references" },
                { art: pictograms.device, text: "Real-time detection on an on-prem edge device", end: true }
            ])}
        </figure>`,
    "Chief Technology Officer (Machine Learning & Computer Vision)": () => `
        <figure class="figure figure-small"><figcaption>Inspection setup time, to scale</figcaption>
            ${bars([["Before", 1980, "33 minutes"], ["After", 53, "under 53 seconds"]], 1980)}
        </figure>`
};
