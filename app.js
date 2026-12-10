const $ = (s) => document.querySelector(s);
const chat = $("#chat");
let current = 0, round = 0, totals = [0, 0, 0], styles = [], done = {};
try { done = JSON.parse(localStorage.getItem("sayno-best")) || {}; } catch {}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

function start(index) {
  current = index; round = 0; totals = [0, 0, 0]; styles = [];
  document.querySelectorAll(".chip[data-title]").forEach((c, i) => c.setAttribute("aria-pressed", i === index));
  chat.replaceChildren();
  ask();
}

// Simple keyword check for typed replies. Runs entirely on the device.
function judge(text) {
  const t = text.toLowerCase().replace(/’/g, "'").replace(/no (problem|worries)/g, "sure");
  const no = /\b(no|not|can't|cant|cannot|won't|wont|nahi|nahin)\b|rather not|to myself/.test(t);
  const hedge = /\b(maybe|later|umm+|try|shayad)\b|let me see|we'll see|not sure/.test(t);
  const yes = /\b(yes|sure|fine|haan)\b/.test(t) && !no;
  const harsh = /\b(shut up|stupid|idiot|useless|hate|never)\b|your problem|leave me|get lost/.test(t);
  const warm = /\b(sorry|understand|know|hear|sounds|thanks|thank|care|help|friends)\b|i get/.test(t);
  const clear = no ? (hedge ? 1 : 2) : 0;
  const kind = harsh ? 0 : warm ? 2 : 1;
  const self = yes || !no ? 0 : hedge ? 1 : 2;
  let reaction = "Hmm, okay. I hear you.", tip = "Clear, kind and firm. Nicely done.";
  if (harsh) { reaction = "Wow. No need to be rude."; tip = "Talk about what you can't do, not what is wrong with them."; }
  else if (!no) { reaction = "So that's a yes, right?"; tip = "We couldn't find a clear no. Try \"I can't\" or \"I'd rather not\"."; }
  else if (hedge) { reaction = "Great, I'll ask again later!"; tip = "Drop the \"maybe\" or \"later\" unless you mean it."; }
  else if (!warm) { reaction = "Oh. Okay then."; tip = "Clear! Add a few words showing you heard them."; }
  const good = clear === 2 && self === 2 && !harsh;
  return { style: good ? "clear" : "own", text, reaction, tip: tip + " (Automatic word check, so use your judgment.)", scores: [clear, kind, self] };
}

function ask() {
  const { them, replies } = SCENARIOS[current].rounds[round];
  chat.append(el("p", "bubble", them));
  const box = el("div");
  // Shuffle so the best answer is not always last
  [...replies].sort(() => Math.random() - 0.5).forEach((r) => {
    const b = el("button", "choice", r.text);
    b.onclick = () => answer(r, box);
    box.append(b);
  });
  const own = el("form", "own"), input = el("input"), send = el("button", "btn", "Send");
  input.placeholder = "…or type your own reply";
  input.setAttribute("aria-label", "Type your own reply");
  input.maxLength = 160;
  input.required = true;
  own.append(input, send);
  own.onsubmit = (e) => {
    e.preventDefault();
    if (input.value.trim()) answer(judge(input.value.trim()), box);
  };
  box.append(own);
  chat.append(el("small", "step", `Round ${round + 1} of ${SCENARIOS[current].rounds.length}`), box);
}

function answer(r, box) {
  box.previousElementSibling.remove();
  box.remove();
  r.scores.forEach((s, i) => (totals[i] += s));
  styles.push(r.scores[1] === 0 ? "Sharp" : r.scores[2] < 2 ? "People-pleaser" : "Clear and kind");
  const good = r.style === "clear";
  chat.append(el("p", "bubble me", r.text), el("p", "bubble", r.reaction),
              el("p", good ? "note good" : "note", r.tip));
  const last = round === SCENARIOS[current].rounds.length - 1;
  const next = el("button", "btn", last ? "See my result" : "They push back…");
  next.onclick = () => { next.remove(); if (last) return result(); round++; ask(); };
  chat.append(next);
  next.focus({ preventScroll: true });
}

