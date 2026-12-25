// Вариант «с характером»: интро-экран (кристалл + пробой молнией) и подгонка крупных заголовков.
(function () {
  /* 1. Интро-экран: 2с тишины → ~4с плотное проявление кристалла и молнии → 2с заземление → 3с плотное проявление сайта */
  const intro = document.getElementById("intro");
  if (intro) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = (fast) => {
      if (intro.dataset.done) return;
      intro.dataset.done = "1";
      if (fast) {
        intro.classList.add("is-fast-leave");
        document.body.classList.add("is-fast-leave");
      }
      intro.classList.add("is-leaving");
      document.body.classList.remove("has-intro");
      setTimeout(() => {
        intro.remove();
        document.body.classList.remove("is-fast-leave");
      }, fast ? 550 : 2700);
    };
    if (reduced) {
      document.body.classList.remove("has-intro");
      intro.remove();
    } else {
      intro.addEventListener("click", () => finish(true), { once: true });
      setTimeout(() => finish(false), 8200);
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
