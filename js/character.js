// Вариант «с характером»: интро-экран (кристалл + пробой молнией) и подгонка крупных заголовков.
(function () {
  /* 1. Интро-экран + чёткая фиксация визуала и заголовков (как в MIRRA):
        кристалл не исчезает, а плавно встаёт на своё точное место в первом экране,
        пока строки заголовка и блоки чётко встают по маске (power4.out) */
  const intro = document.getElementById("intro");
  if (intro) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const introSvg = intro.querySelector(".intro__svg");
    const heroSvg = document.querySelector("#declaration .hero__art svg");

    const finish = (fast) => {
      if (intro.dataset.done) return;
      intro.dataset.done = "1";
      window.scrollTo(0, 0);

      // FLIP: считаем точное смещение и масштаб из центра интро прямо в .hero__art svg
      let docked = false;
      if (introSvg && heroSvg) {
        const from = introSvg.getBoundingClientRect();
        const to = heroSvg.getBoundingClientRect();
        // Если целевой кристалл виден на экране — плавно перелетаем ровно в его координаты 1:1
        if (from.width > 0 && to.width > 0 && to.top < window.innerHeight * 0.92) {
          // У hero SVG viewBox 400x580 с preserveAspectRatio=xMidYMid meet: считаем реальный размер нарисованной фигуры
          const ratio = 400 / 580;
          const toBoxRatio = to.width / to.height;
          const realW = toBoxRatio > ratio ? to.height * ratio : to.width;
          const realH = toBoxRatio > ratio ? to.height : to.width / ratio;
          const toCx = to.left + to.width / 2;
          const toCy = to.top + to.height / 2;
          const fromCx = from.left + from.width / 2;
          const fromCy = from.top + from.height / 2;
          const dx = toCx - fromCx;
          const dy = toCy - fromCy;
          const scale = realW / from.width;

          docked = true;
          if (fast) intro.classList.add("is-fast-leave");
          document.body.classList.add("is-docking", "is-arriving");
          document.body.classList.remove("has-intro");
          intro.classList.add("is-docking");
          requestAnimationFrame(() => {
            introSvg.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          });
          setTimeout(() => {
            // Бесшовная передача эстафеты: .hero__art включается ровно в момент удаления интро-слоя
            document.body.classList.remove("is-docking");
            intro.remove();
          }, fast ? 470 : 1080);
          setTimeout(() => {
            document.body.classList.remove("is-arriving");
          }, fast ? 950 : 1700);
        }
      }

      if (!docked) {
        // Если на совсем низком экране кристалл hero ниже сгиба — мягко отводим интро и чётко ставим текст
        if (fast) intro.classList.add("is-fast-leave");
        intro.classList.add("is-leaving");
        document.body.classList.remove("has-intro");
        document.body.classList.add("is-arriving");
        setTimeout(() => intro.remove(), fast ? 320 : 450);
        setTimeout(() => document.body.classList.remove("is-arriving"), 1650);
      }
    };

    if (reduced) {
      document.body.classList.remove("has-intro");
      intro.remove();
    } else {
      intro.addEventListener("click", () => finish(true), { once: true });
      setTimeout(() => finish(false), 7800);
    }
  }

  /* 2. Огромные слова подгоняются ровно под ширину блока */
  const words = [...document.querySelectorAll(".mega__word")];
  function fitWords() {
    words.forEach((w) => {
      if (!w.parentElement.clientWidth) return;   // вкладка ещё не разложена — не сжимать слово в 0
      w.style.fontSize = "20px";
      const k = w.parentElement.clientWidth / w.scrollWidth;
      w.style.fontSize = Math.floor(20 * k * 0.995) + "px";
    });
  }

  fitWords();
  addEventListener("resize", fitWords);
  addEventListener("load", fitWords);
  if (document.fonts) document.fonts.ready.then(fitWords);
  new ResizeObserver(fitWords).observe(document.querySelector(".frame"));
})();