function result() {
  const max = SCENARIOS[current].rounds.length * 2;
  chat.append(el("h3", "", "Your result"));
  ["Clarity", "Kindness", "Self-respect"].forEach((name, i) => {
    const row = el("div", "meter"), bar = el("div"), fill = el("span");
    fill.style.width = (totals[i] / max) * 100 + "%";
    bar.setAttribute("role", "img");
    bar.setAttribute("aria-label", `${totals[i]} out of ${max}`);
    bar.append(fill);
    row.append(el("b", "", name), bar);
    chat.append(row);
  });
  const count = (s) => styles.filter((x) => x === s).length;
  const style = [...new Set(styles)].sort((a, b) => count(b) - count(a))[0];
  const mixed = styles.length > 1 && count(style) * 2 === styles.length;
  chat.append(el("p", "note", "Your style this time: " + (mixed ? "Mixed" : style)));
  const score = Math.round((totals[0] + totals[1] + totals[2]) / (max * 3) * 100);
  done[SCENARIOS[current].title] = Math.max(score, done[SCENARIOS[current].title] || 0);
  try { localStorage.setItem("sayno-best", JSON.stringify(done)); } catch {}
  progress();
  const again = el("button", "btn", "Try again");
  again.style.marginTop = "16px";
  again.onclick = () => start(current);
  chat.append(again);
  const next = el("button", "chip", "Next situation →");
  next.onclick = () => start((current + 1) % SCENARIOS.length);
  chat.append(next);
}

function progress() {
  const best = SCENARIOS.filter((s) => s.title in done);
  $("#progress").textContent = `${best.length} of ${SCENARIOS.length} situations completed`;
  $("#bar").value = best.length;
  $("#bar").max = SCENARIOS.length;
  document.querySelectorAll(".chip[data-title]").forEach((c) => {
    const t = c.dataset.title;
    c.textContent = t in done ? `${t} · ${done[t]}%` : t;
  });
}

SCENARIOS.forEach((s, i) => {
  const chip = el("button", "chip", s.title);
  chip.dataset.title = s.title;
  chip.onclick = () => start(i);
  $("#scenarios").append(chip);
});
progress();
start(0);

// Light and dark theme
const root = document.documentElement;
let dark = matchMedia("(prefers-color-scheme: dark)").matches;
try { const saved = localStorage.getItem("sayno-theme"); if (saved) dark = saved === "dark"; } catch {}
function paint() {
  root.dataset.theme = dark ? "dark" : "light";
  $("#theme").textContent = dark ? "☀ Light" : "☾ Dark";
}
$("#theme").onclick = () => {
  dark = !dark;
  try { localStorage.setItem("sayno-theme", root.dataset.theme === "dark" ? "light" : "dark"); } catch {}
  paint();
};
paint();

// Message builder
const form = $("#builder");
const TEMPLATES = {
  friend: ["Hey", "I get why you're asking.", "I can't do"],
  family: ["Hi", "I know this matters to you.", "I'm not able to do"],
  work: ["Hello", "Thank you for thinking of me.", "I won't be able to take on"],
};

function build() {
  const { name, ask: what, offer, tone, version } = Object.fromEntries(new FormData(form));
  const [hello, care] = TEMPLATES[tone];
  const clean = (t) => t.trim().replace(/[.!?]+$/, "");
  const thing = clean(what) || "(what you're declining)";
  const body = {
    warm: `${care} I can't say yes to this: ${thing}.`,
    short: `I can't this time: ${thing}.`,
    firm: `I've thought about it, and my answer is no to this: ${thing}.`,
  }[version];
  let text = `${hello}${name.trim() ? " " + name.trim() : ""}, ${body}`;
  if (clean(offer)) text += ` What I can do is ${clean(offer)}.`;
  $("#share").href = "https://wa.me/?text=" + encodeURIComponent(text);
  $("#message").textContent = text;
}
form.addEventListener("input", build);
form.addEventListener("submit", (e) => e.preventDefault());
build();

$("#copy").onclick = async (e) => {
  try {
    await navigator.clipboard.writeText($("#message").textContent);
    e.target.textContent = "Copied ✓";
  } catch {
    e.target.textContent = "Select the text above to copy";
  }
  setTimeout(() => (e.target.textContent = "Copy message"), 2000);
};
