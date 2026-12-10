// "Boundary Runner": jump over bad requests, run into good ones.
(() => {
  const canvas = document.querySelector("#runner"), c = canvas.getContext("2d");
  const W = 600, H = 260, GROUND = 220, X = 70, SIZE = 40;
  const BAD = ["OTP?", "Lie?", "Copy?", "Dare!", "Cash?"], GOOD = ["Help", "Chai", "Hug"];
  let state = "ready", y, vy, items, score, lives, speed, wait, last, safe, best = 0;
  try { best = Number(localStorage.getItem("sayno-run")) || 0; } catch {}

  function reset() {
    y = GROUND - SIZE; vy = 0; items = []; score = 0; lives = 3;
    speed = 250; wait = 0.6; safe = 0; state = "play";
    last = performance.now();
    requestAnimationFrame(loop);
  }

  function press() {
    if (state !== "play") {
      if (state === "paused") { state = "play"; last = performance.now(); requestAnimationFrame(loop); }
      else reset();
    } else if (y >= GROUND - SIZE) vy = -640;
  }

  function loop(now) {
    if (state !== "play") return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.04));
    last = now;
    vy += 1800 * dt;
    y = Math.min(y + vy * dt, GROUND - SIZE);
    if (y === GROUND - SIZE) vy = 0;
    speed += 5 * dt; wait -= dt; safe -= dt;
    if (wait <= 0) {
      const good = Math.random() < 0.3, list = good ? GOOD : BAD;
      items.push({ x: W, good, text: list[Math.floor(Math.random() * list.length)] });
      wait = 1.1 + Math.random() * 0.7;
    }
    items.forEach((i) => {
      i.x -= speed * dt;
      const hit = !i.done && i.x < X + SIZE - 6 && i.x + 54 > X + 6 && y + SIZE > GROUND - 34;
      if (hit && i.good) { i.done = i.gone = true; score += 5; }
      else if (hit && safe <= 0) { i.done = true; safe = 1; lives--; }
      else if (!i.good && !i.done && i.x + 54 < X) { i.done = true; score += 1; }
    });
    items = items.filter((i) => i.x > -60 && !i.gone);
    if (lives <= 0) {
      state = "over";
      best = Math.max(best, score);
      try { localStorage.setItem("sayno-run", best); } catch {}
    }
    draw();
    requestAnimationFrame(loop);
  }

  function text(t, x, ty, size, color, align = "center") {
    c.fillStyle = color; c.textAlign = align;
    c.font = `700 ${size}px system-ui, sans-serif`;
    c.fillText(t, x, ty);
  }

  function box(x, by, w, h, color) {
    c.fillStyle = color; c.beginPath(); c.roundRect(x, by, w, h, 10); c.fill();
  }

  function draw() {
    c.fillStyle = "#1d1a2e"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#6c5ce7"; c.fillRect(0, GROUND, W, 4);
    (items || []).forEach((i) => {
      box(i.x, GROUND - 34, 54, 34, i.good ? "#2fbf71" : "#ef5b4c");
      text(i.text, i.x + 27, GROUND - 11, 18, "#111");
    });
    const py = y ?? GROUND - SIZE;
    if (!(safe > 0 && Math.floor(safe * 10) % 2)) {
      box(X, py, SIZE, SIZE, "#ffd166");
      c.fillStyle = "#111";
      c.fillRect(X + 12, py + 11, 5, 9); c.fillRect(X + 25, py + 11, 5, 9);
      c.fillRect(X + 12, py + 28, 18, 4);
    }
    text(`Score ${score || 0}   Best ${best}`, 16, 34, 26, "#fff", "left");
    text("♥".repeat(lives ?? 3), W - 16, 34, 30, "#ef5b4c", "right");
    if (state !== "play") {
      text(state === "over" ? "Game over" : state === "paused" ? "Paused" : "Boundary Runner", W / 2, 105, 32, "#ffd166");
      text("Tap to play · jump red, grab green", W / 2, 145, 24, "#fff");
    }
  }

  const pause = () => { if (state === "play") { state = "paused"; draw(); } };
  canvas.addEventListener("pointerdown", (e) => { e.preventDefault(); canvas.focus({ preventScroll: true }); press(); });
  canvas.addEventListener("keydown", (e) => {
    if ([" ", "ArrowUp", "Enter"].includes(e.key)) { e.preventDefault(); if (!e.repeat) press(); }
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); }).observe(canvas);
  draw();
})();
