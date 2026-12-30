// Home page photo slider. Moves by itself until paused. On devices that ask
// for reduced motion, site.css swaps the photos without the fade.
(() => {
  const box = document.querySelector(".slider");
  const slides = [...box.querySelectorAll("img")];
  const toggle = box.querySelector(".toggle");
  let now = 0, timer;
  let playing = true;
  const go = (n) => {
    now = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle("on", i === now);
      s.setAttribute("aria-hidden", i !== now);
    });
    slides[(now + 1) % slides.length].loading = "eager";
  };
  const run = () => {
    clearInterval(timer);
    if (playing) timer = setInterval(() => go(now + 1), 4000);
    toggle.textContent = playing ? "❚❚" : "▶";
    toggle.setAttribute("aria-label", playing ? toggle.dataset.pause : toggle.dataset.play);
  };
  box.querySelector(".back").addEventListener("click", () => { go(now - 1); run(); });
  box.querySelector(".forward").addEventListener("click", () => { go(now + 1); run(); });
  toggle.addEventListener("click", () => { playing = !playing; run(); });
  box.querySelector(".slider-buttons").hidden = false;
  go(0);
  run();
})();
