// Jump buttons under each Vimeo concert. Hidden if the video can't be loaded.
(async () => {
  const box = document.querySelector(".player");
  if (!box || !window.Vimeo) return;
  const player = new Vimeo.Player(box.querySelector("iframe"));
  const bar = box.querySelector(".controls");
  const duration = await player.getDuration();
  if (!duration) return;
  bar.hidden = false;
  for (const b of bar.querySelectorAll("[data-jump]"))
    b.addEventListener("click", async () => {
      const to = (await player.getCurrentTime()) + Number(b.dataset.jump);
      player.setCurrentTime(Math.min(Math.max(to, 0), duration - 1));
    });
})();
