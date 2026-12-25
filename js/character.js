// Вариант «с характером»: интро-экран (кристалл + пробой молнией) и подгонка крупных заголовков.
(function () {
  /* 1. Интро-экран: 2с тишины → плотное проявление кристалла и молнии → заземление → интро уходит → сайт опускается сверху как бетонная стена */
  const intro = document.getElementById("intro");
  if (intro) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = (fast) => {
      if (intro.dataset.done) return;
      intro.dataset.done = "1";
      if (fast) intro.classList.add("is-fast-leave");
      intro.classList.add("is-leaving");
      // Сначала интро полностью уходит в темноту, затем 100%-плотная стена сайта опускается сверху и встаёт на фундамент
      setTimeout(() => {
        intro.remove();
        document.body.classList.remove("has-intro");
        document.body.classList.add(fast ? "is-fast-leave" : "is-landing");
      }, fast ? 260 : 520);
      setTimeout(() => {
        document.body.classList.remove("is-landing", "is-fast-leave");
      }, fast ? 920 : 1800);
    };
    if (reduced) {
      document.body.classList.remove("has-intro");
      intro.remove();
    } else {
      intro.addEventListener("click", () => finish(true), { once: true });
      setTimeout(() => finish(false), 8000);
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
