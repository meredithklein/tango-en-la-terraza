// Home page photo slider. Moves by itself until paused. On devices that ask
// for reduced motion, the photos swap without gliding.
(() => {
  const box = document.querySelector(".slider");
  const slides = [...box.querySelectorAll("img")];
  const toggle = box.querySelector(".toggle");
  let now = 0, timer;
  let playing = true;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  // step is 1 for the next photo, -1 for the previous one, 0 for the first view.
  const go = (step) => {
    const old = slides[now];
    now = (now + step + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle("on", i === now);
      s.setAttribute("aria-hidden", i !== now);
    });
    slides[(now + 1) % slides.length].loading = "eager";
    slides.at(now - 1).loading = "eager";
    slides.forEach((s) => s.getAnimations().forEach((a) => a.cancel()));
    if (!step || still.matches) return;
    const timing = { duration: 900, easing: "ease-in-out" };
    old.animate([
      { transform: "none", visibility: "visible" },
      { transform: `translateX(${-100 * step}%)`, visibility: "visible" },
    ], timing);
    slides[now].animate([{ transform: `translateX(${100 * step}%)` }, { transform: "none" }], timing);
  };
  const run = () => {
    clearInterval(timer);
    if (playing) timer = setInterval(() => go(1), 4000);
    toggle.textContent = playing ? "❚❚" : "▶";
    toggle.setAttribute("aria-label", playing ? toggle.dataset.pause : toggle.dataset.play);
  };
  box.querySelector(".back").addEventListener("click", () => { go(-1); run(); });
  box.querySelector(".forward").addEventListener("click", () => { go(1); run(); });
  toggle.addEventListener("click", () => { playing = !playing; run(); });
  box.querySelector(".slider-buttons").hidden = false;
  go(0);
  run();
})();
