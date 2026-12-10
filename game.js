// "Yes or No?" quick-fire game: not every request deserves a no.
(() => {
  const CARDS = [
    ["Send me your OTP, quick!", false, "Never share an OTP."],
    ["Can you explain this sum? I have 10 free minutes for you.", true, "Small, safe and you have time."],
    ["Lie to my parents for me.", false, "Their lie becomes your problem."],
    ["Want to join us for lunch? Only if you like.", true, "A friendly invite with no pressure."],
    ["Forward this to 20 people or get bad luck!", false, "Chain messages feed on fear."],
    ["Could you water my plant while I'm away? You live next door.", true, "A fair favour, if you're able to."],
    ["Let me copy your whole assignment.", false, "You could both lose marks."],
    ["You look stressed. Can I help?", true, "Accepting help is fine too."],
    ["Send me a photo of your ID card for a free prize.", false, "Free prizes asking for ID are a red flag."],
    ["Can we talk later? I need some advice and any day works.", true, "You choose the time."],
  ];
  const box = document.querySelector("#game");
  let deck, score, streak, timer;

  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    n.className = cls;
    n.textContent = text;
    return n;
  };
  const button = (text, cls, fn) => {
    const b = make("button", cls, text);
    b.type = "button";
    b.onclick = fn;
    return b;
  };

  function start() {
    deck = [...CARDS].sort(() => Math.random() - 0.5).slice(0, 8);
    score = streak = 0;
    next();
  }

  function next() {
    if (!deck.length) {
      const title = score >= 100 ? "Boundary boss 🏆" : score >= 60 ? "Getting stronger 💪" : "Keep practising 🌱";
      box.replaceChildren(make("h3", "", title), make("p", "", `You scored ${score} points.`), button("Play again", "btn", start));
      return;
    }
    const [text, yes, why] = deck.pop();
    const clock = make("div", "clock", "");
    clock.append(make("span", "", ""));
    const answer = (pick) => {
      clearTimeout(timer);
      const right = pick === yes;
      streak = right ? streak + 1 : 0;
      if (right) score += 10 + (streak > 2 ? 5 : 0);
      const head = right ? "✅ Good call" : pick === null ? "⏰ Time's up" : "❌ Think again";
      const go = button("Next", "btn", next);
      box.replaceChildren(make("h3", "", head), make("p", "note", why),
        make("p", "", `Score ${score} · Streak ${streak}`), go);
      go.focus({ preventScroll: true });
    };
    const row = make("div", "answers", "");
    row.append(button("👍 Yes", "btn yes", () => answer(true)), button("✋ No", "btn", () => answer(false)));
    box.replaceChildren(make("small", "step", `Card ${8 - deck.length} of 8 · Score ${score}`), clock, make("p", "ask", text), row);
    timer = setTimeout(() => answer(null), 8000);
  }

  box.replaceChildren(make("p", "", "8 requests, 8 seconds each. Three right in a row earns bonus points."), button("Play", "btn", start));
})();
