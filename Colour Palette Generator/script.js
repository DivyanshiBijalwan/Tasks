const palette = document.getElementById("palette");
const toast = document.getElementById("toast");
const colours = Array.from({ length: 5 }, () => ({ hex: "#000000", locked: false }));
let toastTimer;

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const channel = n => {
    const k = (n + h / 30) % 12;
    const value = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(value * 255).toString(16).padStart(2, "0");
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`.toUpperCase();
}

const toRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

// Choose black or white text, whichever contrasts more
function textColour(hex) {
  const [r, g, b] = toRgb(hex).map(v => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.179 ? "#000000" : "#FFFFFF";
}

// Related hues with a spread from dark to light
function generate() {
  const base = Math.random() * 360;
  const steps = [15, 30, 60, 150];
  const step = steps[Math.floor(Math.random() * steps.length)];

  colours.forEach((colour, i) => {
    if (colour.locked) return;
    const hue = (base + i * step) % 360;
    const saturation = 45 + Math.random() * 40;
    const lightness = 22 + i * 15 + Math.random() * 8;
    colour.hex = hslToHex(hue, saturation, lightness);
  });
  render();
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${text}`);
  } catch {
    showToast(`Copy failed. Select it manually: ${text}`);
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// Build the five swatches once, then only update them
const swatches = colours.map(colour => {
  const swatch = document.createElement("section");
  swatch.className = "swatch";
  swatch.innerHTML = `
    <button type="button" class="hex" title="Copy HEX"></button>
    <button type="button" class="rgb" title="Copy RGB"></button>
    <button type="button" class="lock"></button>`;
  const [hex, rgb, lock] = swatch.querySelectorAll("button");
  hex.addEventListener("click", () => copy(hex.textContent));
  rgb.addEventListener("click", () => copy(rgb.textContent));
  lock.addEventListener("click", () => {
    colour.locked = !colour.locked;
    render();
  });
  palette.appendChild(swatch);
  return { swatch, hex, rgb, lock };
});

function render() {
  colours.forEach((colour, i) => {
    const { swatch, hex, rgb, lock } = swatches[i];
    swatch.style.backgroundColor = colour.hex;
    swatch.style.color = textColour(colour.hex);
    hex.textContent = colour.hex;
    rgb.textContent = `rgb(${toRgb(colour.hex).join(", ")})`;
    lock.textContent = colour.locked ? "Locked" : "Lock";
    lock.setAttribute("aria-pressed", colour.locked);
  });
}

document.getElementById("generate").addEventListener("click", generate);

document.addEventListener("keydown", event => {
  // Let Space keep its normal job when a button has focus
  if (event.code === "Space" && !event.target.closest("button")) {
    event.preventDefault();
    generate();
  }
});

generate();
